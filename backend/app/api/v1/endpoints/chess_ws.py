# backend/app/api/v1/endpoints/chess_ws.py

import asyncio
import logging
from typing import Dict, List, Tuple, Any

import chess
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends, Query, status
from jose import jwt, JWTError
from sqlalchemy.orm import Session

from app.config import settings
from app.core.security import resolve_user_from_payload
from app.database import get_db
from app.db.models import ChessMatch, ChessMove, User

logger = logging.getLogger(__name__)
router = APIRouter()


async def get_ws_user(token: str, db: Session) -> Dict[str, Any]:
    """Extrae y valida la identidad del usuario desde el token JWT."""
    if token.startswith("Bearer "):
        token = token.split(" ", 1)[1]

    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        if payload.get("sub") is None or payload.get("type", "access") != "access":
            raise ValueError("Token inválido")
        user = resolve_user_from_payload(db, payload)
        if not user or not user.is_active:
            raise ValueError("Usuario no encontrado o inactivo")
        return {"id": user.id, "username": user.username}
    except JWTError:
        raise ValueError("Token expirado o inválido")


class ChessConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, List[Tuple[WebSocket, str]]] = {}

    async def connect(self, websocket: WebSocket, match_id: str, user_id: str):
        await websocket.accept()
        if match_id not in self.active_connections:
            self.active_connections[match_id] = []

        self.active_connections[match_id] = [
            conn for conn in self.active_connections[match_id] if conn[1] != user_id
        ]
        self.active_connections[match_id].append((websocket, user_id))
        logger.info(f"Usuario {user_id} conectado a la sala {match_id}")

    def disconnect(self, websocket: WebSocket, match_id: str, user_id: str):
        if match_id in self.active_connections:
            self.active_connections[match_id] = [
                conn for conn in self.active_connections[match_id] if conn[0] != websocket
            ]
            if not self.active_connections[match_id]:
                del self.active_connections[match_id]
            logger.info(f"Usuario {user_id} desconectado de la sala {match_id}")

    async def broadcast(self, match_id: str, message: dict, exclude_user_id: str = None):
        if match_id in self.active_connections:
            for connection, u_id in list(self.active_connections[match_id]):
                if u_id != exclude_user_id:
                    try:
                        await connection.send_json(message)
                    except Exception as e:
                        logger.error(f"Error emitiendo a {u_id}: {str(e)}")


manager = ChessConnectionManager()


def _apply_elo_result(db: Session, winner_id: int | None, loser_id: int | None):
    if not winner_id or not loser_id or winner_id == loser_id:
        return
    winner = db.query(User).filter(User.id == winner_id).first()
    loser = db.query(User).filter(User.id == loser_id).first()
    if winner:
        winner.chess_elo = (winner.chess_elo if winner.chess_elo is not None else 1200) + 15
        db.add(winner)
    if loser:
        base_elo = loser.chess_elo if loser.chess_elo is not None else 1200
        loser.chess_elo = max(100, base_elo - 15)
        db.add(loser)


@router.websocket("/{match_id}")
async def chess_match_ws(
    websocket: WebSocket,
    match_id: str,
    token: str = Query(...),
    db: Session = Depends(get_db),
):
    try:
        user = await get_ws_user(token, db)
    except ValueError as e:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION, reason=str(e))
        return

    match_obj = db.query(ChessMatch).filter(ChessMatch.id == match_id).first()
    if not match_obj:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION, reason="Partida no encontrada")
        return

    is_participant = user["id"] in (match_obj.white_player_id, match_obj.black_player_id)
    if not is_participant:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION, reason="No eres participante de esta partida")
        return

    await manager.connect(websocket, match_id, str(user["id"]))

    try:
        while True:
            data = await websocket.receive_json()
            event_type = data.get("type")

            match_obj = db.query(ChessMatch).filter(ChessMatch.id == match_id).first()
            if not match_obj or match_obj.status != "active":
                continue

            if event_type == "move":
                move_uci = data.get("move_uci")
                if not move_uci or not isinstance(move_uci, str):
                    await websocket.send_json({"type": "error", "detail": "Movimiento inválido"})
                    continue

                board = chess.Board(match_obj.current_fen)
                expected_player_id = match_obj.white_player_id if board.turn == chess.WHITE else match_obj.black_player_id
                if user["id"] != expected_player_id:
                    await websocket.send_json({"type": "error", "detail": "No es tu turno"})
                    continue

                try:
                    chess_move = chess.Move.from_uci(move_uci)
                except ValueError:
                    await websocket.send_json({"type": "error", "detail": "Formato UCI inválido"})
                    continue

                if chess_move not in board.legal_moves:
                    await websocket.send_json({"type": "error", "detail": "Movimiento ilegal"})
                    continue

                move_san = board.san(chess_move)
                board.push(chess_move)
                new_fen = board.fen()

                try:
                    db.add(ChessMove(
                        match_id=match_id,
                        user_id=user["id"],
                        move_san=move_san,
                        move_uci=move_uci,
                        fen_after=new_fen,
                    ))
                    match_obj.current_fen = new_fen
                    if data.get("time_white_ms") is not None:
                        match_obj.white_time_ms = int(data["time_white_ms"])
                    if data.get("time_black_ms") is not None:
                        match_obj.black_time_ms = int(data["time_black_ms"])

                    game_over_payload = None
                    if board.is_game_over():
                        outcome = board.outcome()
                        if outcome and outcome.winner is not None:
                            winner_id = match_obj.white_player_id if outcome.winner == chess.WHITE else match_obj.black_player_id
                            loser_id = match_obj.black_player_id if winner_id == match_obj.white_player_id else match_obj.white_player_id
                            match_obj.status = "completed"
                            match_obj.winner_id = winner_id
                            _apply_elo_result(db, winner_id, loser_id)
                            game_over_payload = {"type": "game_over", "result": "win", "winner_id": winner_id}
                        else:
                            match_obj.status = "draw"
                            game_over_payload = {"type": "game_over", "result": "draw"}

                    db.commit()
                except Exception as e:
                    db.rollback()
                    logger.error(f"Error de base de datos al guardar movimiento: {str(e)}")
                    continue

                verified_payload = {
                    "type": "move",
                    "fen": new_fen,
                    "move_san": move_san,
                    "move_uci": move_uci,
                    "time_white_ms": match_obj.white_time_ms,
                    "time_black_ms": match_obj.black_time_ms,
                }
                await manager.broadcast(match_id, verified_payload, exclude_user_id=str(user["id"]))

                if game_over_payload:
                    await manager.broadcast(match_id, game_over_payload)
                    continue

                # Bot auto-move if opponent is bot
                white_player = db.query(User).filter(User.id == match_obj.white_player_id).first()
                black_player = db.query(User).filter(User.id == match_obj.black_player_id).first()
                bot_player = None
                if white_player and white_player.role == "bot":
                    bot_player = white_player
                elif black_player and black_player.role == "bot":
                    bot_player = black_player

                if bot_player and match_obj.status == "active":
                    from app.api.v1.endpoints.chess import get_engine_move

                    await asyncio.sleep(1.2)
                    board = chess.Board(match_obj.current_fen)
                    if not board.is_game_over():
                        difficulty = "manager"
                        if bot_player.chess_elo < 1100:
                            difficulty = "principiante"
                        elif bot_player.chess_elo >= 1600:
                            difficulty = "ceo"

                        bot_move = await asyncio.to_thread(get_engine_move, board, difficulty)
                        if bot_move:
                            bot_san = board.san(bot_move)
                            bot_uci = bot_move.uci()
                            board.push(bot_move)
                            bot_fen = board.fen()

                            try:
                                db.add(ChessMove(
                                    match_id=match_id,
                                    user_id=bot_player.id,
                                    move_san=bot_san,
                                    move_uci=bot_uci,
                                    fen_after=bot_fen,
                                ))
                                match_obj.current_fen = bot_fen
                                if board.is_game_over():
                                    outcome = board.outcome()
                                    if outcome and outcome.winner is not None:
                                        match_obj.status = "completed"
                                        match_obj.winner_id = bot_player.id
                                        _apply_elo_result(db, bot_player.id, user["id"])
                                    else:
                                        match_obj.status = "draw"
                                db.commit()
                            except Exception as db_err:
                                db.rollback()
                                logger.error(f"Error guardando movimiento del bot: {db_err}")
                                continue

                            await manager.broadcast(match_id, {
                                "type": "move",
                                "fen": bot_fen,
                                "move_san": bot_san,
                                "move_uci": bot_uci,
                                "time_white_ms": match_obj.white_time_ms,
                                "time_black_ms": match_obj.black_time_ms,
                            })
                            if board.is_game_over():
                                await manager.broadcast(match_id, {
                                    "type": "game_over",
                                    "result": "win" if match_obj.status == "completed" else "draw",
                                    "winner_id": match_obj.winner_id,
                                })

            elif event_type == "resign":
                winner_id = match_obj.black_player_id if match_obj.white_player_id == user["id"] else match_obj.white_player_id
                loser_id = user["id"]
                match_obj.status = "completed"
                match_obj.winner_id = winner_id
                _apply_elo_result(db, winner_id, loser_id)
                db.commit()
                await manager.broadcast(match_id, {"type": "resign", "winner_id": winner_id}, exclude_user_id=str(user["id"]))

            elif event_type == "draw_offer":
                await manager.broadcast(match_id, {"type": "draw_offer", "from_user_id": user["id"]}, exclude_user_id=str(user["id"]))

            elif event_type == "game_over":
                # Server verifies actual board state; ignore forged client win claims
                board = chess.Board(match_obj.current_fen)
                if board.is_game_over():
                    outcome = board.outcome()
                    if outcome and outcome.winner is not None:
                        winner_id = match_obj.white_player_id if outcome.winner == chess.WHITE else match_obj.black_player_id
                        loser_id = match_obj.black_player_id if winner_id == match_obj.white_player_id else match_obj.white_player_id
                        match_obj.status = "completed"
                        match_obj.winner_id = winner_id
                        _apply_elo_result(db, winner_id, loser_id)
                    else:
                        match_obj.status = "draw"
                    db.commit()
                    await manager.broadcast(match_id, {
                        "type": "game_over",
                        "result": "win" if match_obj.status == "completed" else "draw",
                        "winner_id": match_obj.winner_id,
                    })

    except WebSocketDisconnect:
        manager.disconnect(websocket, match_id, str(user["id"]))
        await manager.broadcast(
            match_id,
            {"type": "player_disconnected", "user_id": str(user["id"])},
            exclude_user_id=str(user["id"]),
        )
