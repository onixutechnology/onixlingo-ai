module.exports = [
"[project]/app/dashboard/chess/chess-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BASE_MODULES",
    ()=>BASE_MODULES,
    "CHESS_LEVELS",
    ()=>CHESS_LEVELS,
    "LOGICAL_MODULES",
    ()=>LOGICAL_MODULES
]);
const CHESS_LEVELS = [
    {
        id: 1,
        title: 'Bloque I: Fundamentos de Nivel A1',
        desc: 'Aprende los conceptos básicos y movimientos esenciales del ajedrez.'
    },
    {
        id: 2,
        title: 'Bloque II: Táctica de Nivel A2',
        desc: 'Clavadas, tenedores, descubiertas y mates del pasillo.'
    },
    {
        id: 3,
        title: 'Bloque III: Estrategia de Nivel B1',
        desc: 'Dominio central, estructuras y técnica de finales.'
    },
    {
        id: 4,
        title: 'Bloque IV: Aperturas Clásicas y Modernas (Nivel B2)',
        desc: 'Dominio de las aperturas clave del ajedrez competitivo.'
    }
];
const BASE_MODULES = [
    // Unidad 1: El Tablero y las Coordenadas
    {
        id: 'lvl1-mod1-lsn1',
        title: 'Lección 1: Conociendo el tablero de 64 casillas',
        desc: 'Identifica la forma y distribución del campo de batalla.'
    },
    {
        id: 'lvl1-mod1-lsn2',
        title: 'Lección 2: Las filas horizontales',
        desc: 'Entiende cómo las filas del 1 al 8 estructuran el juego.'
    },
    {
        id: 'lvl1-mod1-lsn3',
        title: 'Lección 3: Las columnas verticales',
        desc: 'Analiza la importancia de las letras de la a a la h.'
    },
    {
        id: 'lvl1-mod1-lsn4',
        title: 'Lección 4: Las diagonales blancas',
        desc: 'Sigue el camino diagonal sobre casillas claras.'
    },
    {
        id: 'lvl1-mod1-lsn5',
        title: 'Lección 5: Las diagonales negras',
        desc: 'Descubre las rutas de las diagonales oscuras.'
    },
    {
        id: 'lvl1-mod1-lsn6',
        title: 'Lección 6: El centro absoluto (d4, d5, e4, e5)',
        desc: 'Reconoce las cuatro casillas más críticas del tablero.'
    },
    {
        id: 'lvl1-mod1-lsn7',
        title: 'Lección 7: El centro ampliado',
        desc: 'Domina el anillo exterior que rodea el centro.'
    },
    {
        id: 'lvl1-mod1-lsn8',
        title: 'Lección 8: El flanco de Rey',
        desc: 'Visualiza la mitad derecha del tablero donde suele estar el monarca.'
    },
    {
        id: 'lvl1-mod1-lsn9',
        title: 'Lección 9: El flanco de Dama',
        desc: 'Estudia el sector izquierdo, cuna de los ataques.'
    },
    {
        id: 'lvl1-mod1-lsn10',
        title: 'Lección 10: La regla del cuadro blanco',
        desc: 'Asegúrate de que el tablero esté correctamente orientado.'
    },
    {
        id: 'lvl1-mod1-lsn11',
        title: 'Lección 11: Notación algebraica (Letras)',
        desc: 'Practica la lectura de las letras en la base.'
    },
    {
        id: 'lvl1-mod1-lsn12',
        title: 'Lección 12: Notación algebraica (Números)',
        desc: 'Memoriza la ubicación de las filas numéricas.'
    },
    {
        id: 'lvl1-mod1-lsn13',
        title: 'Lección 13: Localizando a1 y h8',
        desc: 'Encuentra las casillas extremas rápidamente.'
    },
    {
        id: 'lvl1-mod1-lsn14',
        title: 'Lección 14: La posición inicial de los peones',
        desc: 'Aprende dónde se coloca la infantería.'
    },
    {
        id: 'lvl1-mod1-lsn15',
        title: 'Lección 15: La posición de las Torres',
        desc: 'Las esquinas y su rol estratégico inicial.'
    },
    {
        id: 'lvl1-mod1-lsn16',
        title: 'Lección 16: La posición de los Caballos',
        desc: 'Caballería lista en b1, g1, b8 y g8.'
    },
    {
        id: 'lvl1-mod1-lsn17',
        title: 'Lección 17: La posición de los Alfiles',
        desc: 'Guardianes de las diagonales al lado de la realeza.'
    },
    {
        id: 'lvl1-mod1-lsn18',
        title: 'Lección 18: La Dama en su color',
        desc: 'Regla vital para la ubicación inicial de la Reina.'
    },
    {
        id: 'lvl1-mod1-lsn19',
        title: 'Lección 19: El Rey al lado de su Reina',
        desc: 'Completa la línea real central.'
    },
    {
        id: 'lvl1-mod1-lsn20',
        title: 'Lección 20: Visión periférica del tablero',
        desc: 'Entrena tu ojo para ver las 64 casillas a la vez.'
    },
    {
        id: 'lvl1-mod1-lsn21',
        title: 'Lección 21: Casillas de transición',
        desc: 'Puntos medios para maniobras estratégicas.'
    },
    {
        id: 'lvl1-mod1-lsn22',
        title: 'Lección 22: El territorio propio',
        desc: 'Defendiendo tus primeras 4 filas.'
    },
    {
        id: 'lvl1-mod1-lsn23',
        title: 'Lección 23: El territorio enemigo',
        desc: 'Incursionando en la mitad del rival.'
    },
    {
        id: 'lvl1-mod1-lsn24',
        title: 'Lección 24: Líneas limítrofes',
        desc: 'La tensión en las filas 4 y 5.'
    },
    {
        id: 'lvl1-mod1-lsn25',
        title: 'Lección 25: Simetría posicional',
        desc: 'Observando el espejo táctico del tablero.'
    },
    {
        id: 'lvl1-mod1-lsn26',
        title: 'Lección 26: Puntos ciegos',
        desc: 'Las esquinas menos frecuentadas.'
    },
    {
        id: 'lvl1-mod1-lsn27',
        title: 'Lección 27: Rutas óptimas para piezas',
        desc: 'Caminos más cortos al centro.'
    },
    {
        id: 'lvl1-mod1-lsn28',
        title: 'Lección 28: Geometría básica',
        desc: 'Distancias entre esquinas y el centro.'
    },
    {
        id: 'lvl1-mod1-lsn29',
        title: 'Lección 29: Coordinación visual',
        desc: 'Lectura veloz de coordenadas complejas.'
    },
    {
        id: 'lvl1-mod1-lsn30',
        title: 'Lección 30: Examen de Geografía',
        desc: 'Prueba final de reconocimiento de tablero.'
    },
    // Unidad 2: Dinámica de los Peones
    {
        id: 'lvl1-mod2-lsn1',
        title: 'Lección 1: El avance simple del peón',
        desc: 'La marcha de una sola casilla hacia adelante.'
    },
    {
        id: 'lvl1-mod2-lsn2',
        title: 'Lección 2: El salto doble inicial',
        desc: 'El privilegio de avanzar dos casillas.'
    },
    {
        id: 'lvl1-mod2-lsn3',
        title: 'Lección 3: Bloqueo de peones',
        desc: 'Cuando dos peones chocan de frente.'
    },
    {
        id: 'lvl1-mod2-lsn4',
        title: 'Lección 4: La captura en diagonal',
        desc: 'El único ataque oblicuo del soldado.'
    },
    {
        id: 'lvl1-mod2-lsn5',
        title: 'Lección 5: Defendiendo a otro peón',
        desc: 'La creación de un soporte básico.'
    },
    {
        id: 'lvl1-mod2-lsn6',
        title: 'Lección 6: Cadenas de peones',
        desc: 'Estructuras defensivas impenetrables.'
    },
    {
        id: 'lvl1-mod2-lsn7',
        title: 'Lección 7: La base de la cadena',
        desc: 'Protegiendo el eslabón más débil.'
    },
    {
        id: 'lvl1-mod2-lsn8',
        title: 'Lección 8: La cabeza de la cadena',
        desc: 'El peón más avanzado que asfixia al rival.'
    },
    {
        id: 'lvl1-mod2-lsn9',
        title: 'Lección 9: Peones doblados',
        desc: 'El daño estructural en las columnas.'
    },
    {
        id: 'lvl1-mod2-lsn10',
        title: 'Lección 10: Peones aislados',
        desc: 'Soldados sin compañeros que los defiendan.'
    },
    {
        id: 'lvl1-mod2-lsn11',
        title: 'Lección 11: Peones colgantes',
        desc: 'Parejas dinámicas pero frágiles.'
    },
    {
        id: 'lvl1-mod2-lsn12',
        title: 'Lección 12: Peones retrasados',
        desc: 'Una debilidad en la estructura.'
    },
    {
        id: 'lvl1-mod2-lsn13',
        title: 'Lección 13: El peón pasado',
        desc: 'Un soldado sin resistencia frente a él.'
    },
    {
        id: 'lvl1-mod2-lsn14',
        title: 'Lección 14: Escoltando al peón pasado',
        desc: 'Cómo proteger al futuro monarca.'
    },
    {
        id: 'lvl1-mod2-lsn15',
        title: 'Lección 15: La séptima fila',
        desc: 'El peligro inminente de la coronación.'
    },
    {
        id: 'lvl1-mod2-lsn16',
        title: 'Lección 16: Promoción a Dama',
        desc: 'Convirtiendo un peón en el arma más letal.'
    },
    {
        id: 'lvl1-mod2-lsn17',
        title: 'Lección 17: Subpromoción a Caballo',
        desc: 'Cuándo un salto es mejor que la Reina.'
    },
    {
        id: 'lvl1-mod2-lsn18',
        title: 'Lección 18: Subpromoción a Torre',
        desc: 'Evitando el temido ahogado.'
    },
    {
        id: 'lvl1-mod2-lsn19',
        title: 'Lección 19: Subpromoción a Alfil',
        desc: 'Casos extremadamente raros y útiles.'
    },
    {
        id: 'lvl1-mod2-lsn20',
        title: 'Lección 20: Captura al paso (En Passant)',
        desc: 'La regla más incomprendida del ajedrez.'
    },
    {
        id: 'lvl1-mod2-lsn21',
        title: 'Lección 21: Evitando la captura al paso',
        desc: 'Precauciones al avanzar dos casillas.'
    },
    {
        id: 'lvl1-mod2-lsn22',
        title: 'Lección 22: Rupturas de peón',
        desc: 'Dinamitando el centro rival.'
    },
    {
        id: 'lvl1-mod2-lsn23',
        title: 'Lección 23: Manteniendo la tensión',
        desc: 'El arte de no capturar de inmediato.'
    },
    {
        id: 'lvl1-mod2-lsn24',
        title: 'Lección 24: El escudo de peones',
        desc: 'Protección natural para el enroque.'
    },
    {
        id: 'lvl1-mod2-lsn25',
        title: 'Lección 25: Falanges de peones',
        desc: 'Avance masivo estructurado.'
    },
    {
        id: 'lvl1-mod2-lsn26',
        title: 'Lección 26: Mayoría en el flanco de dama',
        desc: 'Creando ventajas a largo plazo.'
    },
    {
        id: 'lvl1-mod2-lsn27',
        title: 'Lección 27: Peón cuña',
        desc: 'Paralizando el desarrollo enemigo.'
    },
    {
        id: 'lvl1-mod2-lsn28',
        title: 'Lección 28: Sacrificio de peón',
        desc: 'Entregar material por iniciativa.'
    },
    {
        id: 'lvl1-mod2-lsn29',
        title: 'Lección 29: Carrera de peones',
        desc: 'Quién corona primero en los finales.'
    },
    {
        id: 'lvl1-mod2-lsn30',
        title: 'Lección 30: Estructuras sanas',
        desc: 'Evaluación final del esqueleto del ajedrez.'
    },
    // Unidad 3: Su Majestad el Rey
    {
        id: 'lvl1-mod3-lsn1',
        title: 'Lección 1: El paso del Rey',
        desc: 'Moviendo el monarca casilla a casilla.'
    },
    {
        id: 'lvl1-mod3-lsn2',
        title: 'Lección 2: El Rey en el centro',
        desc: 'El peligro inminente en la apertura.'
    },
    {
        id: 'lvl1-mod3-lsn3',
        title: 'Lección 3: El Rey en el borde',
        desc: 'Reducción de movilidad y seguridad.'
    },
    {
        id: 'lvl1-mod3-lsn4',
        title: 'Lección 4: Restricciones de movimiento',
        desc: 'La regla fundamental: no entrar al jaque.'
    },
    {
        id: 'lvl1-mod3-lsn5',
        title: 'Lección 5: Oposición básica',
        desc: 'Reyes frente a frente, quién cede el paso.'
    },
    {
        id: 'lvl1-mod3-lsn6',
        title: 'Lección 6: Oposición diagonal',
        desc: 'Cortando el avance desde un ángulo.'
    },
    {
        id: 'lvl1-mod3-lsn7',
        title: 'Lección 7: Oposición distante',
        desc: 'Matemática básica de final de partida.'
    },
    {
        id: 'lvl1-mod3-lsn8',
        title: 'Lección 8: El Rey atacante',
        desc: 'Usando al monarca como pieza ofensiva en el final.'
    },
    {
        id: 'lvl1-mod3-lsn9',
        title: 'Lección 9: Capturando con el Rey',
        desc: 'Eliminando piezas sin soporte.'
    },
    {
        id: 'lvl1-mod3-lsn10',
        title: 'Lección 10: La regla del cuadrado',
        desc: 'Atrapando al peón pasado rival.'
    },
    {
        id: 'lvl1-mod3-lsn11',
        title: 'Lección 11: Rey y Peón contra Rey',
        desc: 'El final más esencial del ajedrez.'
    },
    {
        id: 'lvl1-mod3-lsn12',
        title: 'Lección 12: Rey en la sexta fila',
        desc: 'Garantizando la coronación.'
    },
    {
        id: 'lvl1-mod3-lsn13',
        title: 'Lección 13: El hombro del Rey',
        desc: 'Bloqueando el paso del Rey rival.'
    },
    {
        id: 'lvl1-mod3-lsn14',
        title: 'Lección 14: Evitando el ahogado',
        desc: 'No dejes al rival sin movimientos.'
    },
    {
        id: 'lvl1-mod3-lsn15',
        title: 'Lección 15: Triangulación',
        desc: 'Perder un tiempo voluntariamente.'
    },
    {
        id: 'lvl1-mod3-lsn16',
        title: 'Lección 16: El paseo del Rey',
        desc: 'Marchas épicas para ganar o salvar la partida.'
    },
    {
        id: 'lvl1-mod3-lsn17',
        title: 'Lección 17: Rey protector',
        desc: 'Escoltando a las piezas menores.'
    },
    {
        id: 'lvl1-mod3-lsn18',
        title: 'Lección 18: Seguridad del monarca',
        desc: 'Conceptos de profilaxis pura.'
    },
    {
        id: 'lvl1-mod3-lsn19',
        title: 'Lección 19: El Rey al descubierto',
        desc: 'Consecuencias de perder el escudo de peones.'
    },
    {
        id: 'lvl1-mod3-lsn20',
        title: 'Lección 20: Defensa con Rey propio',
        desc: 'El monarca como última línea defensiva.'
    },
    {
        id: 'lvl1-mod3-lsn21',
        title: 'Lección 21: Ataques directos al Rey',
        desc: 'Cómo reaccionar bajo presión.'
    },
    {
        id: 'lvl1-mod3-lsn22',
        title: 'Lección 22: El escape silencioso',
        desc: 'Maniobras evasivas preventivas.'
    },
    {
        id: 'lvl1-mod3-lsn23',
        title: 'Lección 23: El refugio de peones',
        desc: 'Esconderse tras la estructura enemiga.'
    },
    {
        id: 'lvl1-mod3-lsn24',
        title: 'Lección 24: Vulnerabilidades crónicas',
        desc: 'Reconociendo posiciones perdidas.'
    },
    {
        id: 'lvl1-mod3-lsn25',
        title: 'Lección 25: El valor absoluto del Rey',
        desc: 'Entendiendo por qué no tiene puntaje.'
    },
    {
        id: 'lvl1-mod3-lsn26',
        title: 'Lección 26: Maniobra de flanqueo',
        desc: 'Rodeando la posición enemiga.'
    },
    {
        id: 'lvl1-mod3-lsn27',
        title: 'Lección 27: Casillas clave (Key squares)',
        desc: 'Zonas que el Rey debe ocupar.'
    },
    {
        id: 'lvl1-mod3-lsn28',
        title: 'Lección 28: Fortaleza inexpugnable',
        desc: 'Armando una defensa impenetrable.'
    },
    {
        id: 'lvl1-mod3-lsn29',
        title: 'Lección 29: El Rey centralizado en el final',
        desc: 'La transición de la apertura al cierre.'
    },
    {
        id: 'lvl1-mod3-lsn30',
        title: 'Lección 30: Dominio Real',
        desc: 'Prueba práctica del Rey activo.'
    },
    // Unidad 4: El Poder de la Dama
    {
        id: 'lvl1-mod4-lsn1',
        title: 'Lección 1: Movilidad ilimitada',
        desc: 'Comprende el rango de acción de la Dama.'
    },
    {
        id: 'lvl1-mod4-lsn2',
        title: 'Lección 2: Movimiento rectilíneo',
        desc: 'Actuando como una Torre supercargada.'
    },
    {
        id: 'lvl1-mod4-lsn3',
        title: 'Lección 3: Movimiento diagonal',
        desc: 'Actuando como un Alfil invencible.'
    },
    {
        id: 'lvl1-mod4-lsn4',
        title: 'Lección 4: La Dama centralizada',
        desc: 'El máximo poder desde e4, d4, e5 o d5.'
    },
    {
        id: 'lvl1-mod4-lsn5',
        title: 'Lección 5: Centralización temprana: el error',
        desc: 'Por qué no sacar a la Reina tan rápido.'
    },
    {
        id: 'lvl1-mod4-lsn6',
        title: 'Lección 6: Ataques dobles de Dama',
        desc: 'Atacando dos puntos cardinales a la vez.'
    },
    {
        id: 'lvl1-mod4-lsn7',
        title: 'Lección 7: Jaques de Dama',
        desc: 'El impacto psicológico y táctico.'
    },
    {
        id: 'lvl1-mod4-lsn8',
        title: 'Lección 8: La clavada mortal',
        desc: 'Inmovilizando piezas enemigas.'
    },
    {
        id: 'lvl1-mod4-lsn9',
        title: 'Lección 9: La Dama cazada',
        desc: 'Cómo el oponente puede atrapar a tu mejor pieza.'
    },
    {
        id: 'lvl1-mod4-lsn10',
        title: 'Lección 10: Vías de escape',
        desc: 'Garantizando seguridad para tu Reina.'
    },
    {
        id: 'lvl1-mod4-lsn11',
        title: 'Lección 11: Intercambio de Damas',
        desc: 'Simplificación hacia el final del juego.'
    },
    {
        id: 'lvl1-mod4-lsn12',
        title: 'Lección 12: Rechazando el intercambio',
        desc: 'Manteniendo la tensión dinámica.'
    },
    {
        id: 'lvl1-mod4-lsn13',
        title: 'Lección 13: El beso de la muerte',
        desc: 'El mate más famoso apoyado por otra pieza.'
    },
    {
        id: 'lvl1-mod4-lsn14',
        title: 'Lección 14: Dama contra Torre',
        desc: 'Técnicas de acorralamiento básico.'
    },
    {
        id: 'lvl1-mod4-lsn15',
        title: 'Lección 15: Dama contra menores',
        desc: 'Cómo lidiar con dos alfiles o caballos.'
    },
    {
        id: 'lvl1-mod4-lsn16',
        title: 'Lección 16: Sacrificio posicional de Dama',
        desc: 'Entregar la dama por ventaja estructural.'
    },
    {
        id: 'lvl1-mod4-lsn17',
        title: 'Lección 17: La batería con el Alfil',
        desc: 'Alineación mortífera en diagonal.'
    },
    {
        id: 'lvl1-mod4-lsn18',
        title: 'Lección 18: La batería con la Torre',
        desc: 'Presión máxima en la columna abierta.'
    },
    {
        id: 'lvl1-mod4-lsn19',
        title: 'Lección 19: Infiltración en territorio enemigo',
        desc: 'Llegando a la retaguardia.'
    },
    {
        id: 'lvl1-mod4-lsn20',
        title: 'Lección 20: Ataques de rayos X',
        desc: 'La Reina amenaza detrás del enemigo.'
    },
    {
        id: 'lvl1-mod4-lsn21',
        title: 'Lección 21: Visión perimetral',
        desc: 'Observando el tablero desde los bordes.'
    },
    {
        id: 'lvl1-mod4-lsn22',
        title: 'Lección 22: Defensa activa de Dama',
        desc: 'Proteger atacando.'
    },
    {
        id: 'lvl1-mod4-lsn23',
        title: 'Lección 23: Dama bloqueadora',
        desc: 'Deteniendo el avance de peones letales.'
    },
    {
        id: 'lvl1-mod4-lsn24',
        title: 'Lección 24: Paseo temerario',
        desc: 'Cazando peones envenenados.'
    },
    {
        id: 'lvl1-mod4-lsn25',
        title: 'Lección 25: El valor de los 9 puntos',
        desc: 'Comprendiendo la aritmética del tablero.'
    },
    {
        id: 'lvl1-mod4-lsn26',
        title: 'Lección 26: Despeje de diagonales',
        desc: 'Abriendo caminos para la Reina.'
    },
    {
        id: 'lvl1-mod4-lsn27',
        title: 'Lección 27: El ataque en aspa',
        desc: 'Cobertura diagonal bidireccional.'
    },
    {
        id: 'lvl1-mod4-lsn28',
        title: 'Lección 28: El ataque en cruz',
        desc: 'Cobertura vertical y horizontal.'
    },
    {
        id: 'lvl1-mod4-lsn29',
        title: 'Lección 29: Dama omnipresente',
        desc: 'Maniobras complejas de larga distancia.'
    },
    {
        id: 'lvl1-mod4-lsn30',
        title: 'Lección 30: Maestría Femenina',
        desc: 'Examen de control absoluto de la Reina.'
    },
    // Unidad 5: Las Torres Inquebrantables
    {
        id: 'lvl1-mod5-lsn1',
        title: 'Lección 1: Movimiento ortogonal',
        desc: 'Dominio estricto de filas y columnas.'
    },
    {
        id: 'lvl1-mod5-lsn2',
        title: 'Lección 2: Las columnas abiertas',
        desc: 'Las autopistas de las Torres.'
    },
    {
        id: 'lvl1-mod5-lsn3',
        title: 'Lección 3: Las columnas semiabiertas',
        desc: 'Preparando el asalto estructural.'
    },
    {
        id: 'lvl1-mod5-lsn4',
        title: 'Lección 4: Torres dobladas',
        desc: 'Multiplicando la potencia de fuego.'
    },
    {
        id: 'lvl1-mod5-lsn5',
        title: 'Lección 5: La séptima fila',
        desc: 'El lugar ideal para atacar a la infantería.'
    },
    {
        id: 'lvl1-mod5-lsn6',
        title: 'Lección 6: Torres gemelas en séptima',
        desc: 'La "barredora" mortal del tablero.'
    },
    {
        id: 'lvl1-mod5-lsn7',
        title: 'Lección 7: Ataque de pasillo',
        desc: 'Visualizando la debilidad de la primera fila.'
    },
    {
        id: 'lvl1-mod5-lsn8',
        title: 'Lección 8: El ascensor de Torre',
        desc: 'Desarrollando la Torre por la tercera fila.'
    },
    {
        id: 'lvl1-mod5-lsn9',
        title: 'Lección 9: Torres conectadas',
        desc: 'Garantizando apoyo mutuo.'
    },
    {
        id: 'lvl1-mod5-lsn10',
        title: 'Lección 10: La calidad de 5 puntos',
        desc: 'Evaluando el peso de la Torre.'
    },
    {
        id: 'lvl1-mod5-lsn11',
        title: 'Lección 11: Torre bloqueada por sus peones',
        desc: 'El síndrome de la Torre inútil.'
    },
    {
        id: 'lvl1-mod5-lsn12',
        title: 'Lección 12: Liberación de la Torre',
        desc: 'Creando rupturas para ganar espacio.'
    },
    {
        id: 'lvl1-mod5-lsn13',
        title: 'Lección 13: La jaula de la Torre',
        desc: 'Trampas típicas en las esquinas a1 y h1.'
    },
    {
        id: 'lvl1-mod5-lsn14',
        title: 'Lección 14: Centralización de Torres',
        desc: 'Las casillas d1 y e1 (d8, e8).'
    },
    {
        id: 'lvl1-mod5-lsn15',
        title: 'Lección 15: Ataques de flanco con Torres',
        desc: 'Presión lateral al monarca.'
    },
    {
        id: 'lvl1-mod5-lsn16',
        title: 'Lección 16: Rayos X rectos',
        desc: 'Amenazando piezas detrás del enemigo.'
    },
    {
        id: 'lvl1-mod5-lsn17',
        title: 'Lección 17: Defensa pasiva vs activa',
        desc: 'Torre detrás del peón propio vs rival.'
    },
    {
        id: 'lvl1-mod5-lsn18',
        title: 'Lección 18: Cortando al Rey',
        desc: 'Restricción de movilidad en los finales.'
    },
    {
        id: 'lvl1-mod5-lsn19',
        title: 'Lección 19: Torre contra dos menores',
        desc: 'Cómo enfrentar el desequilibrio material.'
    },
    {
        id: 'lvl1-mod5-lsn20',
        title: 'Lección 20: Posición de Philidor',
        desc: 'El final defensivo más importante.'
    },
    {
        id: 'lvl1-mod5-lsn21',
        title: 'Lección 21: Posición de Lucena',
        desc: 'Técnica del puente para ganar finales.'
    },
    {
        id: 'lvl1-mod5-lsn22',
        title: 'Lección 22: La clavada de Torre',
        desc: 'Inmovilizando piezas valiosas sobre la columna.'
    },
    {
        id: 'lvl1-mod5-lsn23',
        title: 'Lección 23: Jaque perpetuo con Torre',
        desc: 'Forzando el empate en posiciones críticas.'
    },
    {
        id: 'lvl1-mod5-lsn24',
        title: 'Lección 24: El peón de Torre',
        desc: 'Peculiaridades del peón a y h.'
    },
    {
        id: 'lvl1-mod5-lsn25',
        title: 'Lección 25: Torre activa vs pasiva',
        desc: 'La diferencia entre ganar y empatar.'
    },
    {
        id: 'lvl1-mod5-lsn26',
        title: 'Lección 26: El cañón de Alekhine',
        desc: 'Tres piezas pesadas alineadas.'
    },
    {
        id: 'lvl1-mod5-lsn27',
        title: 'Lección 27: Sacrificios para despeje',
        desc: 'Entregar la Torre para cazar al Rey.'
    },
    {
        id: 'lvl1-mod5-lsn28',
        title: 'Lección 28: Defensa transversal',
        desc: 'Protegiendo peones desde la 4ta fila.'
    },
    {
        id: 'lvl1-mod5-lsn29',
        title: 'Lección 29: Captura de banda',
        desc: 'Eliminando peones laterales rápidamente.'
    },
    {
        id: 'lvl1-mod5-lsn30',
        title: 'Lección 30: Dominio de la Columna',
        desc: 'Examen práctico de estrategia de Torre.'
    },
    // Unidad 6: Francotiradores y Alfiles
    {
        id: 'lvl1-mod6-lsn1',
        title: 'Lección 1: Dominio del color',
        desc: 'Comprendiendo las limitaciones de moverse en X.'
    },
    {
        id: 'lvl1-mod6-lsn2',
        title: 'Lección 2: La pareja de alfiles',
        desc: 'El control absoluto del tablero.'
    },
    {
        id: 'lvl1-mod6-lsn3',
        title: 'Lección 3: Alfiles de distinto color',
        desc: 'La receta clásica para los empates.'
    },
    {
        id: 'lvl1-mod6-lsn4',
        title: 'Lección 4: Alfiles de mismo color',
        desc: 'Ventajas estructurales en el final.'
    },
    {
        id: 'lvl1-mod6-lsn5',
        title: 'Lección 5: El fianchetto',
        desc: 'Ubicación magistral en g2, b2, g7, b7.'
    },
    {
        id: 'lvl1-mod6-lsn6',
        title: 'Lección 6: El Alfil español',
        desc: 'La presión desde b5 o g5.'
    },
    {
        id: 'lvl1-mod6-lsn7',
        title: 'Lección 7: El Alfil italiano',
        desc: 'Apuntando directamente a f7 o f2.'
    },
    {
        id: 'lvl1-mod6-lsn8',
        title: 'Lección 8: El Alfil bueno',
        desc: 'Moviéndose libre de sus propios peones.'
    },
    {
        id: 'lvl1-mod6-lsn9',
        title: 'Lección 9: El Alfil malo',
        desc: 'Encerrado por la estructura propia.'
    },
    {
        id: 'lvl1-mod6-lsn10',
        title: 'Lección 10: Revitalizando el Alfil malo',
        desc: 'Reubicación hacia diagonales abiertas.'
    },
    {
        id: 'lvl1-mod6-lsn11',
        title: 'Lección 11: La clavada diagonal absoluta',
        desc: 'Inmovilizando sobre el Rey.'
    },
    {
        id: 'lvl1-mod6-lsn12',
        title: 'Lección 12: La clavada diagonal relativa',
        desc: 'Inmovilizando sobre la Dama.'
    },
    {
        id: 'lvl1-mod6-lsn13',
        title: 'Lección 13: El sacrificio en h7 (Regalo Griego)',
        desc: 'Ataque destructivo al enroque.'
    },
    {
        id: 'lvl1-mod6-lsn14',
        title: 'Lección 14: Rayos X de Alfil',
        desc: 'Amenazas ocultas detrás de piezas menores.'
    },
    {
        id: 'lvl1-mod6-lsn15',
        title: 'Lección 15: Ataque a la descubierta',
        desc: 'Mover un peón o caballo para revelar el poder.'
    },
    {
        id: 'lvl1-mod6-lsn16',
        title: 'Lección 16: Alfil contra Caballo (Posiciones abiertas)',
        desc: 'Por qué el Alfil domina a distancia.'
    },
    {
        id: 'lvl1-mod6-lsn17',
        title: 'Lección 17: Caballo contra Alfil (Posiciones cerradas)',
        desc: 'Por qué el Alfil fracasa sin espacio.'
    },
    {
        id: 'lvl1-mod6-lsn18',
        title: 'Lección 18: Bloqueando la diagonal mayor',
        desc: 'Cerrando el paso a a1-h8 o h1-a8.'
    },
    {
        id: 'lvl1-mod6-lsn19',
        title: 'Lección 19: El Alfil interponiéndose',
        desc: 'Defensa rápida contra jaques molestos.'
    },
    {
        id: 'lvl1-mod6-lsn20',
        title: 'Lección 20: El Alfil defensor del Rey',
        desc: 'Protección férrea desde g2 o g7.'
    },
    {
        id: 'lvl1-mod6-lsn21',
        title: 'Lección 21: Alfiles bloqueados en esquinas',
        desc: 'Trampas típicas donde se pierde la pieza.'
    },
    {
        id: 'lvl1-mod6-lsn22',
        title: 'Lección 22: Valoración dinámica',
        desc: 'Cuándo un Alfil vale más de 3 puntos.'
    },
    {
        id: 'lvl1-mod6-lsn23',
        title: 'Lección 23: Cortando al monarca enemigo',
        desc: 'El uso defensivo de diagonales largas.'
    },
    {
        id: 'lvl1-mod6-lsn24',
        title: 'Lección 24: Sinergia Alfil-Reina',
        desc: 'Baterías letales en el medio juego.'
    },
    {
        id: 'lvl1-mod6-lsn25',
        title: 'Lección 25: El Alfil francotirador',
        desc: 'Atacando desde la base inicial (c1, f1).'
    },
    {
        id: 'lvl1-mod6-lsn26',
        title: 'Lección 26: Desequilibrio material temprano',
        desc: 'Cambiar Alfil por Caballo sin razón.'
    },
    {
        id: 'lvl1-mod6-lsn27',
        title: 'Lección 27: El avance b4 / g4',
        desc: 'Peones atacando Alfiles avanzados.'
    },
    {
        id: 'lvl1-mod6-lsn28',
        title: 'Lección 28: Salvando al Alfil atrapado',
        desc: 'Rupturas tácticas de emergencia.'
    },
    {
        id: 'lvl1-mod6-lsn29',
        title: 'Lección 29: Finales de Alfiles',
        desc: 'Ganando la carrera del peón lejano.'
    },
    {
        id: 'lvl1-mod6-lsn30',
        title: 'Lección 30: Dominio Diagonal',
        desc: 'Examen de control posicional y puntería.'
    },
    // Unidad 7: La Caballería Estratégica
    {
        id: 'lvl1-mod7-lsn1',
        title: 'Lección 1: Anatomía del salto en L',
        desc: 'Comprendiendo las 8 casillas de destino.'
    },
    {
        id: 'lvl1-mod7-lsn2',
        title: 'Lección 2: La dualidad del color',
        desc: 'El Caballo siempre alterna entre blanco y negro.'
    },
    {
        id: 'lvl1-mod7-lsn3',
        title: 'Lección 3: El Caballo en el centro',
        desc: 'Máximo poder radial.'
    },
    {
        id: 'lvl1-mod7-lsn4',
        title: 'Lección 4: El Caballo en el borde',
        desc: 'Tristeza equina: control de solo 4 casillas.'
    },
    {
        id: 'lvl1-mod7-lsn5',
        title: 'Lección 5: Puestos de avanzada (Outposts)',
        desc: 'Instalando al Caballo en f5, d5, e5.'
    },
    {
        id: 'lvl1-mod7-lsn6',
        title: 'Lección 6: El Caballo bloqueador',
        desc: 'La mejor pieza para frenar peones pasados.'
    },
    {
        id: 'lvl1-mod7-lsn7',
        title: 'Lección 7: Ataque doble (Tenedor familiar)',
        desc: 'Atacando a Rey y Torre a la vez.'
    },
    {
        id: 'lvl1-mod7-lsn8',
        title: 'Lección 8: Tenedor múltiple',
        desc: 'El Caballo amenazando a 3 o 4 piezas.'
    },
    {
        id: 'lvl1-mod7-lsn9',
        title: 'Lección 9: Táctica del ataque descubierto',
        desc: 'Saltando para revelar el ataque de otra pieza.'
    },
    {
        id: 'lvl1-mod7-lsn10',
        title: 'Lección 10: La Coz inminente',
        desc: 'Maniobras preparatorias para el mate ahogado.'
    },
    {
        id: 'lvl1-mod7-lsn11',
        title: 'Lección 11: Defendiendo con el salto',
        desc: 'Llegando al rescate justo a tiempo.'
    },
    {
        id: 'lvl1-mod7-lsn12',
        title: 'Lección 12: El pulpo de Kasparov',
        desc: 'Un Caballo invencible en territorio enemigo.'
    },
    {
        id: 'lvl1-mod7-lsn13',
        title: 'Lección 13: Sinergia Caballo-Reina',
        desc: 'La pareja de ataque más compleja del ajedrez.'
    },
    {
        id: 'lvl1-mod7-lsn14',
        title: 'Lección 14: Caballo en posiciones cerradas',
        desc: 'Navegando entre peones trabados.'
    },
    {
        id: 'lvl1-mod7-lsn15',
        title: 'Lección 15: Restricción del Caballo',
        desc: 'Cómo quitarle las casillas de salto.'
    },
    {
        id: 'lvl1-mod7-lsn16',
        title: 'Lección 16: El Caballo atrapado en el borde',
        desc: 'Cazando a la caballería rival.'
    },
    {
        id: 'lvl1-mod7-lsn17',
        title: 'Lección 17: Redirección táctica',
        desc: 'Maniobras de 3 pasos (ej: c3-e2-g3).'
    },
    {
        id: 'lvl1-mod7-lsn18',
        title: 'Lección 18: Desarrollo temprano',
        desc: 'Por qué "Caballos antes que Alfiles".'
    },
    {
        id: 'lvl1-mod7-lsn19',
        title: 'Lección 19: Sacrificio táctico de Caballo',
        desc: 'Destruyendo el enroque enemigo en f7 o g7.'
    },
    {
        id: 'lvl1-mod7-lsn20',
        title: 'Lección 20: Bloqueo ciego',
        desc: 'El rival olvida que el Caballo puede saltar.'
    },
    {
        id: 'lvl1-mod7-lsn21',
        title: 'Lección 21: Caballo guardián',
        desc: 'El clásico f3 (o f6) protegiendo h2 (h7).'
    },
    {
        id: 'lvl1-mod7-lsn22',
        title: 'Lección 22: Persecución del Caballo',
        desc: 'Atacando al corcel con peones.'
    },
    {
        id: 'lvl1-mod7-lsn23',
        title: 'Lección 23: Caballo contra peones lejanos',
        desc: 'El punto débil del salto corto en finales.'
    },
    {
        id: 'lvl1-mod7-lsn24',
        title: 'Lección 24: Mate con Alfil y Caballo (Teoría)',
        desc: 'Conociendo la existencia de este patrón.'
    },
    {
        id: 'lvl1-mod7-lsn25',
        title: 'Lección 25: Tensión Caballo-Alfil',
        desc: 'Saber cuándo aceptar el intercambio.'
    },
    {
        id: 'lvl1-mod7-lsn26',
        title: 'Lección 26: El salto defensivo a d2 o e2',
        desc: 'Reagrupación en la apertura.'
    },
    {
        id: 'lvl1-mod7-lsn27',
        title: 'Lección 27: Triangulación imaginaria',
        desc: 'Por qué el Caballo no puede perder un tiempo.'
    },
    {
        id: 'lvl1-mod7-lsn28',
        title: 'Lección 28: Dos Caballos en defensa',
        desc: 'Estructuras hiper-sólidas en el centro.'
    },
    {
        id: 'lvl1-mod7-lsn29',
        title: 'Lección 29: Control de columnas de peones',
        desc: 'Bloqueando el avance.'
    },
    {
        id: 'lvl1-mod7-lsn30',
        title: 'Lección 30: Saltos Maestros',
        desc: 'Examen de visión y cálculo táctico de Caballo.'
    },
    // Unidad 8: El Enroque y Seguridad
    {
        id: 'lvl1-mod8-lsn1',
        title: 'Lección 1: Reglas absolutas del Enroque',
        desc: 'Requisitos inquebrantables.'
    },
    {
        id: 'lvl1-mod8-lsn2',
        title: 'Lección 2: Enroque Corto (0-0)',
        desc: 'Rápido, sólido y seguro.'
    },
    {
        id: 'lvl1-mod8-lsn3',
        title: 'Lección 3: Enroque Largo (0-0-0)',
        desc: 'Ofensivo, activo y ambicioso.'
    },
    {
        id: 'lvl1-mod8-lsn4',
        title: 'Lección 4: Rey ya movido',
        desc: 'Pérdida permanente del privilegio.'
    },
    {
        id: 'lvl1-mod8-lsn5',
        title: 'Lección 5: Torre ya movida',
        desc: 'Restricción de flanco específico.'
    },
    {
        id: 'lvl1-mod8-lsn6',
        title: 'Lección 6: Enrocar estando en Jaque',
        desc: 'Desmitificando el movimiento ilegal.'
    },
    {
        id: 'lvl1-mod8-lsn7',
        title: 'Lección 7: Cruzar casillas atacadas',
        desc: 'El peligro invisible que prohíbe enrocar.'
    },
    {
        id: 'lvl1-mod8-lsn8',
        title: 'Lección 8: El escudo protector ideal',
        desc: 'F2, G2, H2 intocables.'
    },
    {
        id: 'lvl1-mod8-lsn9',
        title: 'Lección 9: Debilitando el escudo',
        desc: 'El avance h3 o g3: pro y contras.'
    },
    {
        id: 'lvl1-mod8-lsn10',
        title: 'Lección 10: Ataques al enroque debilitado',
        desc: 'Cómo explota el rival tus avances de peón.'
    },
    {
        id: 'lvl1-mod8-lsn11',
        title: 'Lección 11: Enroques opuestos',
        desc: 'Carrera de tormenta de peones.'
    },
    {
        id: 'lvl1-mod8-lsn12',
        title: 'Lección 12: Tormenta de peones explicada',
        desc: 'Avanzar a fondo contra el Rey enemigo.'
    },
    {
        id: 'lvl1-mod8-lsn13',
        title: 'Lección 13: El enroque artificial',
        desc: 'Caminando con el Rey hacia la seguridad.'
    },
    {
        id: 'lvl1-mod8-lsn14',
        title: 'Lección 14: Retrasando el enroque',
        desc: 'Manteniendo al rival en la incertidumbre.'
    },
    {
        id: 'lvl1-mod8-lsn15',
        title: 'Lección 15: Peligros del Rey central',
        desc: 'El mate fulminante en el medio juego.'
    },
    {
        id: 'lvl1-mod8-lsn16',
        title: 'Lección 16: Defender el enroque corto',
        desc: 'Caballo en f3 y Alfil en e2/g2.'
    },
    {
        id: 'lvl1-mod8-lsn17',
        title: 'Lección 17: Defender el enroque largo',
        desc: 'Cuidando el peón de a2.'
    },
    {
        id: 'lvl1-mod8-lsn18',
        title: 'Lección 18: El fianchetto protector',
        desc: 'La gran diagonal sellada.'
    },
    {
        id: 'lvl1-mod8-lsn19',
        title: 'Lección 19: Agujeros estructurales (Holes)',
        desc: 'Casillas débiles f3/h3 alrededor del Rey.'
    },
    {
        id: 'lvl1-mod8-lsn20',
        title: 'Lección 20: El sacrificio destructor',
        desc: 'Alfil por h7 (El regalo griego).'
    },
    {
        id: 'lvl1-mod8-lsn21',
        title: 'Lección 21: Mates en octava fila',
        desc: 'La ventana de escape necesaria.'
    },
    {
        id: 'lvl1-mod8-lsn22',
        title: 'Lección 22: Creando una ventana',
        desc: 'Cuándo mover h3 para dar aire.'
    },
    {
        id: 'lvl1-mod8-lsn23',
        title: 'Lección 23: Tensión en el centro',
        desc: 'Por qué no enrocar si el centro está cerrado.'
    },
    {
        id: 'lvl1-mod8-lsn24',
        title: 'Lección 24: El ataque de las minorías',
        desc: 'Estrategias a largo plazo en flancos.'
    },
    {
        id: 'lvl1-mod8-lsn25',
        title: 'Lección 25: Columnas abiertas y el enroque',
        desc: 'Peligros letales de la Torre enemiga.'
    },
    {
        id: 'lvl1-mod8-lsn26',
        title: 'Lección 26: El Alfil cortando el enroque',
        desc: 'Impidiendo el escape del monarca.'
    },
    {
        id: 'lvl1-mod8-lsn27',
        title: 'Lección 27: Sacrificios en f7',
        desc: 'Destrucción en las aperturas abiertas.'
    },
    {
        id: 'lvl1-mod8-lsn28',
        title: 'Lección 28: Dama en defensa',
        desc: 'Reagrupando la pieza mayor.'
    },
    {
        id: 'lvl1-mod8-lsn29',
        title: 'Lección 29: Estructura de castillo',
        desc: 'Posiciones defensivas impenetrables.'
    },
    {
        id: 'lvl1-mod8-lsn30',
        title: 'Lección 30: Muralla Inquebrantable',
        desc: 'Prueba práctica de seguridad y enroque.'
    },
    // Unidad 9: Principios de Intercambio
    {
        id: 'lvl1-mod9-lsn1',
        title: 'Lección 1: Contando Atacantes y Defensores',
        desc: 'La regla matemática básica para capturar.'
    },
    {
        id: 'lvl1-mod9-lsn2',
        title: 'Lección 2: La captura limpia',
        desc: 'Llevarte material sin represalias.'
    },
    {
        id: 'lvl1-mod9-lsn3',
        title: 'Lección 3: Intercambio parejo',
        desc: 'Peón por peón, caballo por caballo.'
    },
    {
        id: 'lvl1-mod9-lsn4',
        title: 'Lección 4: Ganando "La Calidad"',
        desc: 'Caballo o Alfil por Torre rival.'
    },
    {
        id: 'lvl1-mod9-lsn5',
        title: 'Lección 5: Simplificación por ventaja',
        desc: 'Cambiar todo cuando vas ganando material.'
    },
    {
        id: 'lvl1-mod9-lsn6',
        title: 'Lección 6: Evitando simplificar',
        desc: 'Qué hacer cuando vas perdiendo material.'
    },
    {
        id: 'lvl1-mod9-lsn7',
        title: 'Lección 7: Capturando al defensor',
        desc: 'Eliminar a quien protege el objetivo real.'
    },
    {
        id: 'lvl1-mod9-lsn8',
        title: 'Lección 8: Tensión posicional',
        desc: 'Dejar que el rival capture primero.'
    },
    {
        id: 'lvl1-mod9-lsn9',
        title: 'Lección 9: Captura con jaque intermedio',
        desc: 'Modificando el orden matemático.'
    },
    {
        id: 'lvl1-mod9-lsn10',
        title: 'Lección 10: Zwischenzug',
        desc: 'La jugada intermedia sorpresa.'
    },
    {
        id: 'lvl1-mod9-lsn11',
        title: 'Lección 11: Peón envenenado',
        desc: 'Capturas que llevan a la trampa.'
    },
    {
        id: 'lvl1-mod9-lsn12',
        title: 'Lección 12: Valor relativo dinámico',
        desc: 'Cuándo un Caballo vale más que una Torre.'
    },
    {
        id: 'lvl1-mod9-lsn13',
        title: 'Lección 13: El centro de gravedad',
        desc: 'Decidiendo qué zona intercambiar.'
    },
    {
        id: 'lvl1-mod9-lsn14',
        title: 'Lección 14: Liberación de espacio',
        desc: 'Sacrificar peón para abrir líneas.'
    },
    {
        id: 'lvl1-mod9-lsn15',
        title: 'Lección 15: Intercambio de damas',
        desc: 'Transición directa hacia el final.'
    },
    {
        id: 'lvl1-mod9-lsn16',
        title: 'Lección 16: El Alfil por el Caballo',
        desc: 'Cambios estratégicos en posiciones cerradas.'
    },
    {
        id: 'lvl1-mod9-lsn17',
        title: 'Lección 17: Pareja de Alfiles rota',
        desc: 'Decidir si vale la pena perderla.'
    },
    {
        id: 'lvl1-mod9-lsn18',
        title: 'Lección 18: Creación de peones doblados',
        desc: 'Destruyendo la estructura del enemigo.'
    },
    {
        id: 'lvl1-mod9-lsn19',
        title: 'Lección 19: Retirada táctica',
        desc: 'Mejor retroceder que intercambiar mal.'
    },
    {
        id: 'lvl1-mod9-lsn20',
        title: 'Lección 20: Desviación (Deflection)',
        desc: 'Obligar a una pieza a abandonar su defensa.'
    },
    {
        id: 'lvl1-mod9-lsn21',
        title: 'Lección 21: Sobrecarga',
        desc: 'Cuando una pieza defiende demasiadas cosas.'
    },
    {
        id: 'lvl1-mod9-lsn22',
        title: 'Lección 22: Ganando un tiempo',
        desc: 'Capturar atacando.'
    },
    {
        id: 'lvl1-mod9-lsn23',
        title: 'Lección 23: Desarrollo a cambio de peón',
        desc: 'Concepto básico de gambito.'
    },
    {
        id: 'lvl1-mod9-lsn24',
        title: 'Lección 24: Material vs Iniciativa',
        desc: 'Evaluando la compensación.'
    },
    {
        id: 'lvl1-mod9-lsn25',
        title: 'Lección 25: Intercambios para ahogado',
        desc: 'Salvando una partida perdida.'
    },
    {
        id: 'lvl1-mod9-lsn26',
        title: 'Lección 26: Recaptura lógica',
        desc: 'Peón hacia el centro siempre que sea posible.'
    },
    {
        id: 'lvl1-mod9-lsn27',
        title: 'Lección 27: Cadenas de intercambio',
        desc: 'Secuencias largas de captura.'
    },
    {
        id: 'lvl1-mod9-lsn28',
        title: 'Lección 28: Evaluando la posición resultante',
        desc: 'Visión a futuro tras el cambio.'
    },
    {
        id: 'lvl1-mod9-lsn29',
        title: 'Lección 29: Falsa protección',
        desc: 'Piezas defendidas por piezas clavadas.'
    },
    {
        id: 'lvl1-mod9-lsn30',
        title: 'Lección 30: Maestro del Comercio',
        desc: 'Examen de evaluación de capturas complejas.'
    },
    // Unidad 10: Mates Básicos (Checkmates)
    {
        id: 'lvl1-mod10-lsn1',
        title: 'Lección 1: Reconociendo el Mate',
        desc: 'Qué hace que el juego termine.'
    },
    {
        id: 'lvl1-mod10-lsn2',
        title: 'Lección 2: La diferencia con el Ahogado',
        desc: 'El error más común de los principiantes.'
    },
    {
        id: 'lvl1-mod10-lsn3',
        title: 'Lección 3: Mate del Loco',
        desc: 'El mate más rápido posible (2 jugadas).'
    },
    {
        id: 'lvl1-mod10-lsn4',
        title: 'Lección 4: Mate del Pastor',
        desc: 'El ataque clásico a f7 en 4 jugadas.'
    },
    {
        id: 'lvl1-mod10-lsn5',
        title: 'Lección 5: Defendiéndose del Pastor',
        desc: 'Cómo castigar a quien lo intenta.'
    },
    {
        id: 'lvl1-mod10-lsn6',
        title: 'Lección 6: Mate de Pasillo',
        desc: 'Castigo por no tener ventana de escape.'
    },
    {
        id: 'lvl1-mod10-lsn7',
        title: 'Lección 7: Mate de la escalera',
        desc: 'Dos torres empujando al Rey al borde.'
    },
    {
        id: 'lvl1-mod10-lsn8',
        title: 'Lección 8: Mate con Rey y Dama',
        desc: 'La caja restrictiva.'
    },
    {
        id: 'lvl1-mod10-lsn9',
        title: 'Lección 9: Peligro de ahogado con Dama',
        desc: 'Precauciones extremas en la esquina.'
    },
    {
        id: 'lvl1-mod10-lsn10',
        title: 'Lección 10: Mate con Rey y Torre',
        desc: 'Usando la oposición del Rey.'
    },
    {
        id: 'lvl1-mod10-lsn11',
        title: 'Lección 11: La maniobra de espera con Torre',
        desc: 'Pasando el turno al rival.'
    },
    {
        id: 'lvl1-mod10-lsn12',
        title: 'Lección 12: El mate del beso de la muerte',
        desc: 'Dama apoyada justo enfrente del Rey.'
    },
    {
        id: 'lvl1-mod10-lsn13',
        title: 'Lección 13: Mate árabe',
        desc: 'Torre y Caballo en la esquina.'
    },
    {
        id: 'lvl1-mod10-lsn14',
        title: 'Lección 14: Mate de Anastasia (Concepto)',
        desc: 'Columna abierta y caballo bloqueador.'
    },
    {
        id: 'lvl1-mod10-lsn15',
        title: 'Lección 15: Mate de la Coz (Smothered)',
        desc: 'Rey asfixiado por sus propias piezas.'
    },
    {
        id: 'lvl1-mod10-lsn16',
        title: 'Lección 16: Jaque doble mortal',
        desc: 'Preparando el mate de la Coz.'
    },
    {
        id: 'lvl1-mod10-lsn17',
        title: 'Lección 17: Mate de Legal',
        desc: 'Sacrificio de Dama por desarrollo central.'
    },
    {
        id: 'lvl1-mod10-lsn18',
        title: 'Lección 18: Mate de Epaulette',
        desc: 'Las torres bloquean la huida del Rey.'
    },
    {
        id: 'lvl1-mod10-lsn19',
        title: 'Lección 19: Mate de Boden (Concepto)',
        desc: 'Alfiles cruzados mortales.'
    },
    {
        id: 'lvl1-mod10-lsn20',
        title: 'Lección 20: Cortando casillas de escape',
        desc: 'El rol silencioso de las piezas menores.'
    },
    {
        id: 'lvl1-mod10-lsn21',
        title: 'Lección 21: Mates en 1 evidentes',
        desc: 'Buscando debilidades frontales.'
    },
    {
        id: 'lvl1-mod10-lsn22',
        title: 'Lección 22: Mates en 1 ocultos',
        desc: 'Movimientos hacia atrás o descubiertos.'
    },
    {
        id: 'lvl1-mod10-lsn23',
        title: 'Lección 23: Batería de mate',
        desc: 'Dama apoyada por Alfil a gran distancia.'
    },
    {
        id: 'lvl1-mod10-lsn24',
        title: 'Lección 24: Destruyendo al defensor',
        desc: 'Para dar mate inmediatamente después.'
    },
    {
        id: 'lvl1-mod10-lsn25',
        title: 'Lección 25: Extracción del Rey',
        desc: 'Forzando al monarca a salir al centro.'
    },
    {
        id: 'lvl1-mod10-lsn26',
        title: 'Lección 26: Red de Mate',
        desc: 'Tejiendo una trampa de la que no hay escape.'
    },
    {
        id: 'lvl1-mod10-lsn27',
        title: 'Lección 27: El sacrificio definitivo',
        desc: 'Abrir líneas con fuego.'
    },
    {
        id: 'lvl1-mod10-lsn28',
        title: 'Lección 28: Ataques al flanco rey',
        desc: 'Combinando todas las piezas.'
    },
    {
        id: 'lvl1-mod10-lsn29',
        title: 'Lección 29: Precisión milimétrica',
        desc: 'El orden correcto de las jugadas para el mate.'
    },
    {
        id: 'lvl1-mod10-lsn30',
        title: 'Lección 30: Graduación Nivel A1',
        desc: 'Reconoce y ejecuta el jaque mate con confianza.'
    },
    // ==========================================
    // BLOQUE II: TÁCTICA DE NIVEL A2
    // ==========================================
    // Unidad 11: La Clavada Absoluta
    {
        id: 'lvl2-mod11-lsn1',
        title: 'Lección 1: La Clavada Absoluta - Escenario 1',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn2',
        title: 'Lección 2: La Clavada Absoluta - Escenario 2',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn3',
        title: 'Lección 3: La Clavada Absoluta - Escenario 3',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn4',
        title: 'Lección 4: La Clavada Absoluta - Escenario 4',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn5',
        title: 'Lección 5: La Clavada Absoluta - Escenario 5',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn6',
        title: 'Lección 6: La Clavada Absoluta - Escenario 6',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn7',
        title: 'Lección 7: La Clavada Absoluta - Escenario 7',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn8',
        title: 'Lección 8: La Clavada Absoluta - Escenario 8',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn9',
        title: 'Lección 9: La Clavada Absoluta - Escenario 9',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn10',
        title: 'Lección 10: La Clavada Absoluta - Escenario 10',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn11',
        title: 'Lección 11: La Clavada Absoluta - Escenario 11',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn12',
        title: 'Lección 12: La Clavada Absoluta - Escenario 12',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn13',
        title: 'Lección 13: La Clavada Absoluta - Escenario 13',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn14',
        title: 'Lección 14: La Clavada Absoluta - Escenario 14',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn15',
        title: 'Lección 15: La Clavada Absoluta - Escenario 15',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn16',
        title: 'Lección 16: La Clavada Absoluta - Escenario 16',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn17',
        title: 'Lección 17: La Clavada Absoluta - Escenario 17',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn18',
        title: 'Lección 18: La Clavada Absoluta - Escenario 18',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn19',
        title: 'Lección 19: La Clavada Absoluta - Escenario 19',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn20',
        title: 'Lección 20: La Clavada Absoluta - Escenario 20',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn21',
        title: 'Lección 21: La Clavada Absoluta - Escenario 21',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn22',
        title: 'Lección 22: La Clavada Absoluta - Escenario 22',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn23',
        title: 'Lección 23: La Clavada Absoluta - Escenario 23',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn24',
        title: 'Lección 24: La Clavada Absoluta - Escenario 24',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn25',
        title: 'Lección 25: La Clavada Absoluta - Escenario 25',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn26',
        title: 'Lección 26: La Clavada Absoluta - Escenario 26',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn27',
        title: 'Lección 27: La Clavada Absoluta - Escenario 27',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn28',
        title: 'Lección 28: La Clavada Absoluta - Escenario 28',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn29',
        title: 'Lección 29: La Clavada Absoluta - Escenario 29',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    {
        id: 'lvl2-mod11-lsn30',
        title: 'Lección 30: La Clavada Absoluta - Escenario 30',
        desc: 'Ejercicio práctico enfocado en ejercicios donde inmovilizamos una pieza enemiga frente a su rey.'
    },
    // Unidad 12: La Clavada Relativa
    {
        id: 'lvl2-mod12-lsn1',
        title: 'Lección 1: La Clavada Relativa - Escenario 1',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn2',
        title: 'Lección 2: La Clavada Relativa - Escenario 2',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn3',
        title: 'Lección 3: La Clavada Relativa - Escenario 3',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn4',
        title: 'Lección 4: La Clavada Relativa - Escenario 4',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn5',
        title: 'Lección 5: La Clavada Relativa - Escenario 5',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn6',
        title: 'Lección 6: La Clavada Relativa - Escenario 6',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn7',
        title: 'Lección 7: La Clavada Relativa - Escenario 7',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn8',
        title: 'Lección 8: La Clavada Relativa - Escenario 8',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn9',
        title: 'Lección 9: La Clavada Relativa - Escenario 9',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn10',
        title: 'Lección 10: La Clavada Relativa - Escenario 10',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn11',
        title: 'Lección 11: La Clavada Relativa - Escenario 11',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn12',
        title: 'Lección 12: La Clavada Relativa - Escenario 12',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn13',
        title: 'Lección 13: La Clavada Relativa - Escenario 13',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn14',
        title: 'Lección 14: La Clavada Relativa - Escenario 14',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn15',
        title: 'Lección 15: La Clavada Relativa - Escenario 15',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn16',
        title: 'Lección 16: La Clavada Relativa - Escenario 16',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn17',
        title: 'Lección 17: La Clavada Relativa - Escenario 17',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn18',
        title: 'Lección 18: La Clavada Relativa - Escenario 18',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn19',
        title: 'Lección 19: La Clavada Relativa - Escenario 19',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn20',
        title: 'Lección 20: La Clavada Relativa - Escenario 20',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn21',
        title: 'Lección 21: La Clavada Relativa - Escenario 21',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn22',
        title: 'Lección 22: La Clavada Relativa - Escenario 22',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn23',
        title: 'Lección 23: La Clavada Relativa - Escenario 23',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn24',
        title: 'Lección 24: La Clavada Relativa - Escenario 24',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn25',
        title: 'Lección 25: La Clavada Relativa - Escenario 25',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn26',
        title: 'Lección 26: La Clavada Relativa - Escenario 26',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn27',
        title: 'Lección 27: La Clavada Relativa - Escenario 27',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn28',
        title: 'Lección 28: La Clavada Relativa - Escenario 28',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn29',
        title: 'Lección 29: La Clavada Relativa - Escenario 29',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    {
        id: 'lvl2-mod12-lsn30',
        title: 'Lección 30: La Clavada Relativa - Escenario 30',
        desc: 'Ejercicio práctico enfocado en inmovilizar piezas frente a la dama enemiga.'
    },
    // Unidad 13: El Ataque Doble (Tenedores)
    {
        id: 'lvl2-mod13-lsn1',
        title: 'Lección 1: El Ataque Doble (Tenedores) - Escenario 1',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn2',
        title: 'Lección 2: El Ataque Doble (Tenedores) - Escenario 2',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn3',
        title: 'Lección 3: El Ataque Doble (Tenedores) - Escenario 3',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn4',
        title: 'Lección 4: El Ataque Doble (Tenedores) - Escenario 4',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn5',
        title: 'Lección 5: El Ataque Doble (Tenedores) - Escenario 5',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn6',
        title: 'Lección 6: El Ataque Doble (Tenedores) - Escenario 6',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn7',
        title: 'Lección 7: El Ataque Doble (Tenedores) - Escenario 7',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn8',
        title: 'Lección 8: El Ataque Doble (Tenedores) - Escenario 8',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn9',
        title: 'Lección 9: El Ataque Doble (Tenedores) - Escenario 9',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn10',
        title: 'Lección 10: El Ataque Doble (Tenedores) - Escenario 10',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn11',
        title: 'Lección 11: El Ataque Doble (Tenedores) - Escenario 11',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn12',
        title: 'Lección 12: El Ataque Doble (Tenedores) - Escenario 12',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn13',
        title: 'Lección 13: El Ataque Doble (Tenedores) - Escenario 13',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn14',
        title: 'Lección 14: El Ataque Doble (Tenedores) - Escenario 14',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn15',
        title: 'Lección 15: El Ataque Doble (Tenedores) - Escenario 15',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn16',
        title: 'Lección 16: El Ataque Doble (Tenedores) - Escenario 16',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn17',
        title: 'Lección 17: El Ataque Doble (Tenedores) - Escenario 17',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn18',
        title: 'Lección 18: El Ataque Doble (Tenedores) - Escenario 18',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn19',
        title: 'Lección 19: El Ataque Doble (Tenedores) - Escenario 19',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn20',
        title: 'Lección 20: El Ataque Doble (Tenedores) - Escenario 20',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn21',
        title: 'Lección 21: El Ataque Doble (Tenedores) - Escenario 21',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn22',
        title: 'Lección 22: El Ataque Doble (Tenedores) - Escenario 22',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn23',
        title: 'Lección 23: El Ataque Doble (Tenedores) - Escenario 23',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn24',
        title: 'Lección 24: El Ataque Doble (Tenedores) - Escenario 24',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn25',
        title: 'Lección 25: El Ataque Doble (Tenedores) - Escenario 25',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn26',
        title: 'Lección 26: El Ataque Doble (Tenedores) - Escenario 26',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn27',
        title: 'Lección 27: El Ataque Doble (Tenedores) - Escenario 27',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn28',
        title: 'Lección 28: El Ataque Doble (Tenedores) - Escenario 28',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn29',
        title: 'Lección 29: El Ataque Doble (Tenedores) - Escenario 29',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    {
        id: 'lvl2-mod13-lsn30',
        title: 'Lección 30: El Ataque Doble (Tenedores) - Escenario 30',
        desc: 'Ejercicio práctico enfocado en el caballo atacando dos objetivos a la vez.'
    },
    // Unidad 14: Ataques Dobles Generales
    {
        id: 'lvl2-mod14-lsn1',
        title: 'Lección 1: Ataques Dobles Generales - Escenario 1',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn2',
        title: 'Lección 2: Ataques Dobles Generales - Escenario 2',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn3',
        title: 'Lección 3: Ataques Dobles Generales - Escenario 3',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn4',
        title: 'Lección 4: Ataques Dobles Generales - Escenario 4',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn5',
        title: 'Lección 5: Ataques Dobles Generales - Escenario 5',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn6',
        title: 'Lección 6: Ataques Dobles Generales - Escenario 6',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn7',
        title: 'Lección 7: Ataques Dobles Generales - Escenario 7',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn8',
        title: 'Lección 8: Ataques Dobles Generales - Escenario 8',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn9',
        title: 'Lección 9: Ataques Dobles Generales - Escenario 9',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn10',
        title: 'Lección 10: Ataques Dobles Generales - Escenario 10',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn11',
        title: 'Lección 11: Ataques Dobles Generales - Escenario 11',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn12',
        title: 'Lección 12: Ataques Dobles Generales - Escenario 12',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn13',
        title: 'Lección 13: Ataques Dobles Generales - Escenario 13',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn14',
        title: 'Lección 14: Ataques Dobles Generales - Escenario 14',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn15',
        title: 'Lección 15: Ataques Dobles Generales - Escenario 15',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn16',
        title: 'Lección 16: Ataques Dobles Generales - Escenario 16',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn17',
        title: 'Lección 17: Ataques Dobles Generales - Escenario 17',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn18',
        title: 'Lección 18: Ataques Dobles Generales - Escenario 18',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn19',
        title: 'Lección 19: Ataques Dobles Generales - Escenario 19',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn20',
        title: 'Lección 20: Ataques Dobles Generales - Escenario 20',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn21',
        title: 'Lección 21: Ataques Dobles Generales - Escenario 21',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn22',
        title: 'Lección 22: Ataques Dobles Generales - Escenario 22',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn23',
        title: 'Lección 23: Ataques Dobles Generales - Escenario 23',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn24',
        title: 'Lección 24: Ataques Dobles Generales - Escenario 24',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn25',
        title: 'Lección 25: Ataques Dobles Generales - Escenario 25',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn26',
        title: 'Lección 26: Ataques Dobles Generales - Escenario 26',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn27',
        title: 'Lección 27: Ataques Dobles Generales - Escenario 27',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn28',
        title: 'Lección 28: Ataques Dobles Generales - Escenario 28',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn29',
        title: 'Lección 29: Ataques Dobles Generales - Escenario 29',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    {
        id: 'lvl2-mod14-lsn30',
        title: 'Lección 30: Ataques Dobles Generales - Escenario 30',
        desc: 'Ejercicio práctico enfocado en peones y alfiles atacando simultáneamente.'
    },
    // Unidad 15: Ataques a la Descubierta
    {
        id: 'lvl2-mod15-lsn1',
        title: 'Lección 1: Ataques a la Descubierta - Escenario 1',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn2',
        title: 'Lección 2: Ataques a la Descubierta - Escenario 2',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn3',
        title: 'Lección 3: Ataques a la Descubierta - Escenario 3',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn4',
        title: 'Lección 4: Ataques a la Descubierta - Escenario 4',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn5',
        title: 'Lección 5: Ataques a la Descubierta - Escenario 5',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn6',
        title: 'Lección 6: Ataques a la Descubierta - Escenario 6',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn7',
        title: 'Lección 7: Ataques a la Descubierta - Escenario 7',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn8',
        title: 'Lección 8: Ataques a la Descubierta - Escenario 8',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn9',
        title: 'Lección 9: Ataques a la Descubierta - Escenario 9',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn10',
        title: 'Lección 10: Ataques a la Descubierta - Escenario 10',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn11',
        title: 'Lección 11: Ataques a la Descubierta - Escenario 11',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn12',
        title: 'Lección 12: Ataques a la Descubierta - Escenario 12',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn13',
        title: 'Lección 13: Ataques a la Descubierta - Escenario 13',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn14',
        title: 'Lección 14: Ataques a la Descubierta - Escenario 14',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn15',
        title: 'Lección 15: Ataques a la Descubierta - Escenario 15',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn16',
        title: 'Lección 16: Ataques a la Descubierta - Escenario 16',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn17',
        title: 'Lección 17: Ataques a la Descubierta - Escenario 17',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn18',
        title: 'Lección 18: Ataques a la Descubierta - Escenario 18',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn19',
        title: 'Lección 19: Ataques a la Descubierta - Escenario 19',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn20',
        title: 'Lección 20: Ataques a la Descubierta - Escenario 20',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn21',
        title: 'Lección 21: Ataques a la Descubierta - Escenario 21',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn22',
        title: 'Lección 22: Ataques a la Descubierta - Escenario 22',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn23',
        title: 'Lección 23: Ataques a la Descubierta - Escenario 23',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn24',
        title: 'Lección 24: Ataques a la Descubierta - Escenario 24',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn25',
        title: 'Lección 25: Ataques a la Descubierta - Escenario 25',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn26',
        title: 'Lección 26: Ataques a la Descubierta - Escenario 26',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn27',
        title: 'Lección 27: Ataques a la Descubierta - Escenario 27',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn28',
        title: 'Lección 28: Ataques a la Descubierta - Escenario 28',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn29',
        title: 'Lección 29: Ataques a la Descubierta - Escenario 29',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    {
        id: 'lvl2-mod15-lsn30',
        title: 'Lección 30: Ataques a la Descubierta - Escenario 30',
        desc: 'Ejercicio práctico enfocado en despejar la línea de fuego de una pieza de largo alcance.'
    },
    // Unidad 16: El Jaque a la Descubierta
    {
        id: 'lvl2-mod16-lsn1',
        title: 'Lección 1: El Jaque a la Descubierta - Escenario 1',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn2',
        title: 'Lección 2: El Jaque a la Descubierta - Escenario 2',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn3',
        title: 'Lección 3: El Jaque a la Descubierta - Escenario 3',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn4',
        title: 'Lección 4: El Jaque a la Descubierta - Escenario 4',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn5',
        title: 'Lección 5: El Jaque a la Descubierta - Escenario 5',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn6',
        title: 'Lección 6: El Jaque a la Descubierta - Escenario 6',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn7',
        title: 'Lección 7: El Jaque a la Descubierta - Escenario 7',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn8',
        title: 'Lección 8: El Jaque a la Descubierta - Escenario 8',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn9',
        title: 'Lección 9: El Jaque a la Descubierta - Escenario 9',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn10',
        title: 'Lección 10: El Jaque a la Descubierta - Escenario 10',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn11',
        title: 'Lección 11: El Jaque a la Descubierta - Escenario 11',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn12',
        title: 'Lección 12: El Jaque a la Descubierta - Escenario 12',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn13',
        title: 'Lección 13: El Jaque a la Descubierta - Escenario 13',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn14',
        title: 'Lección 14: El Jaque a la Descubierta - Escenario 14',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn15',
        title: 'Lección 15: El Jaque a la Descubierta - Escenario 15',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn16',
        title: 'Lección 16: El Jaque a la Descubierta - Escenario 16',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn17',
        title: 'Lección 17: El Jaque a la Descubierta - Escenario 17',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn18',
        title: 'Lección 18: El Jaque a la Descubierta - Escenario 18',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn19',
        title: 'Lección 19: El Jaque a la Descubierta - Escenario 19',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn20',
        title: 'Lección 20: El Jaque a la Descubierta - Escenario 20',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn21',
        title: 'Lección 21: El Jaque a la Descubierta - Escenario 21',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn22',
        title: 'Lección 22: El Jaque a la Descubierta - Escenario 22',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn23',
        title: 'Lección 23: El Jaque a la Descubierta - Escenario 23',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn24',
        title: 'Lección 24: El Jaque a la Descubierta - Escenario 24',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn25',
        title: 'Lección 25: El Jaque a la Descubierta - Escenario 25',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn26',
        title: 'Lección 26: El Jaque a la Descubierta - Escenario 26',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn27',
        title: 'Lección 27: El Jaque a la Descubierta - Escenario 27',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn28',
        title: 'Lección 28: El Jaque a la Descubierta - Escenario 28',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn29',
        title: 'Lección 29: El Jaque a la Descubierta - Escenario 29',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    {
        id: 'lvl2-mod16-lsn30',
        title: 'Lección 30: El Jaque a la Descubierta - Escenario 30',
        desc: 'Ejercicio práctico enfocado en combinar un movimiento con un jaque inevitable.'
    },
    // Unidad 17: Eliminación de la Defensa
    {
        id: 'lvl2-mod17-lsn1',
        title: 'Lección 1: Eliminación de la Defensa - Escenario 1',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn2',
        title: 'Lección 2: Eliminación de la Defensa - Escenario 2',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn3',
        title: 'Lección 3: Eliminación de la Defensa - Escenario 3',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn4',
        title: 'Lección 4: Eliminación de la Defensa - Escenario 4',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn5',
        title: 'Lección 5: Eliminación de la Defensa - Escenario 5',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn6',
        title: 'Lección 6: Eliminación de la Defensa - Escenario 6',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn7',
        title: 'Lección 7: Eliminación de la Defensa - Escenario 7',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn8',
        title: 'Lección 8: Eliminación de la Defensa - Escenario 8',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn9',
        title: 'Lección 9: Eliminación de la Defensa - Escenario 9',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn10',
        title: 'Lección 10: Eliminación de la Defensa - Escenario 10',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn11',
        title: 'Lección 11: Eliminación de la Defensa - Escenario 11',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn12',
        title: 'Lección 12: Eliminación de la Defensa - Escenario 12',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn13',
        title: 'Lección 13: Eliminación de la Defensa - Escenario 13',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn14',
        title: 'Lección 14: Eliminación de la Defensa - Escenario 14',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn15',
        title: 'Lección 15: Eliminación de la Defensa - Escenario 15',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn16',
        title: 'Lección 16: Eliminación de la Defensa - Escenario 16',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn17',
        title: 'Lección 17: Eliminación de la Defensa - Escenario 17',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn18',
        title: 'Lección 18: Eliminación de la Defensa - Escenario 18',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn19',
        title: 'Lección 19: Eliminación de la Defensa - Escenario 19',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn20',
        title: 'Lección 20: Eliminación de la Defensa - Escenario 20',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn21',
        title: 'Lección 21: Eliminación de la Defensa - Escenario 21',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn22',
        title: 'Lección 22: Eliminación de la Defensa - Escenario 22',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn23',
        title: 'Lección 23: Eliminación de la Defensa - Escenario 23',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn24',
        title: 'Lección 24: Eliminación de la Defensa - Escenario 24',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn25',
        title: 'Lección 25: Eliminación de la Defensa - Escenario 25',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn26',
        title: 'Lección 26: Eliminación de la Defensa - Escenario 26',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn27',
        title: 'Lección 27: Eliminación de la Defensa - Escenario 27',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn28',
        title: 'Lección 28: Eliminación de la Defensa - Escenario 28',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn29',
        title: 'Lección 29: Eliminación de la Defensa - Escenario 29',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    {
        id: 'lvl2-mod17-lsn30',
        title: 'Lección 30: Eliminación de la Defensa - Escenario 30',
        desc: 'Ejercicio práctico enfocado en destruir a la pieza que protege el objetivo vital.'
    },
    // Unidad 18: El Mate del Pasillo
    {
        id: 'lvl2-mod18-lsn1',
        title: 'Lección 1: El Mate del Pasillo - Escenario 1',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn2',
        title: 'Lección 2: El Mate del Pasillo - Escenario 2',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn3',
        title: 'Lección 3: El Mate del Pasillo - Escenario 3',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn4',
        title: 'Lección 4: El Mate del Pasillo - Escenario 4',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn5',
        title: 'Lección 5: El Mate del Pasillo - Escenario 5',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn6',
        title: 'Lección 6: El Mate del Pasillo - Escenario 6',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn7',
        title: 'Lección 7: El Mate del Pasillo - Escenario 7',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn8',
        title: 'Lección 8: El Mate del Pasillo - Escenario 8',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn9',
        title: 'Lección 9: El Mate del Pasillo - Escenario 9',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn10',
        title: 'Lección 10: El Mate del Pasillo - Escenario 10',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn11',
        title: 'Lección 11: El Mate del Pasillo - Escenario 11',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn12',
        title: 'Lección 12: El Mate del Pasillo - Escenario 12',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn13',
        title: 'Lección 13: El Mate del Pasillo - Escenario 13',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn14',
        title: 'Lección 14: El Mate del Pasillo - Escenario 14',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn15',
        title: 'Lección 15: El Mate del Pasillo - Escenario 15',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn16',
        title: 'Lección 16: El Mate del Pasillo - Escenario 16',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn17',
        title: 'Lección 17: El Mate del Pasillo - Escenario 17',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn18',
        title: 'Lección 18: El Mate del Pasillo - Escenario 18',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn19',
        title: 'Lección 19: El Mate del Pasillo - Escenario 19',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn20',
        title: 'Lección 20: El Mate del Pasillo - Escenario 20',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn21',
        title: 'Lección 21: El Mate del Pasillo - Escenario 21',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn22',
        title: 'Lección 22: El Mate del Pasillo - Escenario 22',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn23',
        title: 'Lección 23: El Mate del Pasillo - Escenario 23',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn24',
        title: 'Lección 24: El Mate del Pasillo - Escenario 24',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn25',
        title: 'Lección 25: El Mate del Pasillo - Escenario 25',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn26',
        title: 'Lección 26: El Mate del Pasillo - Escenario 26',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn27',
        title: 'Lección 27: El Mate del Pasillo - Escenario 27',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn28',
        title: 'Lección 28: El Mate del Pasillo - Escenario 28',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn29',
        title: 'Lección 29: El Mate del Pasillo - Escenario 29',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    {
        id: 'lvl2-mod18-lsn30',
        title: 'Lección 30: El Mate del Pasillo - Escenario 30',
        desc: 'Ejercicio práctico enfocado en tácticas de jaque mate en la octava fila.'
    },
    // Unidad 19: Sobrecarga
    {
        id: 'lvl2-mod19-lsn1',
        title: 'Lección 1: Sobrecarga - Escenario 1',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn2',
        title: 'Lección 2: Sobrecarga - Escenario 2',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn3',
        title: 'Lección 3: Sobrecarga - Escenario 3',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn4',
        title: 'Lección 4: Sobrecarga - Escenario 4',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn5',
        title: 'Lección 5: Sobrecarga - Escenario 5',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn6',
        title: 'Lección 6: Sobrecarga - Escenario 6',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn7',
        title: 'Lección 7: Sobrecarga - Escenario 7',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn8',
        title: 'Lección 8: Sobrecarga - Escenario 8',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn9',
        title: 'Lección 9: Sobrecarga - Escenario 9',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn10',
        title: 'Lección 10: Sobrecarga - Escenario 10',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn11',
        title: 'Lección 11: Sobrecarga - Escenario 11',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn12',
        title: 'Lección 12: Sobrecarga - Escenario 12',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn13',
        title: 'Lección 13: Sobrecarga - Escenario 13',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn14',
        title: 'Lección 14: Sobrecarga - Escenario 14',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn15',
        title: 'Lección 15: Sobrecarga - Escenario 15',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn16',
        title: 'Lección 16: Sobrecarga - Escenario 16',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn17',
        title: 'Lección 17: Sobrecarga - Escenario 17',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn18',
        title: 'Lección 18: Sobrecarga - Escenario 18',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn19',
        title: 'Lección 19: Sobrecarga - Escenario 19',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn20',
        title: 'Lección 20: Sobrecarga - Escenario 20',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn21',
        title: 'Lección 21: Sobrecarga - Escenario 21',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn22',
        title: 'Lección 22: Sobrecarga - Escenario 22',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn23',
        title: 'Lección 23: Sobrecarga - Escenario 23',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn24',
        title: 'Lección 24: Sobrecarga - Escenario 24',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn25',
        title: 'Lección 25: Sobrecarga - Escenario 25',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn26',
        title: 'Lección 26: Sobrecarga - Escenario 26',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn27',
        title: 'Lección 27: Sobrecarga - Escenario 27',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn28',
        title: 'Lección 28: Sobrecarga - Escenario 28',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn29',
        title: 'Lección 29: Sobrecarga - Escenario 29',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    {
        id: 'lvl2-mod19-lsn30',
        title: 'Lección 30: Sobrecarga - Escenario 30',
        desc: 'Ejercicio práctico enfocado en atacar una pieza que tiene demasiadas responsabilidades.'
    },
    // Unidad 20: Táctica Final Combinada
    {
        id: 'lvl2-mod20-lsn1',
        title: 'Lección 1: Táctica Final Combinada - Escenario 1',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn2',
        title: 'Lección 2: Táctica Final Combinada - Escenario 2',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn3',
        title: 'Lección 3: Táctica Final Combinada - Escenario 3',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn4',
        title: 'Lección 4: Táctica Final Combinada - Escenario 4',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn5',
        title: 'Lección 5: Táctica Final Combinada - Escenario 5',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn6',
        title: 'Lección 6: Táctica Final Combinada - Escenario 6',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn7',
        title: 'Lección 7: Táctica Final Combinada - Escenario 7',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn8',
        title: 'Lección 8: Táctica Final Combinada - Escenario 8',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn9',
        title: 'Lección 9: Táctica Final Combinada - Escenario 9',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn10',
        title: 'Lección 10: Táctica Final Combinada - Escenario 10',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn11',
        title: 'Lección 11: Táctica Final Combinada - Escenario 11',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn12',
        title: 'Lección 12: Táctica Final Combinada - Escenario 12',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn13',
        title: 'Lección 13: Táctica Final Combinada - Escenario 13',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn14',
        title: 'Lección 14: Táctica Final Combinada - Escenario 14',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn15',
        title: 'Lección 15: Táctica Final Combinada - Escenario 15',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn16',
        title: 'Lección 16: Táctica Final Combinada - Escenario 16',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn17',
        title: 'Lección 17: Táctica Final Combinada - Escenario 17',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn18',
        title: 'Lección 18: Táctica Final Combinada - Escenario 18',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn19',
        title: 'Lección 19: Táctica Final Combinada - Escenario 19',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn20',
        title: 'Lección 20: Táctica Final Combinada - Escenario 20',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn21',
        title: 'Lección 21: Táctica Final Combinada - Escenario 21',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn22',
        title: 'Lección 22: Táctica Final Combinada - Escenario 22',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn23',
        title: 'Lección 23: Táctica Final Combinada - Escenario 23',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn24',
        title: 'Lección 24: Táctica Final Combinada - Escenario 24',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn25',
        title: 'Lección 25: Táctica Final Combinada - Escenario 25',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn26',
        title: 'Lección 26: Táctica Final Combinada - Escenario 26',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn27',
        title: 'Lección 27: Táctica Final Combinada - Escenario 27',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn28',
        title: 'Lección 28: Táctica Final Combinada - Escenario 28',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn29',
        title: 'Lección 29: Táctica Final Combinada - Escenario 29',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    {
        id: 'lvl2-mod20-lsn30',
        title: 'Lección 30: Táctica Final Combinada - Escenario 30',
        desc: 'Ejercicio práctico enfocado en examen final del nivel a2 mezclando todos los conceptos.'
    },
    // ==========================================
    // BLOQUE III: ESTRATEGIA DE NIVEL B1
    // ==========================================
    // Unidad 21: Control del Centro Absoluto
    {
        id: 'lvl3-mod21-lsn1',
        title: 'Lección 1: Control del Centro Absoluto - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn2',
        title: 'Lección 2: Control del Centro Absoluto - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn3',
        title: 'Lección 3: Control del Centro Absoluto - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn4',
        title: 'Lección 4: Control del Centro Absoluto - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn5',
        title: 'Lección 5: Control del Centro Absoluto - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn6',
        title: 'Lección 6: Control del Centro Absoluto - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn7',
        title: 'Lección 7: Control del Centro Absoluto - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn8',
        title: 'Lección 8: Control del Centro Absoluto - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn9',
        title: 'Lección 9: Control del Centro Absoluto - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn10',
        title: 'Lección 10: Control del Centro Absoluto - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn11',
        title: 'Lección 11: Control del Centro Absoluto - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn12',
        title: 'Lección 12: Control del Centro Absoluto - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn13',
        title: 'Lección 13: Control del Centro Absoluto - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn14',
        title: 'Lección 14: Control del Centro Absoluto - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn15',
        title: 'Lección 15: Control del Centro Absoluto - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn16',
        title: 'Lección 16: Control del Centro Absoluto - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn17',
        title: 'Lección 17: Control del Centro Absoluto - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn18',
        title: 'Lección 18: Control del Centro Absoluto - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn19',
        title: 'Lección 19: Control del Centro Absoluto - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn20',
        title: 'Lección 20: Control del Centro Absoluto - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn21',
        title: 'Lección 21: Control del Centro Absoluto - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn22',
        title: 'Lección 22: Control del Centro Absoluto - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn23',
        title: 'Lección 23: Control del Centro Absoluto - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn24',
        title: 'Lección 24: Control del Centro Absoluto - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn25',
        title: 'Lección 25: Control del Centro Absoluto - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn26',
        title: 'Lección 26: Control del Centro Absoluto - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn27',
        title: 'Lección 27: Control del Centro Absoluto - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn28',
        title: 'Lección 28: Control del Centro Absoluto - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn29',
        title: 'Lección 29: Control del Centro Absoluto - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    {
        id: 'lvl3-mod21-lsn30',
        title: 'Lección 30: Control del Centro Absoluto - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.'
    },
    // Unidad 22: Principios de Apertura y Desarrollo
    {
        id: 'lvl3-mod22-lsn1',
        title: 'Lección 1: Principios de Apertura y Desarrollo - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn2',
        title: 'Lección 2: Principios de Apertura y Desarrollo - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn3',
        title: 'Lección 3: Principios de Apertura y Desarrollo - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn4',
        title: 'Lección 4: Principios de Apertura y Desarrollo - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn5',
        title: 'Lección 5: Principios de Apertura y Desarrollo - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn6',
        title: 'Lección 6: Principios de Apertura y Desarrollo - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn7',
        title: 'Lección 7: Principios de Apertura y Desarrollo - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn8',
        title: 'Lección 8: Principios de Apertura y Desarrollo - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn9',
        title: 'Lección 9: Principios de Apertura y Desarrollo - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn10',
        title: 'Lección 10: Principios de Apertura y Desarrollo - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn11',
        title: 'Lección 11: Principios de Apertura y Desarrollo - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn12',
        title: 'Lección 12: Principios de Apertura y Desarrollo - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn13',
        title: 'Lección 13: Principios de Apertura y Desarrollo - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn14',
        title: 'Lección 14: Principios de Apertura y Desarrollo - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn15',
        title: 'Lección 15: Principios de Apertura y Desarrollo - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn16',
        title: 'Lección 16: Principios de Apertura y Desarrollo - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn17',
        title: 'Lección 17: Principios de Apertura y Desarrollo - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn18',
        title: 'Lección 18: Principios de Apertura y Desarrollo - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn19',
        title: 'Lección 19: Principios de Apertura y Desarrollo - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn20',
        title: 'Lección 20: Principios de Apertura y Desarrollo - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn21',
        title: 'Lección 21: Principios de Apertura y Desarrollo - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn22',
        title: 'Lección 22: Principios de Apertura y Desarrollo - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn23',
        title: 'Lección 23: Principios de Apertura y Desarrollo - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn24',
        title: 'Lección 24: Principios de Apertura y Desarrollo - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn25',
        title: 'Lección 25: Principios de Apertura y Desarrollo - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn26',
        title: 'Lección 26: Principios de Apertura y Desarrollo - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn27',
        title: 'Lección 27: Principios de Apertura y Desarrollo - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn28',
        title: 'Lección 28: Principios de Apertura y Desarrollo - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn29',
        title: 'Lección 29: Principios de Apertura y Desarrollo - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    {
        id: 'lvl3-mod22-lsn30',
        title: 'Lección 30: Principios de Apertura y Desarrollo - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en tomar la decisión correcta para movilizar piezas menores antes que la dama.'
    },
    // Unidad 23: Estructuras de Peones
    {
        id: 'lvl3-mod23-lsn1',
        title: 'Lección 1: Estructuras de Peones - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn2',
        title: 'Lección 2: Estructuras de Peones - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn3',
        title: 'Lección 3: Estructuras de Peones - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn4',
        title: 'Lección 4: Estructuras de Peones - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn5',
        title: 'Lección 5: Estructuras de Peones - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn6',
        title: 'Lección 6: Estructuras de Peones - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn7',
        title: 'Lección 7: Estructuras de Peones - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn8',
        title: 'Lección 8: Estructuras de Peones - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn9',
        title: 'Lección 9: Estructuras de Peones - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn10',
        title: 'Lección 10: Estructuras de Peones - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn11',
        title: 'Lección 11: Estructuras de Peones - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn12',
        title: 'Lección 12: Estructuras de Peones - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn13',
        title: 'Lección 13: Estructuras de Peones - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn14',
        title: 'Lección 14: Estructuras de Peones - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn15',
        title: 'Lección 15: Estructuras de Peones - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn16',
        title: 'Lección 16: Estructuras de Peones - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn17',
        title: 'Lección 17: Estructuras de Peones - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn18',
        title: 'Lección 18: Estructuras de Peones - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn19',
        title: 'Lección 19: Estructuras de Peones - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn20',
        title: 'Lección 20: Estructuras de Peones - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn21',
        title: 'Lección 21: Estructuras de Peones - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn22',
        title: 'Lección 22: Estructuras de Peones - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn23',
        title: 'Lección 23: Estructuras de Peones - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn24',
        title: 'Lección 24: Estructuras de Peones - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn25',
        title: 'Lección 25: Estructuras de Peones - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn26',
        title: 'Lección 26: Estructuras de Peones - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn27',
        title: 'Lección 27: Estructuras de Peones - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn28',
        title: 'Lección 28: Estructuras de Peones - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn29',
        title: 'Lección 29: Estructuras de Peones - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    {
        id: 'lvl3-mod23-lsn30',
        title: 'Lección 30: Estructuras de Peones - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en explotar debilidades enemigas como peones doblados, aislados o retrasados.'
    },
    // Unidad 24: Columnas y Diagonales Abiertas
    {
        id: 'lvl3-mod24-lsn1',
        title: 'Lección 1: Columnas y Diagonales Abiertas - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn2',
        title: 'Lección 2: Columnas y Diagonales Abiertas - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn3',
        title: 'Lección 3: Columnas y Diagonales Abiertas - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn4',
        title: 'Lección 4: Columnas y Diagonales Abiertas - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn5',
        title: 'Lección 5: Columnas y Diagonales Abiertas - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn6',
        title: 'Lección 6: Columnas y Diagonales Abiertas - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn7',
        title: 'Lección 7: Columnas y Diagonales Abiertas - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn8',
        title: 'Lección 8: Columnas y Diagonales Abiertas - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn9',
        title: 'Lección 9: Columnas y Diagonales Abiertas - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn10',
        title: 'Lección 10: Columnas y Diagonales Abiertas - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn11',
        title: 'Lección 11: Columnas y Diagonales Abiertas - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn12',
        title: 'Lección 12: Columnas y Diagonales Abiertas - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn13',
        title: 'Lección 13: Columnas y Diagonales Abiertas - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn14',
        title: 'Lección 14: Columnas y Diagonales Abiertas - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn15',
        title: 'Lección 15: Columnas y Diagonales Abiertas - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn16',
        title: 'Lección 16: Columnas y Diagonales Abiertas - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn17',
        title: 'Lección 17: Columnas y Diagonales Abiertas - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn18',
        title: 'Lección 18: Columnas y Diagonales Abiertas - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn19',
        title: 'Lección 19: Columnas y Diagonales Abiertas - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn20',
        title: 'Lección 20: Columnas y Diagonales Abiertas - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn21',
        title: 'Lección 21: Columnas y Diagonales Abiertas - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn22',
        title: 'Lección 22: Columnas y Diagonales Abiertas - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn23',
        title: 'Lección 23: Columnas y Diagonales Abiertas - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn24',
        title: 'Lección 24: Columnas y Diagonales Abiertas - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn25',
        title: 'Lección 25: Columnas y Diagonales Abiertas - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn26',
        title: 'Lección 26: Columnas y Diagonales Abiertas - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn27',
        title: 'Lección 27: Columnas y Diagonales Abiertas - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn28',
        title: 'Lección 28: Columnas y Diagonales Abiertas - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn29',
        title: 'Lección 29: Columnas y Diagonales Abiertas - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    {
        id: 'lvl3-mod24-lsn30',
        title: 'Lección 30: Columnas y Diagonales Abiertas - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.'
    },
    // Unidad 25: Puestos Avanzados de Caballo (Outposts)
    {
        id: 'lvl3-mod25-lsn1',
        title: 'Lección 1: Puestos Avanzados de Caballo (Outposts) - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn2',
        title: 'Lección 2: Puestos Avanzados de Caballo (Outposts) - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn3',
        title: 'Lección 3: Puestos Avanzados de Caballo (Outposts) - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn4',
        title: 'Lección 4: Puestos Avanzados de Caballo (Outposts) - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn5',
        title: 'Lección 5: Puestos Avanzados de Caballo (Outposts) - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn6',
        title: 'Lección 6: Puestos Avanzados de Caballo (Outposts) - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn7',
        title: 'Lección 7: Puestos Avanzados de Caballo (Outposts) - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn8',
        title: 'Lección 8: Puestos Avanzados de Caballo (Outposts) - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn9',
        title: 'Lección 9: Puestos Avanzados de Caballo (Outposts) - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn10',
        title: 'Lección 10: Puestos Avanzados de Caballo (Outposts) - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn11',
        title: 'Lección 11: Puestos Avanzados de Caballo (Outposts) - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn12',
        title: 'Lección 12: Puestos Avanzados de Caballo (Outposts) - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn13',
        title: 'Lección 13: Puestos Avanzados de Caballo (Outposts) - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn14',
        title: 'Lección 14: Puestos Avanzados de Caballo (Outposts) - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn15',
        title: 'Lección 15: Puestos Avanzados de Caballo (Outposts) - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn16',
        title: 'Lección 16: Puestos Avanzados de Caballo (Outposts) - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn17',
        title: 'Lección 17: Puestos Avanzados de Caballo (Outposts) - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn18',
        title: 'Lección 18: Puestos Avanzados de Caballo (Outposts) - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn19',
        title: 'Lección 19: Puestos Avanzados de Caballo (Outposts) - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn20',
        title: 'Lección 20: Puestos Avanzados de Caballo (Outposts) - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn21',
        title: 'Lección 21: Puestos Avanzados de Caballo (Outposts) - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn22',
        title: 'Lección 22: Puestos Avanzados de Caballo (Outposts) - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn23',
        title: 'Lección 23: Puestos Avanzados de Caballo (Outposts) - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn24',
        title: 'Lección 24: Puestos Avanzados de Caballo (Outposts) - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn25',
        title: 'Lección 25: Puestos Avanzados de Caballo (Outposts) - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn26',
        title: 'Lección 26: Puestos Avanzados de Caballo (Outposts) - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn27',
        title: 'Lección 27: Puestos Avanzados de Caballo (Outposts) - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn28',
        title: 'Lección 28: Puestos Avanzados de Caballo (Outposts) - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn29',
        title: 'Lección 29: Puestos Avanzados de Caballo (Outposts) - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    {
        id: 'lvl3-mod25-lsn30',
        title: 'Lección 30: Puestos Avanzados de Caballo (Outposts) - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en ubicar el caballo en el territorio rival apoyado por un peón propio.'
    },
    // Unidad 26: Profilaxis y Seguridad del Rey
    {
        id: 'lvl3-mod26-lsn1',
        title: 'Lección 1: Profilaxis y Seguridad del Rey - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn2',
        title: 'Lección 2: Profilaxis y Seguridad del Rey - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn3',
        title: 'Lección 3: Profilaxis y Seguridad del Rey - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn4',
        title: 'Lección 4: Profilaxis y Seguridad del Rey - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn5',
        title: 'Lección 5: Profilaxis y Seguridad del Rey - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn6',
        title: 'Lección 6: Profilaxis y Seguridad del Rey - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn7',
        title: 'Lección 7: Profilaxis y Seguridad del Rey - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn8',
        title: 'Lección 8: Profilaxis y Seguridad del Rey - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn9',
        title: 'Lección 9: Profilaxis y Seguridad del Rey - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn10',
        title: 'Lección 10: Profilaxis y Seguridad del Rey - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn11',
        title: 'Lección 11: Profilaxis y Seguridad del Rey - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn12',
        title: 'Lección 12: Profilaxis y Seguridad del Rey - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn13',
        title: 'Lección 13: Profilaxis y Seguridad del Rey - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn14',
        title: 'Lección 14: Profilaxis y Seguridad del Rey - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn15',
        title: 'Lección 15: Profilaxis y Seguridad del Rey - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn16',
        title: 'Lección 16: Profilaxis y Seguridad del Rey - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn17',
        title: 'Lección 17: Profilaxis y Seguridad del Rey - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn18',
        title: 'Lección 18: Profilaxis y Seguridad del Rey - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn19',
        title: 'Lección 19: Profilaxis y Seguridad del Rey - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn20',
        title: 'Lección 20: Profilaxis y Seguridad del Rey - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn21',
        title: 'Lección 21: Profilaxis y Seguridad del Rey - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn22',
        title: 'Lección 22: Profilaxis y Seguridad del Rey - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn23',
        title: 'Lección 23: Profilaxis y Seguridad del Rey - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn24',
        title: 'Lección 24: Profilaxis y Seguridad del Rey - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn25',
        title: 'Lección 25: Profilaxis y Seguridad del Rey - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn26',
        title: 'Lección 26: Profilaxis y Seguridad del Rey - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn27',
        title: 'Lección 27: Profilaxis y Seguridad del Rey - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn28',
        title: 'Lección 28: Profilaxis y Seguridad del Rey - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn29',
        title: 'Lección 29: Profilaxis y Seguridad del Rey - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    {
        id: 'lvl3-mod26-lsn30',
        title: 'Lección 30: Profilaxis y Seguridad del Rey - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.'
    },
    // Unidad 27: El Principio de las Dos Debilidades
    {
        id: 'lvl3-mod27-lsn1',
        title: 'Lección 1: El Principio de las Dos Debilidades - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn2',
        title: 'Lección 2: El Principio de las Dos Debilidades - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn3',
        title: 'Lección 3: El Principio de las Dos Debilidades - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn4',
        title: 'Lección 4: El Principio de las Dos Debilidades - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn5',
        title: 'Lección 5: El Principio de las Dos Debilidades - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn6',
        title: 'Lección 6: El Principio de las Dos Debilidades - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn7',
        title: 'Lección 7: El Principio de las Dos Debilidades - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn8',
        title: 'Lección 8: El Principio de las Dos Debilidades - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn9',
        title: 'Lección 9: El Principio de las Dos Debilidades - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn10',
        title: 'Lección 10: El Principio de las Dos Debilidades - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn11',
        title: 'Lección 11: El Principio de las Dos Debilidades - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn12',
        title: 'Lección 12: El Principio de las Dos Debilidades - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn13',
        title: 'Lección 13: El Principio de las Dos Debilidades - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn14',
        title: 'Lección 14: El Principio de las Dos Debilidades - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn15',
        title: 'Lección 15: El Principio de las Dos Debilidades - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn16',
        title: 'Lección 16: El Principio de las Dos Debilidades - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn17',
        title: 'Lección 17: El Principio de las Dos Debilidades - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn18',
        title: 'Lección 18: El Principio de las Dos Debilidades - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn19',
        title: 'Lección 19: El Principio de las Dos Debilidades - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn20',
        title: 'Lección 20: El Principio de las Dos Debilidades - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn21',
        title: 'Lección 21: El Principio de las Dos Debilidades - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn22',
        title: 'Lección 22: El Principio de las Dos Debilidades - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn23',
        title: 'Lección 23: El Principio de las Dos Debilidades - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn24',
        title: 'Lección 24: El Principio de las Dos Debilidades - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn25',
        title: 'Lección 25: El Principio de las Dos Debilidades - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn26',
        title: 'Lección 26: El Principio de las Dos Debilidades - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn27',
        title: 'Lección 27: El Principio de las Dos Debilidades - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn28',
        title: 'Lección 28: El Principio de las Dos Debilidades - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn29',
        title: 'Lección 29: El Principio de las Dos Debilidades - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    {
        id: 'lvl3-mod27-lsn30',
        title: 'Lección 30: El Principio de las Dos Debilidades - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en aprender a estirar la defensa enemiga atacando en ambos flancos.'
    },
    // Unidad 28: Finales de Peones: La Oposición
    {
        id: 'lvl3-mod28-lsn1',
        title: 'Lección 1: Finales de Peones: La Oposición - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn2',
        title: 'Lección 2: Finales de Peones: La Oposición - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn3',
        title: 'Lección 3: Finales de Peones: La Oposición - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn4',
        title: 'Lección 4: Finales de Peones: La Oposición - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn5',
        title: 'Lección 5: Finales de Peones: La Oposición - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn6',
        title: 'Lección 6: Finales de Peones: La Oposición - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn7',
        title: 'Lección 7: Finales de Peones: La Oposición - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn8',
        title: 'Lección 8: Finales de Peones: La Oposición - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn9',
        title: 'Lección 9: Finales de Peones: La Oposición - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn10',
        title: 'Lección 10: Finales de Peones: La Oposición - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn11',
        title: 'Lección 11: Finales de Peones: La Oposición - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn12',
        title: 'Lección 12: Finales de Peones: La Oposición - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn13',
        title: 'Lección 13: Finales de Peones: La Oposición - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn14',
        title: 'Lección 14: Finales de Peones: La Oposición - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn15',
        title: 'Lección 15: Finales de Peones: La Oposición - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn16',
        title: 'Lección 16: Finales de Peones: La Oposición - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn17',
        title: 'Lección 17: Finales de Peones: La Oposición - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn18',
        title: 'Lección 18: Finales de Peones: La Oposición - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn19',
        title: 'Lección 19: Finales de Peones: La Oposición - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn20',
        title: 'Lección 20: Finales de Peones: La Oposición - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn21',
        title: 'Lección 21: Finales de Peones: La Oposición - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn22',
        title: 'Lección 22: Finales de Peones: La Oposición - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn23',
        title: 'Lección 23: Finales de Peones: La Oposición - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn24',
        title: 'Lección 24: Finales de Peones: La Oposición - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn25',
        title: 'Lección 25: Finales de Peones: La Oposición - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn26',
        title: 'Lección 26: Finales de Peones: La Oposición - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn27',
        title: 'Lección 27: Finales de Peones: La Oposición - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn28',
        title: 'Lección 28: Finales de Peones: La Oposición - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn29',
        title: 'Lección 29: Finales de Peones: La Oposición - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    {
        id: 'lvl3-mod28-lsn30',
        title: 'Lección 30: Finales de Peones: La Oposición - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en movimientos del rey para bloquear al rey enemigo y coronar.'
    },
    // Unidad 29: Finales de Torres: Lucena y Philidor
    {
        id: 'lvl3-mod29-lsn1',
        title: 'Lección 1: Finales de Torres: Lucena y Philidor - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn2',
        title: 'Lección 2: Finales de Torres: Lucena y Philidor - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn3',
        title: 'Lección 3: Finales de Torres: Lucena y Philidor - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn4',
        title: 'Lección 4: Finales de Torres: Lucena y Philidor - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn5',
        title: 'Lección 5: Finales de Torres: Lucena y Philidor - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn6',
        title: 'Lección 6: Finales de Torres: Lucena y Philidor - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn7',
        title: 'Lección 7: Finales de Torres: Lucena y Philidor - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn8',
        title: 'Lección 8: Finales de Torres: Lucena y Philidor - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn9',
        title: 'Lección 9: Finales de Torres: Lucena y Philidor - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn10',
        title: 'Lección 10: Finales de Torres: Lucena y Philidor - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn11',
        title: 'Lección 11: Finales de Torres: Lucena y Philidor - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn12',
        title: 'Lección 12: Finales de Torres: Lucena y Philidor - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn13',
        title: 'Lección 13: Finales de Torres: Lucena y Philidor - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn14',
        title: 'Lección 14: Finales de Torres: Lucena y Philidor - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn15',
        title: 'Lección 15: Finales de Torres: Lucena y Philidor - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn16',
        title: 'Lección 16: Finales de Torres: Lucena y Philidor - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn17',
        title: 'Lección 17: Finales de Torres: Lucena y Philidor - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn18',
        title: 'Lección 18: Finales de Torres: Lucena y Philidor - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn19',
        title: 'Lección 19: Finales de Torres: Lucena y Philidor - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn20',
        title: 'Lección 20: Finales de Torres: Lucena y Philidor - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn21',
        title: 'Lección 21: Finales de Torres: Lucena y Philidor - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn22',
        title: 'Lección 22: Finales de Torres: Lucena y Philidor - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn23',
        title: 'Lección 23: Finales de Torres: Lucena y Philidor - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn24',
        title: 'Lección 24: Finales de Torres: Lucena y Philidor - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn25',
        title: 'Lección 25: Finales de Torres: Lucena y Philidor - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn26',
        title: 'Lección 26: Finales de Torres: Lucena y Philidor - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn27',
        title: 'Lección 27: Finales de Torres: Lucena y Philidor - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn28',
        title: 'Lección 28: Finales de Torres: Lucena y Philidor - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn29',
        title: 'Lección 29: Finales de Torres: Lucena y Philidor - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    {
        id: 'lvl3-mod29-lsn30',
        title: 'Lección 30: Finales de Torres: Lucena y Philidor - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en las dos posiciones más vitales para ganar o entablar un final de torre y peón.'
    },
    // Unidad 30: Examen Estratégico Integral B1
    {
        id: 'lvl3-mod30-lsn1',
        title: 'Lección 1: Examen Estratégico Integral B1 - Escenario 1',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn2',
        title: 'Lección 2: Examen Estratégico Integral B1 - Escenario 2',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn3',
        title: 'Lección 3: Examen Estratégico Integral B1 - Escenario 3',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn4',
        title: 'Lección 4: Examen Estratégico Integral B1 - Escenario 4',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn5',
        title: 'Lección 5: Examen Estratégico Integral B1 - Escenario 5',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn6',
        title: 'Lección 6: Examen Estratégico Integral B1 - Escenario 6',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn7',
        title: 'Lección 7: Examen Estratégico Integral B1 - Escenario 7',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn8',
        title: 'Lección 8: Examen Estratégico Integral B1 - Escenario 8',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn9',
        title: 'Lección 9: Examen Estratégico Integral B1 - Escenario 9',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn10',
        title: 'Lección 10: Examen Estratégico Integral B1 - Escenario 10',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn11',
        title: 'Lección 11: Examen Estratégico Integral B1 - Escenario 11',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn12',
        title: 'Lección 12: Examen Estratégico Integral B1 - Escenario 12',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn13',
        title: 'Lección 13: Examen Estratégico Integral B1 - Escenario 13',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn14',
        title: 'Lección 14: Examen Estratégico Integral B1 - Escenario 14',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn15',
        title: 'Lección 15: Examen Estratégico Integral B1 - Escenario 15',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn16',
        title: 'Lección 16: Examen Estratégico Integral B1 - Escenario 16',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn17',
        title: 'Lección 17: Examen Estratégico Integral B1 - Escenario 17',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn18',
        title: 'Lección 18: Examen Estratégico Integral B1 - Escenario 18',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn19',
        title: 'Lección 19: Examen Estratégico Integral B1 - Escenario 19',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn20',
        title: 'Lección 20: Examen Estratégico Integral B1 - Escenario 20',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn21',
        title: 'Lección 21: Examen Estratégico Integral B1 - Escenario 21',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn22',
        title: 'Lección 22: Examen Estratégico Integral B1 - Escenario 22',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn23',
        title: 'Lección 23: Examen Estratégico Integral B1 - Escenario 23',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn24',
        title: 'Lección 24: Examen Estratégico Integral B1 - Escenario 24',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn25',
        title: 'Lección 25: Examen Estratégico Integral B1 - Escenario 25',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn26',
        title: 'Lección 26: Examen Estratégico Integral B1 - Escenario 26',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn27',
        title: 'Lección 27: Examen Estratégico Integral B1 - Escenario 27',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn28',
        title: 'Lección 28: Examen Estratégico Integral B1 - Escenario 28',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn29',
        title: 'Lección 29: Examen Estratégico Integral B1 - Escenario 29',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    {
        id: 'lvl3-mod30-lsn30',
        title: 'Lección 30: Examen Estratégico Integral B1 - Escenario 30',
        desc: 'Ejercicio estratégico enfocado en escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.'
    },
    // ==========================================
    // BLOQUE IV: APERTURAS CLÁSICAS Y MODERNAS (NIVEL B2)
    // ==========================================
    // Unidad 31: Apertura Italiana (Giuoco Piano)
    {
        id: 'lvl4-mod31-lsn1',
        title: 'Lección 1: Apertura Italiana (Giuoco Piano) - Variante 1',
        desc: 'Estudio profundo de la variante 1 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn2',
        title: 'Lección 2: Apertura Italiana (Giuoco Piano) - Variante 2',
        desc: 'Estudio profundo de la variante 2 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn3',
        title: 'Lección 3: Apertura Italiana (Giuoco Piano) - Variante 3',
        desc: 'Estudio profundo de la variante 3 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn4',
        title: 'Lección 4: Apertura Italiana (Giuoco Piano) - Variante 4',
        desc: 'Estudio profundo de la variante 4 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn5',
        title: 'Lección 5: Apertura Italiana (Giuoco Piano) - Variante 5',
        desc: 'Estudio profundo de la variante 5 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn6',
        title: 'Lección 6: Apertura Italiana (Giuoco Piano) - Variante 6',
        desc: 'Estudio profundo de la variante 6 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn7',
        title: 'Lección 7: Apertura Italiana (Giuoco Piano) - Variante 7',
        desc: 'Estudio profundo de la variante 7 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn8',
        title: 'Lección 8: Apertura Italiana (Giuoco Piano) - Variante 8',
        desc: 'Estudio profundo de la variante 8 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn9',
        title: 'Lección 9: Apertura Italiana (Giuoco Piano) - Variante 9',
        desc: 'Estudio profundo de la variante 9 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn10',
        title: 'Lección 10: Apertura Italiana (Giuoco Piano) - Variante 10',
        desc: 'Estudio profundo de la variante 10 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn11',
        title: 'Lección 11: Apertura Italiana (Giuoco Piano) - Variante 11',
        desc: 'Estudio profundo de la variante 11 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn12',
        title: 'Lección 12: Apertura Italiana (Giuoco Piano) - Variante 12',
        desc: 'Estudio profundo de la variante 12 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn13',
        title: 'Lección 13: Apertura Italiana (Giuoco Piano) - Variante 13',
        desc: 'Estudio profundo de la variante 13 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn14',
        title: 'Lección 14: Apertura Italiana (Giuoco Piano) - Variante 14',
        desc: 'Estudio profundo de la variante 14 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn15',
        title: 'Lección 15: Apertura Italiana (Giuoco Piano) - Variante 15',
        desc: 'Estudio profundo de la variante 15 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn16',
        title: 'Lección 16: Apertura Italiana (Giuoco Piano) - Variante 16',
        desc: 'Estudio profundo de la variante 16 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn17',
        title: 'Lección 17: Apertura Italiana (Giuoco Piano) - Variante 17',
        desc: 'Estudio profundo de la variante 17 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn18',
        title: 'Lección 18: Apertura Italiana (Giuoco Piano) - Variante 18',
        desc: 'Estudio profundo de la variante 18 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn19',
        title: 'Lección 19: Apertura Italiana (Giuoco Piano) - Variante 19',
        desc: 'Estudio profundo de la variante 19 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn20',
        title: 'Lección 20: Apertura Italiana (Giuoco Piano) - Variante 20',
        desc: 'Estudio profundo de la variante 20 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn21',
        title: 'Lección 21: Apertura Italiana (Giuoco Piano) - Variante 21',
        desc: 'Estudio profundo de la variante 21 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn22',
        title: 'Lección 22: Apertura Italiana (Giuoco Piano) - Variante 22',
        desc: 'Estudio profundo de la variante 22 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn23',
        title: 'Lección 23: Apertura Italiana (Giuoco Piano) - Variante 23',
        desc: 'Estudio profundo de la variante 23 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn24',
        title: 'Lección 24: Apertura Italiana (Giuoco Piano) - Variante 24',
        desc: 'Estudio profundo de la variante 24 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn25',
        title: 'Lección 25: Apertura Italiana (Giuoco Piano) - Variante 25',
        desc: 'Estudio profundo de la variante 25 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn26',
        title: 'Lección 26: Apertura Italiana (Giuoco Piano) - Variante 26',
        desc: 'Estudio profundo de la variante 26 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn27',
        title: 'Lección 27: Apertura Italiana (Giuoco Piano) - Variante 27',
        desc: 'Estudio profundo de la variante 27 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn28',
        title: 'Lección 28: Apertura Italiana (Giuoco Piano) - Variante 28',
        desc: 'Estudio profundo de la variante 28 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn29',
        title: 'Lección 29: Apertura Italiana (Giuoco Piano) - Variante 29',
        desc: 'Estudio profundo de la variante 29 para desarrollo rápido apuntando al punto f7.'
    },
    {
        id: 'lvl4-mod31-lsn30',
        title: 'Lección 30: Apertura Italiana (Giuoco Piano) - Variante 30',
        desc: 'Estudio profundo de la variante 30 para desarrollo rápido apuntando al punto f7.'
    },
    // Unidad 32: Apertura Española (Ruy López)
    {
        id: 'lvl4-mod32-lsn1',
        title: 'Lección 1: Apertura Española (Ruy López) - Variante 1',
        desc: 'Estudio profundo de la variante 1 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn2',
        title: 'Lección 2: Apertura Española (Ruy López) - Variante 2',
        desc: 'Estudio profundo de la variante 2 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn3',
        title: 'Lección 3: Apertura Española (Ruy López) - Variante 3',
        desc: 'Estudio profundo de la variante 3 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn4',
        title: 'Lección 4: Apertura Española (Ruy López) - Variante 4',
        desc: 'Estudio profundo de la variante 4 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn5',
        title: 'Lección 5: Apertura Española (Ruy López) - Variante 5',
        desc: 'Estudio profundo de la variante 5 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn6',
        title: 'Lección 6: Apertura Española (Ruy López) - Variante 6',
        desc: 'Estudio profundo de la variante 6 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn7',
        title: 'Lección 7: Apertura Española (Ruy López) - Variante 7',
        desc: 'Estudio profundo de la variante 7 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn8',
        title: 'Lección 8: Apertura Española (Ruy López) - Variante 8',
        desc: 'Estudio profundo de la variante 8 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn9',
        title: 'Lección 9: Apertura Española (Ruy López) - Variante 9',
        desc: 'Estudio profundo de la variante 9 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn10',
        title: 'Lección 10: Apertura Española (Ruy López) - Variante 10',
        desc: 'Estudio profundo de la variante 10 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn11',
        title: 'Lección 11: Apertura Española (Ruy López) - Variante 11',
        desc: 'Estudio profundo de la variante 11 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn12',
        title: 'Lección 12: Apertura Española (Ruy López) - Variante 12',
        desc: 'Estudio profundo de la variante 12 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn13',
        title: 'Lección 13: Apertura Española (Ruy López) - Variante 13',
        desc: 'Estudio profundo de la variante 13 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn14',
        title: 'Lección 14: Apertura Española (Ruy López) - Variante 14',
        desc: 'Estudio profundo de la variante 14 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn15',
        title: 'Lección 15: Apertura Española (Ruy López) - Variante 15',
        desc: 'Estudio profundo de la variante 15 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn16',
        title: 'Lección 16: Apertura Española (Ruy López) - Variante 16',
        desc: 'Estudio profundo de la variante 16 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn17',
        title: 'Lección 17: Apertura Española (Ruy López) - Variante 17',
        desc: 'Estudio profundo de la variante 17 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn18',
        title: 'Lección 18: Apertura Española (Ruy López) - Variante 18',
        desc: 'Estudio profundo de la variante 18 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn19',
        title: 'Lección 19: Apertura Española (Ruy López) - Variante 19',
        desc: 'Estudio profundo de la variante 19 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn20',
        title: 'Lección 20: Apertura Española (Ruy López) - Variante 20',
        desc: 'Estudio profundo de la variante 20 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn21',
        title: 'Lección 21: Apertura Española (Ruy López) - Variante 21',
        desc: 'Estudio profundo de la variante 21 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn22',
        title: 'Lección 22: Apertura Española (Ruy López) - Variante 22',
        desc: 'Estudio profundo de la variante 22 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn23',
        title: 'Lección 23: Apertura Española (Ruy López) - Variante 23',
        desc: 'Estudio profundo de la variante 23 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn24',
        title: 'Lección 24: Apertura Española (Ruy López) - Variante 24',
        desc: 'Estudio profundo de la variante 24 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn25',
        title: 'Lección 25: Apertura Española (Ruy López) - Variante 25',
        desc: 'Estudio profundo de la variante 25 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn26',
        title: 'Lección 26: Apertura Española (Ruy López) - Variante 26',
        desc: 'Estudio profundo de la variante 26 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn27',
        title: 'Lección 27: Apertura Española (Ruy López) - Variante 27',
        desc: 'Estudio profundo de la variante 27 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn28',
        title: 'Lección 28: Apertura Española (Ruy López) - Variante 28',
        desc: 'Estudio profundo de la variante 28 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn29',
        title: 'Lección 29: Apertura Española (Ruy López) - Variante 29',
        desc: 'Estudio profundo de la variante 29 para la presión constante sobre el caballo defensor en c6.'
    },
    {
        id: 'lvl4-mod32-lsn30',
        title: 'Lección 30: Apertura Española (Ruy López) - Variante 30',
        desc: 'Estudio profundo de la variante 30 para la presión constante sobre el caballo defensor en c6.'
    },
    // Unidad 33: Apertura Escocesa
    {
        id: 'lvl4-mod33-lsn1',
        title: 'Lección 1: Apertura Escocesa - Variante 1',
        desc: 'Estudio profundo de la variante 1 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn2',
        title: 'Lección 2: Apertura Escocesa - Variante 2',
        desc: 'Estudio profundo de la variante 2 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn3',
        title: 'Lección 3: Apertura Escocesa - Variante 3',
        desc: 'Estudio profundo de la variante 3 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn4',
        title: 'Lección 4: Apertura Escocesa - Variante 4',
        desc: 'Estudio profundo de la variante 4 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn5',
        title: 'Lección 5: Apertura Escocesa - Variante 5',
        desc: 'Estudio profundo de la variante 5 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn6',
        title: 'Lección 6: Apertura Escocesa - Variante 6',
        desc: 'Estudio profundo de la variante 6 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn7',
        title: 'Lección 7: Apertura Escocesa - Variante 7',
        desc: 'Estudio profundo de la variante 7 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn8',
        title: 'Lección 8: Apertura Escocesa - Variante 8',
        desc: 'Estudio profundo de la variante 8 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn9',
        title: 'Lección 9: Apertura Escocesa - Variante 9',
        desc: 'Estudio profundo de la variante 9 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn10',
        title: 'Lección 10: Apertura Escocesa - Variante 10',
        desc: 'Estudio profundo de la variante 10 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn11',
        title: 'Lección 11: Apertura Escocesa - Variante 11',
        desc: 'Estudio profundo de la variante 11 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn12',
        title: 'Lección 12: Apertura Escocesa - Variante 12',
        desc: 'Estudio profundo de la variante 12 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn13',
        title: 'Lección 13: Apertura Escocesa - Variante 13',
        desc: 'Estudio profundo de la variante 13 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn14',
        title: 'Lección 14: Apertura Escocesa - Variante 14',
        desc: 'Estudio profundo de la variante 14 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn15',
        title: 'Lección 15: Apertura Escocesa - Variante 15',
        desc: 'Estudio profundo de la variante 15 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn16',
        title: 'Lección 16: Apertura Escocesa - Variante 16',
        desc: 'Estudio profundo de la variante 16 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn17',
        title: 'Lección 17: Apertura Escocesa - Variante 17',
        desc: 'Estudio profundo de la variante 17 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn18',
        title: 'Lección 18: Apertura Escocesa - Variante 18',
        desc: 'Estudio profundo de la variante 18 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn19',
        title: 'Lección 19: Apertura Escocesa - Variante 19',
        desc: 'Estudio profundo de la variante 19 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn20',
        title: 'Lección 20: Apertura Escocesa - Variante 20',
        desc: 'Estudio profundo de la variante 20 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn21',
        title: 'Lección 21: Apertura Escocesa - Variante 21',
        desc: 'Estudio profundo de la variante 21 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn22',
        title: 'Lección 22: Apertura Escocesa - Variante 22',
        desc: 'Estudio profundo de la variante 22 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn23',
        title: 'Lección 23: Apertura Escocesa - Variante 23',
        desc: 'Estudio profundo de la variante 23 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn24',
        title: 'Lección 24: Apertura Escocesa - Variante 24',
        desc: 'Estudio profundo de la variante 24 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn25',
        title: 'Lección 25: Apertura Escocesa - Variante 25',
        desc: 'Estudio profundo de la variante 25 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn26',
        title: 'Lección 26: Apertura Escocesa - Variante 26',
        desc: 'Estudio profundo de la variante 26 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn27',
        title: 'Lección 27: Apertura Escocesa - Variante 27',
        desc: 'Estudio profundo de la variante 27 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn28',
        title: 'Lección 28: Apertura Escocesa - Variante 28',
        desc: 'Estudio profundo de la variante 28 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn29',
        title: 'Lección 29: Apertura Escocesa - Variante 29',
        desc: 'Estudio profundo de la variante 29 para la ruptura inmediata en d4 para abrir el centro.'
    },
    {
        id: 'lvl4-mod33-lsn30',
        title: 'Lección 30: Apertura Escocesa - Variante 30',
        desc: 'Estudio profundo de la variante 30 para la ruptura inmediata en d4 para abrir el centro.'
    },
    // Unidad 34: Defensa Siciliana
    {
        id: 'lvl4-mod34-lsn1',
        title: 'Lección 1: Defensa Siciliana - Variante 1',
        desc: 'Estudio profundo de la variante 1 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn2',
        title: 'Lección 2: Defensa Siciliana - Variante 2',
        desc: 'Estudio profundo de la variante 2 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn3',
        title: 'Lección 3: Defensa Siciliana - Variante 3',
        desc: 'Estudio profundo de la variante 3 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn4',
        title: 'Lección 4: Defensa Siciliana - Variante 4',
        desc: 'Estudio profundo de la variante 4 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn5',
        title: 'Lección 5: Defensa Siciliana - Variante 5',
        desc: 'Estudio profundo de la variante 5 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn6',
        title: 'Lección 6: Defensa Siciliana - Variante 6',
        desc: 'Estudio profundo de la variante 6 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn7',
        title: 'Lección 7: Defensa Siciliana - Variante 7',
        desc: 'Estudio profundo de la variante 7 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn8',
        title: 'Lección 8: Defensa Siciliana - Variante 8',
        desc: 'Estudio profundo de la variante 8 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn9',
        title: 'Lección 9: Defensa Siciliana - Variante 9',
        desc: 'Estudio profundo de la variante 9 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn10',
        title: 'Lección 10: Defensa Siciliana - Variante 10',
        desc: 'Estudio profundo de la variante 10 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn11',
        title: 'Lección 11: Defensa Siciliana - Variante 11',
        desc: 'Estudio profundo de la variante 11 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn12',
        title: 'Lección 12: Defensa Siciliana - Variante 12',
        desc: 'Estudio profundo de la variante 12 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn13',
        title: 'Lección 13: Defensa Siciliana - Variante 13',
        desc: 'Estudio profundo de la variante 13 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn14',
        title: 'Lección 14: Defensa Siciliana - Variante 14',
        desc: 'Estudio profundo de la variante 14 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn15',
        title: 'Lección 15: Defensa Siciliana - Variante 15',
        desc: 'Estudio profundo de la variante 15 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn16',
        title: 'Lección 16: Defensa Siciliana - Variante 16',
        desc: 'Estudio profundo de la variante 16 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn17',
        title: 'Lección 17: Defensa Siciliana - Variante 17',
        desc: 'Estudio profundo de la variante 17 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn18',
        title: 'Lección 18: Defensa Siciliana - Variante 18',
        desc: 'Estudio profundo de la variante 18 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn19',
        title: 'Lección 19: Defensa Siciliana - Variante 19',
        desc: 'Estudio profundo de la variante 19 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn20',
        title: 'Lección 20: Defensa Siciliana - Variante 20',
        desc: 'Estudio profundo de la variante 20 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn21',
        title: 'Lección 21: Defensa Siciliana - Variante 21',
        desc: 'Estudio profundo de la variante 21 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn22',
        title: 'Lección 22: Defensa Siciliana - Variante 22',
        desc: 'Estudio profundo de la variante 22 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn23',
        title: 'Lección 23: Defensa Siciliana - Variante 23',
        desc: 'Estudio profundo de la variante 23 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn24',
        title: 'Lección 24: Defensa Siciliana - Variante 24',
        desc: 'Estudio profundo de la variante 24 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn25',
        title: 'Lección 25: Defensa Siciliana - Variante 25',
        desc: 'Estudio profundo de la variante 25 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn26',
        title: 'Lección 26: Defensa Siciliana - Variante 26',
        desc: 'Estudio profundo de la variante 26 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn27',
        title: 'Lección 27: Defensa Siciliana - Variante 27',
        desc: 'Estudio profundo de la variante 27 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn28',
        title: 'Lección 28: Defensa Siciliana - Variante 28',
        desc: 'Estudio profundo de la variante 28 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn29',
        title: 'Lección 29: Defensa Siciliana - Variante 29',
        desc: 'Estudio profundo de la variante 29 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    {
        id: 'lvl4-mod34-lsn30',
        title: 'Lección 30: Defensa Siciliana - Variante 30',
        desc: 'Estudio profundo de la variante 30 para la respuesta asimétrica y agresiva de las negras (1... c5).'
    },
    // Unidad 35: Defensa Francesa
    {
        id: 'lvl4-mod35-lsn1',
        title: 'Lección 1: Defensa Francesa - Variante 1',
        desc: 'Estudio profundo de la variante 1 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn2',
        title: 'Lección 2: Defensa Francesa - Variante 2',
        desc: 'Estudio profundo de la variante 2 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn3',
        title: 'Lección 3: Defensa Francesa - Variante 3',
        desc: 'Estudio profundo de la variante 3 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn4',
        title: 'Lección 4: Defensa Francesa - Variante 4',
        desc: 'Estudio profundo de la variante 4 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn5',
        title: 'Lección 5: Defensa Francesa - Variante 5',
        desc: 'Estudio profundo de la variante 5 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn6',
        title: 'Lección 6: Defensa Francesa - Variante 6',
        desc: 'Estudio profundo de la variante 6 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn7',
        title: 'Lección 7: Defensa Francesa - Variante 7',
        desc: 'Estudio profundo de la variante 7 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn8',
        title: 'Lección 8: Defensa Francesa - Variante 8',
        desc: 'Estudio profundo de la variante 8 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn9',
        title: 'Lección 9: Defensa Francesa - Variante 9',
        desc: 'Estudio profundo de la variante 9 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn10',
        title: 'Lección 10: Defensa Francesa - Variante 10',
        desc: 'Estudio profundo de la variante 10 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn11',
        title: 'Lección 11: Defensa Francesa - Variante 11',
        desc: 'Estudio profundo de la variante 11 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn12',
        title: 'Lección 12: Defensa Francesa - Variante 12',
        desc: 'Estudio profundo de la variante 12 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn13',
        title: 'Lección 13: Defensa Francesa - Variante 13',
        desc: 'Estudio profundo de la variante 13 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn14',
        title: 'Lección 14: Defensa Francesa - Variante 14',
        desc: 'Estudio profundo de la variante 14 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn15',
        title: 'Lección 15: Defensa Francesa - Variante 15',
        desc: 'Estudio profundo de la variante 15 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn16',
        title: 'Lección 16: Defensa Francesa - Variante 16',
        desc: 'Estudio profundo de la variante 16 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn17',
        title: 'Lección 17: Defensa Francesa - Variante 17',
        desc: 'Estudio profundo de la variante 17 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn18',
        title: 'Lección 18: Defensa Francesa - Variante 18',
        desc: 'Estudio profundo de la variante 18 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn19',
        title: 'Lección 19: Defensa Francesa - Variante 19',
        desc: 'Estudio profundo de la variante 19 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn20',
        title: 'Lección 20: Defensa Francesa - Variante 20',
        desc: 'Estudio profundo de la variante 20 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn21',
        title: 'Lección 21: Defensa Francesa - Variante 21',
        desc: 'Estudio profundo de la variante 21 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn22',
        title: 'Lección 22: Defensa Francesa - Variante 22',
        desc: 'Estudio profundo de la variante 22 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn23',
        title: 'Lección 23: Defensa Francesa - Variante 23',
        desc: 'Estudio profundo de la variante 23 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn24',
        title: 'Lección 24: Defensa Francesa - Variante 24',
        desc: 'Estudio profundo de la variante 24 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn25',
        title: 'Lección 25: Defensa Francesa - Variante 25',
        desc: 'Estudio profundo de la variante 25 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn26',
        title: 'Lección 26: Defensa Francesa - Variante 26',
        desc: 'Estudio profundo de la variante 26 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn27',
        title: 'Lección 27: Defensa Francesa - Variante 27',
        desc: 'Estudio profundo de la variante 27 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn28',
        title: 'Lección 28: Defensa Francesa - Variante 28',
        desc: 'Estudio profundo de la variante 28 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn29',
        title: 'Lección 29: Defensa Francesa - Variante 29',
        desc: 'Estudio profundo de la variante 29 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    {
        id: 'lvl4-mod35-lsn30',
        title: 'Lección 30: Defensa Francesa - Variante 30',
        desc: 'Estudio profundo de la variante 30 para estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.'
    },
    // Unidad 36: Defensa Caro-Kann
    {
        id: 'lvl4-mod36-lsn1',
        title: 'Lección 1: Defensa Caro-Kann - Variante 1',
        desc: 'Estudio profundo de la variante 1 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn2',
        title: 'Lección 2: Defensa Caro-Kann - Variante 2',
        desc: 'Estudio profundo de la variante 2 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn3',
        title: 'Lección 3: Defensa Caro-Kann - Variante 3',
        desc: 'Estudio profundo de la variante 3 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn4',
        title: 'Lección 4: Defensa Caro-Kann - Variante 4',
        desc: 'Estudio profundo de la variante 4 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn5',
        title: 'Lección 5: Defensa Caro-Kann - Variante 5',
        desc: 'Estudio profundo de la variante 5 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn6',
        title: 'Lección 6: Defensa Caro-Kann - Variante 6',
        desc: 'Estudio profundo de la variante 6 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn7',
        title: 'Lección 7: Defensa Caro-Kann - Variante 7',
        desc: 'Estudio profundo de la variante 7 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn8',
        title: 'Lección 8: Defensa Caro-Kann - Variante 8',
        desc: 'Estudio profundo de la variante 8 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn9',
        title: 'Lección 9: Defensa Caro-Kann - Variante 9',
        desc: 'Estudio profundo de la variante 9 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn10',
        title: 'Lección 10: Defensa Caro-Kann - Variante 10',
        desc: 'Estudio profundo de la variante 10 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn11',
        title: 'Lección 11: Defensa Caro-Kann - Variante 11',
        desc: 'Estudio profundo de la variante 11 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn12',
        title: 'Lección 12: Defensa Caro-Kann - Variante 12',
        desc: 'Estudio profundo de la variante 12 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn13',
        title: 'Lección 13: Defensa Caro-Kann - Variante 13',
        desc: 'Estudio profundo de la variante 13 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn14',
        title: 'Lección 14: Defensa Caro-Kann - Variante 14',
        desc: 'Estudio profundo de la variante 14 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn15',
        title: 'Lección 15: Defensa Caro-Kann - Variante 15',
        desc: 'Estudio profundo de la variante 15 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn16',
        title: 'Lección 16: Defensa Caro-Kann - Variante 16',
        desc: 'Estudio profundo de la variante 16 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn17',
        title: 'Lección 17: Defensa Caro-Kann - Variante 17',
        desc: 'Estudio profundo de la variante 17 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn18',
        title: 'Lección 18: Defensa Caro-Kann - Variante 18',
        desc: 'Estudio profundo de la variante 18 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn19',
        title: 'Lección 19: Defensa Caro-Kann - Variante 19',
        desc: 'Estudio profundo de la variante 19 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn20',
        title: 'Lección 20: Defensa Caro-Kann - Variante 20',
        desc: 'Estudio profundo de la variante 20 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn21',
        title: 'Lección 21: Defensa Caro-Kann - Variante 21',
        desc: 'Estudio profundo de la variante 21 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn22',
        title: 'Lección 22: Defensa Caro-Kann - Variante 22',
        desc: 'Estudio profundo de la variante 22 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn23',
        title: 'Lección 23: Defensa Caro-Kann - Variante 23',
        desc: 'Estudio profundo de la variante 23 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn24',
        title: 'Lección 24: Defensa Caro-Kann - Variante 24',
        desc: 'Estudio profundo de la variante 24 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn25',
        title: 'Lección 25: Defensa Caro-Kann - Variante 25',
        desc: 'Estudio profundo de la variante 25 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn26',
        title: 'Lección 26: Defensa Caro-Kann - Variante 26',
        desc: 'Estudio profundo de la variante 26 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn27',
        title: 'Lección 27: Defensa Caro-Kann - Variante 27',
        desc: 'Estudio profundo de la variante 27 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn28',
        title: 'Lección 28: Defensa Caro-Kann - Variante 28',
        desc: 'Estudio profundo de la variante 28 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn29',
        title: 'Lección 29: Defensa Caro-Kann - Variante 29',
        desc: 'Estudio profundo de la variante 29 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    {
        id: 'lvl4-mod36-lsn30',
        title: 'Lección 30: Defensa Caro-Kann - Variante 30',
        desc: 'Estudio profundo de la variante 30 para defensa ultra-sólida y sin las debilidades de la francesa.'
    },
    // Unidad 37: Gambito de Rey
    {
        id: 'lvl4-mod37-lsn1',
        title: 'Lección 1: Gambito de Rey - Variante 1',
        desc: 'Estudio profundo de la variante 1 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn2',
        title: 'Lección 2: Gambito de Rey - Variante 2',
        desc: 'Estudio profundo de la variante 2 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn3',
        title: 'Lección 3: Gambito de Rey - Variante 3',
        desc: 'Estudio profundo de la variante 3 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn4',
        title: 'Lección 4: Gambito de Rey - Variante 4',
        desc: 'Estudio profundo de la variante 4 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn5',
        title: 'Lección 5: Gambito de Rey - Variante 5',
        desc: 'Estudio profundo de la variante 5 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn6',
        title: 'Lección 6: Gambito de Rey - Variante 6',
        desc: 'Estudio profundo de la variante 6 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn7',
        title: 'Lección 7: Gambito de Rey - Variante 7',
        desc: 'Estudio profundo de la variante 7 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn8',
        title: 'Lección 8: Gambito de Rey - Variante 8',
        desc: 'Estudio profundo de la variante 8 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn9',
        title: 'Lección 9: Gambito de Rey - Variante 9',
        desc: 'Estudio profundo de la variante 9 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn10',
        title: 'Lección 10: Gambito de Rey - Variante 10',
        desc: 'Estudio profundo de la variante 10 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn11',
        title: 'Lección 11: Gambito de Rey - Variante 11',
        desc: 'Estudio profundo de la variante 11 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn12',
        title: 'Lección 12: Gambito de Rey - Variante 12',
        desc: 'Estudio profundo de la variante 12 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn13',
        title: 'Lección 13: Gambito de Rey - Variante 13',
        desc: 'Estudio profundo de la variante 13 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn14',
        title: 'Lección 14: Gambito de Rey - Variante 14',
        desc: 'Estudio profundo de la variante 14 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn15',
        title: 'Lección 15: Gambito de Rey - Variante 15',
        desc: 'Estudio profundo de la variante 15 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn16',
        title: 'Lección 16: Gambito de Rey - Variante 16',
        desc: 'Estudio profundo de la variante 16 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn17',
        title: 'Lección 17: Gambito de Rey - Variante 17',
        desc: 'Estudio profundo de la variante 17 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn18',
        title: 'Lección 18: Gambito de Rey - Variante 18',
        desc: 'Estudio profundo de la variante 18 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn19',
        title: 'Lección 19: Gambito de Rey - Variante 19',
        desc: 'Estudio profundo de la variante 19 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn20',
        title: 'Lección 20: Gambito de Rey - Variante 20',
        desc: 'Estudio profundo de la variante 20 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn21',
        title: 'Lección 21: Gambito de Rey - Variante 21',
        desc: 'Estudio profundo de la variante 21 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn22',
        title: 'Lección 22: Gambito de Rey - Variante 22',
        desc: 'Estudio profundo de la variante 22 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn23',
        title: 'Lección 23: Gambito de Rey - Variante 23',
        desc: 'Estudio profundo de la variante 23 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn24',
        title: 'Lección 24: Gambito de Rey - Variante 24',
        desc: 'Estudio profundo de la variante 24 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn25',
        title: 'Lección 25: Gambito de Rey - Variante 25',
        desc: 'Estudio profundo de la variante 25 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn26',
        title: 'Lección 26: Gambito de Rey - Variante 26',
        desc: 'Estudio profundo de la variante 26 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn27',
        title: 'Lección 27: Gambito de Rey - Variante 27',
        desc: 'Estudio profundo de la variante 27 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn28',
        title: 'Lección 28: Gambito de Rey - Variante 28',
        desc: 'Estudio profundo de la variante 28 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn29',
        title: 'Lección 29: Gambito de Rey - Variante 29',
        desc: 'Estudio profundo de la variante 29 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    {
        id: 'lvl4-mod37-lsn30',
        title: 'Lección 30: Gambito de Rey - Variante 30',
        desc: 'Estudio profundo de la variante 30 para la entrega romántica y agresiva de peón en la jugada 2.'
    },
    // Unidad 38: Gambito de Dama
    {
        id: 'lvl4-mod38-lsn1',
        title: 'Lección 1: Gambito de Dama - Variante 1',
        desc: 'Estudio profundo de la variante 1 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn2',
        title: 'Lección 2: Gambito de Dama - Variante 2',
        desc: 'Estudio profundo de la variante 2 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn3',
        title: 'Lección 3: Gambito de Dama - Variante 3',
        desc: 'Estudio profundo de la variante 3 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn4',
        title: 'Lección 4: Gambito de Dama - Variante 4',
        desc: 'Estudio profundo de la variante 4 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn5',
        title: 'Lección 5: Gambito de Dama - Variante 5',
        desc: 'Estudio profundo de la variante 5 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn6',
        title: 'Lección 6: Gambito de Dama - Variante 6',
        desc: 'Estudio profundo de la variante 6 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn7',
        title: 'Lección 7: Gambito de Dama - Variante 7',
        desc: 'Estudio profundo de la variante 7 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn8',
        title: 'Lección 8: Gambito de Dama - Variante 8',
        desc: 'Estudio profundo de la variante 8 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn9',
        title: 'Lección 9: Gambito de Dama - Variante 9',
        desc: 'Estudio profundo de la variante 9 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn10',
        title: 'Lección 10: Gambito de Dama - Variante 10',
        desc: 'Estudio profundo de la variante 10 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn11',
        title: 'Lección 11: Gambito de Dama - Variante 11',
        desc: 'Estudio profundo de la variante 11 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn12',
        title: 'Lección 12: Gambito de Dama - Variante 12',
        desc: 'Estudio profundo de la variante 12 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn13',
        title: 'Lección 13: Gambito de Dama - Variante 13',
        desc: 'Estudio profundo de la variante 13 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn14',
        title: 'Lección 14: Gambito de Dama - Variante 14',
        desc: 'Estudio profundo de la variante 14 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn15',
        title: 'Lección 15: Gambito de Dama - Variante 15',
        desc: 'Estudio profundo de la variante 15 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn16',
        title: 'Lección 16: Gambito de Dama - Variante 16',
        desc: 'Estudio profundo de la variante 16 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn17',
        title: 'Lección 17: Gambito de Dama - Variante 17',
        desc: 'Estudio profundo de la variante 17 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn18',
        title: 'Lección 18: Gambito de Dama - Variante 18',
        desc: 'Estudio profundo de la variante 18 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn19',
        title: 'Lección 19: Gambito de Dama - Variante 19',
        desc: 'Estudio profundo de la variante 19 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn20',
        title: 'Lección 20: Gambito de Dama - Variante 20',
        desc: 'Estudio profundo de la variante 20 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn21',
        title: 'Lección 21: Gambito de Dama - Variante 21',
        desc: 'Estudio profundo de la variante 21 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn22',
        title: 'Lección 22: Gambito de Dama - Variante 22',
        desc: 'Estudio profundo de la variante 22 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn23',
        title: 'Lección 23: Gambito de Dama - Variante 23',
        desc: 'Estudio profundo de la variante 23 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn24',
        title: 'Lección 24: Gambito de Dama - Variante 24',
        desc: 'Estudio profundo de la variante 24 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn25',
        title: 'Lección 25: Gambito de Dama - Variante 25',
        desc: 'Estudio profundo de la variante 25 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn26',
        title: 'Lección 26: Gambito de Dama - Variante 26',
        desc: 'Estudio profundo de la variante 26 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn27',
        title: 'Lección 27: Gambito de Dama - Variante 27',
        desc: 'Estudio profundo de la variante 27 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn28',
        title: 'Lección 28: Gambito de Dama - Variante 28',
        desc: 'Estudio profundo de la variante 28 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn29',
        title: 'Lección 29: Gambito de Dama - Variante 29',
        desc: 'Estudio profundo de la variante 29 para dominio posicional desde la primera jugada.'
    },
    {
        id: 'lvl4-mod38-lsn30',
        title: 'Lección 30: Gambito de Dama - Variante 30',
        desc: 'Estudio profundo de la variante 30 para dominio posicional desde la primera jugada.'
    },
    // Unidad 39: Defensa Eslava y Semieslava
    {
        id: 'lvl4-mod39-lsn1',
        title: 'Lección 1: Defensa Eslava y Semieslava - Variante 1',
        desc: 'Estudio profundo de la variante 1 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn2',
        title: 'Lección 2: Defensa Eslava y Semieslava - Variante 2',
        desc: 'Estudio profundo de la variante 2 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn3',
        title: 'Lección 3: Defensa Eslava y Semieslava - Variante 3',
        desc: 'Estudio profundo de la variante 3 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn4',
        title: 'Lección 4: Defensa Eslava y Semieslava - Variante 4',
        desc: 'Estudio profundo de la variante 4 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn5',
        title: 'Lección 5: Defensa Eslava y Semieslava - Variante 5',
        desc: 'Estudio profundo de la variante 5 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn6',
        title: 'Lección 6: Defensa Eslava y Semieslava - Variante 6',
        desc: 'Estudio profundo de la variante 6 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn7',
        title: 'Lección 7: Defensa Eslava y Semieslava - Variante 7',
        desc: 'Estudio profundo de la variante 7 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn8',
        title: 'Lección 8: Defensa Eslava y Semieslava - Variante 8',
        desc: 'Estudio profundo de la variante 8 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn9',
        title: 'Lección 9: Defensa Eslava y Semieslava - Variante 9',
        desc: 'Estudio profundo de la variante 9 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn10',
        title: 'Lección 10: Defensa Eslava y Semieslava - Variante 10',
        desc: 'Estudio profundo de la variante 10 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn11',
        title: 'Lección 11: Defensa Eslava y Semieslava - Variante 11',
        desc: 'Estudio profundo de la variante 11 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn12',
        title: 'Lección 12: Defensa Eslava y Semieslava - Variante 12',
        desc: 'Estudio profundo de la variante 12 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn13',
        title: 'Lección 13: Defensa Eslava y Semieslava - Variante 13',
        desc: 'Estudio profundo de la variante 13 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn14',
        title: 'Lección 14: Defensa Eslava y Semieslava - Variante 14',
        desc: 'Estudio profundo de la variante 14 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn15',
        title: 'Lección 15: Defensa Eslava y Semieslava - Variante 15',
        desc: 'Estudio profundo de la variante 15 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn16',
        title: 'Lección 16: Defensa Eslava y Semieslava - Variante 16',
        desc: 'Estudio profundo de la variante 16 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn17',
        title: 'Lección 17: Defensa Eslava y Semieslava - Variante 17',
        desc: 'Estudio profundo de la variante 17 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn18',
        title: 'Lección 18: Defensa Eslava y Semieslava - Variante 18',
        desc: 'Estudio profundo de la variante 18 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn19',
        title: 'Lección 19: Defensa Eslava y Semieslava - Variante 19',
        desc: 'Estudio profundo de la variante 19 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn20',
        title: 'Lección 20: Defensa Eslava y Semieslava - Variante 20',
        desc: 'Estudio profundo de la variante 20 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn21',
        title: 'Lección 21: Defensa Eslava y Semieslava - Variante 21',
        desc: 'Estudio profundo de la variante 21 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn22',
        title: 'Lección 22: Defensa Eslava y Semieslava - Variante 22',
        desc: 'Estudio profundo de la variante 22 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn23',
        title: 'Lección 23: Defensa Eslava y Semieslava - Variante 23',
        desc: 'Estudio profundo de la variante 23 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn24',
        title: 'Lección 24: Defensa Eslava y Semieslava - Variante 24',
        desc: 'Estudio profundo de la variante 24 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn25',
        title: 'Lección 25: Defensa Eslava y Semieslava - Variante 25',
        desc: 'Estudio profundo de la variante 25 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn26',
        title: 'Lección 26: Defensa Eslava y Semieslava - Variante 26',
        desc: 'Estudio profundo de la variante 26 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn27',
        title: 'Lección 27: Defensa Eslava y Semieslava - Variante 27',
        desc: 'Estudio profundo de la variante 27 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn28',
        title: 'Lección 28: Defensa Eslava y Semieslava - Variante 28',
        desc: 'Estudio profundo de la variante 28 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn29',
        title: 'Lección 29: Defensa Eslava y Semieslava - Variante 29',
        desc: 'Estudio profundo de la variante 29 para el muro de piedra de las negras contra el gambito de dama.'
    },
    {
        id: 'lvl4-mod39-lsn30',
        title: 'Lección 30: Defensa Eslava y Semieslava - Variante 30',
        desc: 'Estudio profundo de la variante 30 para el muro de piedra de las negras contra el gambito de dama.'
    },
    // Unidad 40: Defensas Indias (Nimzo-India y de Rey)
    {
        id: 'lvl4-mod40-lsn1',
        title: 'Lección 1: Defensas Indias (Nimzo-India y de Rey) - Variante 1',
        desc: 'Estudio profundo de la variante 1 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn2',
        title: 'Lección 2: Defensas Indias (Nimzo-India y de Rey) - Variante 2',
        desc: 'Estudio profundo de la variante 2 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn3',
        title: 'Lección 3: Defensas Indias (Nimzo-India y de Rey) - Variante 3',
        desc: 'Estudio profundo de la variante 3 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn4',
        title: 'Lección 4: Defensas Indias (Nimzo-India y de Rey) - Variante 4',
        desc: 'Estudio profundo de la variante 4 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn5',
        title: 'Lección 5: Defensas Indias (Nimzo-India y de Rey) - Variante 5',
        desc: 'Estudio profundo de la variante 5 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn6',
        title: 'Lección 6: Defensas Indias (Nimzo-India y de Rey) - Variante 6',
        desc: 'Estudio profundo de la variante 6 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn7',
        title: 'Lección 7: Defensas Indias (Nimzo-India y de Rey) - Variante 7',
        desc: 'Estudio profundo de la variante 7 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn8',
        title: 'Lección 8: Defensas Indias (Nimzo-India y de Rey) - Variante 8',
        desc: 'Estudio profundo de la variante 8 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn9',
        title: 'Lección 9: Defensas Indias (Nimzo-India y de Rey) - Variante 9',
        desc: 'Estudio profundo de la variante 9 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn10',
        title: 'Lección 10: Defensas Indias (Nimzo-India y de Rey) - Variante 10',
        desc: 'Estudio profundo de la variante 10 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn11',
        title: 'Lección 11: Defensas Indias (Nimzo-India y de Rey) - Variante 11',
        desc: 'Estudio profundo de la variante 11 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn12',
        title: 'Lección 12: Defensas Indias (Nimzo-India y de Rey) - Variante 12',
        desc: 'Estudio profundo de la variante 12 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn13',
        title: 'Lección 13: Defensas Indias (Nimzo-India y de Rey) - Variante 13',
        desc: 'Estudio profundo de la variante 13 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn14',
        title: 'Lección 14: Defensas Indias (Nimzo-India y de Rey) - Variante 14',
        desc: 'Estudio profundo de la variante 14 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn15',
        title: 'Lección 15: Defensas Indias (Nimzo-India y de Rey) - Variante 15',
        desc: 'Estudio profundo de la variante 15 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn16',
        title: 'Lección 16: Defensas Indias (Nimzo-India y de Rey) - Variante 16',
        desc: 'Estudio profundo de la variante 16 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn17',
        title: 'Lección 17: Defensas Indias (Nimzo-India y de Rey) - Variante 17',
        desc: 'Estudio profundo de la variante 17 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn18',
        title: 'Lección 18: Defensas Indias (Nimzo-India y de Rey) - Variante 18',
        desc: 'Estudio profundo de la variante 18 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn19',
        title: 'Lección 19: Defensas Indias (Nimzo-India y de Rey) - Variante 19',
        desc: 'Estudio profundo de la variante 19 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn20',
        title: 'Lección 20: Defensas Indias (Nimzo-India y de Rey) - Variante 20',
        desc: 'Estudio profundo de la variante 20 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn21',
        title: 'Lección 21: Defensas Indias (Nimzo-India y de Rey) - Variante 21',
        desc: 'Estudio profundo de la variante 21 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn22',
        title: 'Lección 22: Defensas Indias (Nimzo-India y de Rey) - Variante 22',
        desc: 'Estudio profundo de la variante 22 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn23',
        title: 'Lección 23: Defensas Indias (Nimzo-India y de Rey) - Variante 23',
        desc: 'Estudio profundo de la variante 23 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn24',
        title: 'Lección 24: Defensas Indias (Nimzo-India y de Rey) - Variante 24',
        desc: 'Estudio profundo de la variante 24 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn25',
        title: 'Lección 25: Defensas Indias (Nimzo-India y de Rey) - Variante 25',
        desc: 'Estudio profundo de la variante 25 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn26',
        title: 'Lección 26: Defensas Indias (Nimzo-India y de Rey) - Variante 26',
        desc: 'Estudio profundo de la variante 26 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn27',
        title: 'Lección 27: Defensas Indias (Nimzo-India y de Rey) - Variante 27',
        desc: 'Estudio profundo de la variante 27 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn28',
        title: 'Lección 28: Defensas Indias (Nimzo-India y de Rey) - Variante 28',
        desc: 'Estudio profundo de la variante 28 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn29',
        title: 'Lección 29: Defensas Indias (Nimzo-India y de Rey) - Variante 29',
        desc: 'Estudio profundo de la variante 29 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    },
    {
        id: 'lvl4-mod40-lsn30',
        title: 'Lección 30: Defensas Indias (Nimzo-India y de Rey) - Variante 30',
        desc: 'Estudio profundo de la variante 30 para el hipermodernismo: controlar el centro con piezas en lugar de peones.'
    }
];
const LOGICAL_MODULES = [
    {
        id: 'lvl1-mod1',
        title: 'Unidad 1: El Tablero y las Coordenadas',
        desc: 'Fundamentos iniciales',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod1-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod2',
        title: 'Unidad 2: Dinámica de los Peones',
        desc: 'Infantería',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod2-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod3',
        title: 'Unidad 3: Su Majestad el Rey',
        desc: 'Movimiento y protección',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod3-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod4',
        title: 'Unidad 4: El Poder de la Dama',
        desc: 'La reina del tablero',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod4-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod5',
        title: 'Unidad 5: Las Torres Inquebrantables',
        desc: 'Líneas rectas y asaltos',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod5-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod6',
        title: 'Unidad 6: Francotiradores y Alfiles',
        desc: 'El dominio de las diagonales',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod6-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod7',
        title: 'Unidad 7: La Caballería Estratégica',
        desc: 'Saltos tácticos',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod7-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod8',
        title: 'Unidad 8: El Enroque y Seguridad',
        desc: 'Castillos y protección',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod8-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod9',
        title: 'Unidad 9: Principios de Intercambio',
        desc: 'Las matemáticas del ajedrez',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod9-lsn${i + 1}`)
    },
    {
        id: 'lvl1-mod10',
        title: 'Unidad 10: Mates Básicos (Checkmates)',
        desc: 'Terminando la partida',
        level: 1,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl1-mod10-lsn${i + 1}`)
    },
    // BLOQUE II
    {
        id: 'lvl2-mod11',
        title: 'Unidad 11: La Clavada Absoluta',
        desc: 'Ejercicios donde inmovilizamos una pieza enemiga frente a su Rey.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod11-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod12',
        title: 'Unidad 12: La Clavada Relativa',
        desc: 'Inmovilizar piezas frente a la Dama enemiga.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod12-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod13',
        title: 'Unidad 13: El Ataque Doble (Tenedores)',
        desc: 'El Caballo atacando dos objetivos a la vez.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod13-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod14',
        title: 'Unidad 14: Ataques Dobles Generales',
        desc: 'Peones y Alfiles atacando simultáneamente.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod14-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod15',
        title: 'Unidad 15: Ataques a la Descubierta',
        desc: 'Despejar la línea de fuego de una pieza de largo alcance.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod15-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod16',
        title: 'Unidad 16: El Jaque a la Descubierta',
        desc: 'Combinar un movimiento con un jaque inevitable.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod16-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod17',
        title: 'Unidad 17: Eliminación de la Defensa',
        desc: 'Destruir a la pieza que protege el objetivo vital.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod17-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod18',
        title: 'Unidad 18: El Mate del Pasillo',
        desc: 'Tácticas de jaque mate en la octava fila.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod18-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod19',
        title: 'Unidad 19: Sobrecarga',
        desc: 'Atacar una pieza que tiene demasiadas responsabilidades.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod19-lsn${i + 1}`)
    },
    {
        id: 'lvl2-mod20',
        title: 'Unidad 20: Táctica Final Combinada',
        desc: 'Examen final del Nivel A2 mezclando todos los conceptos.',
        level: 2,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl2-mod20-lsn${i + 1}`)
    },
    // BLOQUE III
    {
        id: 'lvl3-mod21',
        title: 'Unidad 21: Control del Centro Absoluto',
        desc: 'Ejercicios enfocados en ocupar o atacar e4, d4, e5 y d5 con piezas menores.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod21-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod22',
        title: 'Unidad 22: Principios de Apertura y Desarrollo',
        desc: 'Tomar la decisión correcta para movilizar piezas menores antes que la Dama.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod22-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod23',
        title: 'Unidad 23: Estructuras de Peones',
        desc: 'Explotar debilidades enemigas como peones doblados, aislados o retrasados.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod23-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod24',
        title: 'Unidad 24: Columnas y Diagonales Abiertas',
        desc: 'Posicionar torres y alfiles en líneas sin obstrucciones para maximizar su alcance.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod24-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod25',
        title: 'Unidad 25: Puestos Avanzados de Caballo (Outposts)',
        desc: 'Ubicar el caballo en el territorio rival apoyado por un peón propio.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod25-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod26',
        title: 'Unidad 26: Profilaxis y Seguridad del Rey',
        desc: 'Jugadas preventivas para crear ventanas (luft) y evitar mates sorpresivos.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod26-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod27',
        title: 'Unidad 27: El Principio de las Dos Debilidades',
        desc: 'Aprender a estirar la defensa enemiga atacando en ambos flancos.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod27-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod28',
        title: 'Unidad 28: Finales de Peones: La Oposición',
        desc: 'Movimientos del Rey para bloquear al Rey enemigo y coronar.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod28-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod29',
        title: 'Unidad 29: Finales de Torres: Lucena y Philidor',
        desc: 'Las dos posiciones más vitales para ganar o entablar un final de torre y peón.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod29-lsn${i + 1}`)
    },
    {
        id: 'lvl3-mod30',
        title: 'Unidad 30: Examen Estratégico Integral B1',
        desc: 'Escenarios complejos que requieren combinar dominio central con profilaxis y técnica de finales.',
        level: 3,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl3-mod30-lsn${i + 1}`)
    },
    // BLOQUE IV
    {
        id: 'lvl4-mod31',
        title: 'Unidad 31: Apertura Italiana (Giuoco Piano)',
        desc: 'Desarrollo rápido apuntando al punto f7.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod31-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod32',
        title: 'Unidad 32: Apertura Española (Ruy López)',
        desc: 'La presión constante sobre el caballo defensor en c6.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod32-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod33',
        title: 'Unidad 33: Apertura Escocesa',
        desc: 'La ruptura inmediata en d4 para abrir el centro.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod33-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod34',
        title: 'Unidad 34: Defensa Siciliana',
        desc: 'La respuesta asimétrica y agresiva de las negras (1... c5).',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod34-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod35',
        title: 'Unidad 35: Defensa Francesa',
        desc: 'Estructuras sólidas y bloqueadas con contrajuego en el flanco de dama.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod35-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod36',
        title: 'Unidad 36: Defensa Caro-Kann',
        desc: 'Defensa ultra-sólida y sin las debilidades de la Francesa.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod36-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod37',
        title: 'Unidad 37: Gambito de Rey',
        desc: 'La entrega romántica y agresiva de peón en la jugada 2.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod37-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod38',
        title: 'Unidad 38: Gambito de Dama',
        desc: 'Dominio posicional desde la primera jugada.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod38-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod39',
        title: 'Unidad 39: Defensa Eslava y Semieslava',
        desc: 'El muro de piedra de las negras contra el Gambito de Dama.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod39-lsn${i + 1}`)
    },
    {
        id: 'lvl4-mod40',
        title: 'Unidad 40: Defensas Indias (Nimzo-India y de Rey)',
        desc: 'El hipermodernismo: controlar el centro con piezas en lugar de peones.',
        level: 4,
        lessonIds: Array.from({
            length: 30
        }, (_, i)=>`lvl4-mod40-lsn${i + 1}`)
    }
];
}),
"[project]/store/useAuthStore.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "selectIsAuthenticated",
    ()=>selectIsAuthenticated,
    "selectUser",
    ()=>selectUser,
    "useAuthStore",
    ()=>useAuthStore
]);
// store/useAuthStore.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-ssr] (ecmascript)");
;
;
const useAuthStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["devtools"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["persist"])((set)=>({
        user: null,
        isAuthenticated: false,
        token: null,
        login: (user, token)=>set({
                user,
                token,
                isAuthenticated: true
            }),
        logout: ()=>set({
                user: null,
                token: null,
                isAuthenticated: false
            }),
        updateUser: (data)=>set((state)=>{
                const baseUser = state.user || {
                    id: "",
                    username: "Usuario",
                    email: "",
                    chess_elo: 1200,
                    chess_tactical_elo: 800
                };
                return {
                    user: {
                        ...baseUser,
                        ...data
                    }
                };
            })
    }), {
    name: "titanium-auth"
})));
const selectUser = (state)=>state.user;
const selectIsAuthenticated = (state)=>state.isAuthenticated;
}),
"[project]/components/pro/UpgradeModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UpgradeModal",
    ()=>UpgradeModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crown.js [app-ssr] (ecmascript) <export default as Crown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/credit-card.js [app-ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/apiClient.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const UpgradeModal = ({ onClose, isEmbedded = false })=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [billingPeriod, setBillingPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('monthly');
    const [userId, setUserId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Estados para cupón promocional
    const [couponCode, setCouponCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [couponLoading, setCouponLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [couponError, setCouponError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [couponSuccess, setCouponSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    // Estados para simulación de pago premium
    const [simulatedCheckoutTier, setSimulatedCheckoutTier] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cardNumber, setCardNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cardExpiry, setCardExpiry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cardCvv, setCardCvv] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cardName, setCardName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [checkoutSuccess, setCheckoutSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [checkoutProcessing, setCheckoutProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [checkoutStatusText, setCheckoutStatusText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('Verificando detalles...');
    const [checkoutError, setCheckoutError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/users/me').then((res)=>setUserId(res.data.id)).catch((err)=>console.error("Error getting user id for checkout:", err));
    }, []);
    const handleCancel = ()=>{
        if (onClose) {
            onClose();
        } else {
            router.push('/dashboard');
        }
    };
    const handleRedeemCoupon = async (e)=>{
        e.preventDefault();
        if (!couponCode.trim()) return;
        try {
            setCouponLoading(true);
            setCouponError('');
            setCouponSuccess('');
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/billing/redeem-coupon', {
                code: couponCode.trim()
            });
            setCouponSuccess(response.data.message || "¡Cupón canjeado con éxito!");
            setCouponCode('');
            setTimeout(()=>{
                window.location.reload();
            }, 1500);
        } catch (error) {
            console.error("Error canjeando cupón:", error);
            const errMsg = error.response?.data?.detail || "El cupón no es válido o ya fue utilizado.";
            setCouponError(errMsg);
        } finally{
            setCouponLoading(false);
        }
    };
    const handleSelectPlan = async (tier)=>{
        // Si estamos en localhost, abrimos el formulario de simulación interactivo premium
        // COMENTADO PARA PERMITIR PRUEBAS DE PADDLE EN LOCALHOST
        // if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        //   setSimulatedCheckoutTier(tier);
        //   return;
        // }
        const paddle = window.Paddle;
        if (!paddle) {
            alert("El sistema de pagos no está listo. Por favor, desactiva tu AdBlocker e intenta de nuevo.");
            return;
        }
        const priceId = tier === 'executive' ? billingPeriod === 'monthly' ? ("TURBOPACK compile-time value", "pri_01kt63pzhr1qcbnxg3m3cvsrtj") || 'pri_exec_m' : ("TURBOPACK compile-time value", "pri_01kt63r7wm57d6exwdr47ptcb3") || 'pri_exec_a' : billingPeriod === 'monthly' ? ("TURBOPACK compile-time value", "pri_01kt4v79575mjhkraf67bth9e2") || 'pri_pro_m' : ("TURBOPACK compile-time value", "pri_01kt4vk3j3xkq5s9pb4x104pss") || 'pri_pro_a';
        try {
            setLoading(true);
            paddle.Checkout.open({
                items: [
                    {
                        priceId: priceId,
                        quantity: 1
                    }
                ],
                customData: {
                    internal_user_id: userId,
                    tier: tier
                }
            });
        } catch (checkoutErr) {
            console.error("Error during checkout invocation:", checkoutErr);
            alert("Ocurrió un error al abrir el portal de pagos seguro.");
        } finally{
            setLoading(false);
        }
    };
    const handleSimulatedSubmit = async (e)=>{
        e.preventDefault();
        if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
            setCheckoutError("Por favor completa todos los campos del formulario de pago.");
            return;
        }
        try {
            setCheckoutProcessing(true);
            setCheckoutError('');
            setCheckoutStatusText("Estableciendo túnel SSL seguro...");
            await new Promise((resolve)=>setTimeout(resolve, 600));
            setCheckoutStatusText("Transmitiendo token corporativo...");
            await new Promise((resolve)=>setTimeout(resolve, 600));
            setCheckoutStatusText("Registrando credenciales Alta Dirección...");
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/dev-activate-pro', {
                tier: simulatedCheckoutTier,
                billing_period: billingPeriod
            });
            setCheckoutSuccess(true);
        } catch (err) {
            console.error("Error en checkout simulado:", err);
            setCheckoutError("Ocurrió un error al autorizar el plan simulado.");
        } finally{
            setCheckoutProcessing(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: isEmbedded ? "w-full my-8" : "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-sky-950/40 backdrop-blur-md overflow-y-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `bg-sky-50 border border-sky-200 rounded-none max-w-5xl w-full p-6 sm:p-10 relative ${isEmbedded ? 'shadow-[0_10px_40px_rgba(14,165,233,0.1)] mx-auto' : 'shadow-[0_20px_80px_rgba(14,165,233,0.15)] my-8 transform scale-[0.70] origin-center'}`,
                children: [
                    !isEmbedded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleCancel,
                        className: "absolute top-5 right-5 text-sky-500 hover:text-sky-900 bg-sky-100 hover:bg-sky-200 p-2 rounded-full transition-all",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                            lineNumber: 153,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none"
                    }, void 0, false, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-400/10 rounded-full blur-[100px] pointer-events-none"
                    }, void 0, false, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center mb-8 relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-sky-100 text-sky-700 text-[9px] font-black uppercase tracking-[0.25em] px-3 py-1 rounded-full border border-sky-200",
                                children: "Membresía Comercial"
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 162,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl sm:text-4xl font-black text-sky-950 mt-3 tracking-tighter uppercase font-serif italic",
                                children: [
                                    "Elige tu plan de ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-700",
                                        children: "OnixLingo"
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 166,
                                        columnNumber: 30
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sky-700/80 text-xs mt-2 max-w-lg mx-auto",
                                children: "Desbloquea el inglés general o especialízate en el entorno corporativo global de alta dirección."
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center gap-3 mt-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-[10px] font-black uppercase tracking-wider ${billingPeriod === 'monthly' ? 'text-sky-700' : 'text-sky-400'}`,
                                        children: "Mensual"
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setBillingPeriod((p)=>p === 'monthly' ? 'annual' : 'monthly'),
                                        className: "w-12 h-6 bg-sky-200 rounded-full p-0.5 relative transition-all border border-sky-300",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `w-5 h-5 bg-sky-600 rounded-full transition-all ${billingPeriod === 'annual' ? 'translate-x-6 bg-[#D4AF37]/20' : ''}`
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 181,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 177,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 ${billingPeriod === 'annual' ? 'text-[#D4AF37]' : 'text-sky-400'}`,
                                        children: [
                                            "Anual ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "bg-emerald-100 text-[#D4AF37] text-[8px] px-1.5 py-0.5 border border-[#D4AF37]/30 rounded-full font-black uppercase",
                                                children: "Ahorra hasta 50%"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 184,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 items-stretch mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border border-sky-200 rounded-none p-6 flex flex-col justify-between hover:border-sky-300 transition-all shadow-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[10px] font-black text-sky-500 uppercase tracking-widest mb-1",
                                                children: "BÁSICO"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 195,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-sky-950 mb-2",
                                                children: "FREE"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 196,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-900 font-medium leading-relaxed mb-6",
                                                children: "Para arrancar tus bases de forma guiada."
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 197,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-baseline gap-1 text-sky-950 mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-3xl font-black",
                                                        children: "$0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sky-500 text-xs font-semibold",
                                                        children: "MXN / mes"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 199,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                                className: "border-sky-100 mb-6"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 204,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3.5 text-sm text-slate-900",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-500 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 208,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Lecciones generales del nivel A1 (Inglés)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 209,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 207,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-500 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 212,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    "Vocabulario limitado a ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "1 lección al día"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 213,
                                                                        columnNumber: 48
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " (Inglés)"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 213,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 211,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-500 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 216,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    "Ajedrez limitado a ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "2 puzzles al día"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 217,
                                                                        columnNumber: 44
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " (Inglés)"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 217,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start text-sky-400",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                className: "shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 220,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Sin tutoría conversacional ni prácticas dinámicas."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 221,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 219,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-500 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 224,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Idiomas: Español, Francés, Chino"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 225,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 223,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 206,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 194,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: true,
                                            className: "w-full py-3 bg-sky-50 text-sky-400 border border-sky-100 text-[10px] font-black uppercase tracking-widest rounded-none cursor-default",
                                            children: "Plan Activo por Defecto"
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 231,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 230,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 193,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-sky-50 border-2 border-sky-300 rounded-none p-6 flex flex-col justify-between hover:border-sky-400 transition-all relative shadow-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-0 right-6 -translate-y-1/2 bg-sky-500 text-slate-900 text-[7px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full shadow-none",
                                        children: "RECOMENDADO"
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 242,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[10px] font-black text-sky-600 uppercase tracking-widest mb-1",
                                                children: "ESTÁNDAR"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 247,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-sky-950 mb-2",
                                                children: "PRO"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 248,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-900 font-medium leading-relaxed mb-6",
                                                children: "Acceso completo a todos los niveles estándar del idioma."
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 249,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-baseline gap-1 text-sky-950 mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm text-sky-400 line-through mr-1",
                                                        children: billingPeriod === 'monthly' ? '$199' : '$1499'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 252,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-3xl font-black text-sky-900",
                                                        children: billingPeriod === 'monthly' ? '$129' : '$799'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 253,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sky-500 font-bold uppercase text-[8px] tracking-widest",
                                                        children: [
                                                            "MXN / ",
                                                            billingPeriod === 'monthly' ? 'mes' : 'año'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 254,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    billingPeriod === 'annual' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[8px] text-[#D4AF37] font-bold ml-2",
                                                        children: "(Equivale a $66 MXN/mes)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 256,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 251,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                                className: "border-sky-200 mb-6"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 260,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3.5 text-sm text-slate-900",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-600 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 264,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Acceso ilimitado a las 900 lecciones"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 265,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " (A1 a C1)."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 265,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 263,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-600 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 268,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Sin anuncios publicitarios"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 269,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " en el dashboard."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 269,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 267,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-600 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 272,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Vocabulario y diccionario ilimitados."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 273,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 271,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-600 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 276,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Ajedrez ilimitado (PvP + Arena táctica)."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 277,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 275,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-sky-600 shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 280,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Idiomas: Español, Francés, Chino"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 281,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start text-sky-400",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                className: "shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 284,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Excluye: Temario Executive y Simulador Conversacional."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 285,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 262,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleSelectPlan('pro'),
                                            disabled: loading || couponLoading,
                                            className: "w-full py-3 bg-sky-500 hover:bg-sky-600 text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-none transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-none shadow-sky-500/20",
                                            children: [
                                                loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    size: 12,
                                                    className: "animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 296,
                                                    columnNumber: 28
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                    size: 12,
                                                    fill: "currentColor"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 296,
                                                    columnNumber: 77
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "ADQUIRIR PLAN PRO"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 291,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 290,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 241,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#f0f7ff] border-2 border-amber-300 rounded-none p-6 flex flex-col justify-between hover:border-amber-400 transition-all relative shadow-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-0 right-6 -translate-y-1/2 bg-[#D4AF37]/20 text-slate-900 text-[7px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-none",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"], {
                                                size: 8
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 305,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            " ALTA DIRECCIÓN ELITE"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 304,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-1",
                                                children: "TITANIUM"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 309,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-sky-950 mb-2",
                                                children: "EXECUTIVE"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 310,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-900 font-medium leading-relaxed mb-6",
                                                children: "El desbloqueo definitivo. Inglés de negocios y tutoría avanzada."
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 311,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-baseline gap-1 text-sky-950 mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm text-sky-400 line-through mr-1",
                                                        children: billingPeriod === 'monthly' ? '$399' : '$2,999'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-3xl font-black text-sky-950",
                                                        children: billingPeriod === 'monthly' ? '$249' : '$1,499'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 317,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sky-500 text-xs font-semibold",
                                                        children: [
                                                            "MXN / ",
                                                            billingPeriod === 'monthly' ? 'mes' : 'año'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 320,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    billingPeriod === 'annual' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[8px] text-[#D4AF37] font-bold ml-2",
                                                        children: "(Equivale a $125 MXN/mes)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 322,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 313,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                                className: "border-sky-200 mb-6"
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 326,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3.5 text-sm text-slate-900",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-[#D4AF37] shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 330,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Desbloqueo de TODO el sistema"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 331,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " sin restricciones."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 331,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 329,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-[#D4AF37] shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 334,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Temario Executive completo"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 335,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " (negociaciones, finanzas)."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 335,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 333,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-[#D4AF37] shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 338,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Práctica conversacional dinámica ilimitada"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 339,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    "."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 339,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 337,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-[#D4AF37] shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 342,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Acceso prioritario a sorteos premium"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 343,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " físicos."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 343,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 341,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2.5 items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "text-[#D4AF37] shrink-0 mt-0.5",
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 346,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Certificación oficial"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                        lineNumber: 347,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " de OnixLingo."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                lineNumber: 347,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 345,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 328,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 308,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleSelectPlan('executive'),
                                            disabled: loading || couponLoading,
                                            className: "w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-none transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-none shadow-amber-500/20",
                                            children: [
                                                loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    size: 12,
                                                    className: "animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 28
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"], {
                                                    size: 12,
                                                    fill: "currentColor"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 77
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "ADQUIRIR PLAN EXECUTIVE"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 353,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 352,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 190,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative my-8 flex items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-sky-200 w-full"
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 368,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-sky-50 px-4 text-[9px] text-sky-600 font-bold uppercase tracking-wider absolute",
                                children: "o canjea un código de acceso"
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 369,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 367,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-md mx-auto relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleRedeemCoupon,
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Escribe tu código promocional...",
                                        value: couponCode,
                                        onChange: (e)=>setCouponCode(e.target.value),
                                        disabled: couponLoading || loading,
                                        className: "flex-1 bg-white border border-sky-200 text-sky-950 rounded-none px-4 py-2.5 text-xs placeholder:text-sky-400 focus:outline-none focus:border-sky-500/50 transition-colors uppercase font-medium tracking-wider shadow-none"
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 375,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        disabled: couponLoading || loading || !couponCode.trim(),
                                        className: "bg-sky-600 hover:bg-sky-700 text-slate-900 font-bold px-4 py-2.5 rounded-none text-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 shadow-none active:scale-95",
                                        children: couponLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            size: 14,
                                            className: "animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 389,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)) : 'Aplicar'
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 383,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 374,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            couponError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-center text-[10px] text-rose-500 font-medium mt-2 animate-pulse",
                                children: [
                                    "⚠️ ",
                                    couponError
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 396,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            couponSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-center text-[10px] text-[#D4AF37] font-semibold mt-2 animate-pulse",
                                children: [
                                    "🎉 ",
                                    couponSuccess
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 399,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 373,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8 text-center border-t border-sky-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] text-sky-600 flex items-center gap-1 font-medium",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                        size: 14,
                                        className: "text-[#D4AF37]"
                                    }, void 0, false, {
                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                        lineNumber: 405,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    "Transacciones seguras encriptadas SSL por Paddle."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 404,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            !isEmbedded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleCancel,
                                disabled: loading || couponLoading,
                                className: "text-[10px] text-sky-700 font-black hover:text-sky-950 uppercase tracking-widest transition-colors",
                                children: "← Volver al Hub"
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 409,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                        lineNumber: 403,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/pro/UpgradeModal.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            simulatedCheckoutTier && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[110] flex items-center justify-center p-4 bg-sky-950/70 backdrop-blur-md animate-fade-in",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-sky-50 border border-sky-200 max-w-4xl w-full p-6 md:p-8 relative shadow-[0_20px_60px_rgba(14,165,233,0.2)] flex flex-col md:flex-row gap-8 rounded-none transform scale-[0.80] origin-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                if (!checkoutProcessing && !checkoutSuccess) {
                                    setSimulatedCheckoutTier(null);
                                    setCardNumber('');
                                    setCardExpiry('');
                                    setCardCvv('');
                                    setCardName('');
                                    setCheckoutError('');
                                }
                            },
                            className: "absolute top-4 right-4 text-sky-500 hover:text-sky-900 bg-sky-100 hover:bg-sky-200 p-2 transition-all rounded-full",
                            disabled: checkoutProcessing || checkoutSuccess,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                lineNumber: 441,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                            lineNumber: 427,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        checkoutSuccess ? /* PANTALLA DE ÉXITO */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full text-center py-10 flex flex-col items-center justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-20 h-20 bg-amber-100 border border-amber-300 flex items-center justify-center rounded-full shadow-[0_0_40px_rgba(245,158,11,0.2)]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"], {
                                                className: "text-[#D4AF37]",
                                                size: 40
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 449,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 448,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute -top-1 -right-1 text-sky-500 animate-pulse",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 452,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 451,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 447,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-2xl font-black text-sky-950 tracking-tighter uppercase font-serif italic mb-3",
                                    children: "¡Membresía Activada con Éxito!"
                                }, void 0, false, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 456,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-sky-700 max-w-md mx-auto leading-relaxed mb-8",
                                    children: [
                                        "Tu cuenta ha sido promovida al rango ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "text-[#D4AF37] font-bold",
                                            children: simulatedCheckoutTier.toUpperCase()
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 460,
                                            columnNumber: 56
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        " en nuestro entorno de desarrollo. Ahora tienes acceso ilimitado a todo el material académico y simuladores en tiempo real."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 459,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>window.location.reload(),
                                    className: "px-8 py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-900 font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-none shadow-sky-500/20 rounded-none",
                                    children: "Comenzar Entrenamiento"
                                }, void 0, false, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 463,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                            lineNumber: 446,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)) : /* FORMULARIO DE PAGO SIMULADO */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 flex flex-col justify-between border-b md:border-b-0 md:border-r border-sky-200 pb-6 md:pb-0 md:pr-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sky-600 text-[8px] font-black uppercase tracking-widest bg-sky-100 border border-sky-200 px-2 py-0.5 rounded-full",
                                                    children: "Resumen de la Orden"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 476,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-xl font-black text-sky-950 mt-2 uppercase tracking-tight",
                                                    children: [
                                                        "Plan ",
                                                        simulatedCheckoutTier === 'executive' ? 'Executive Titanium' : 'Pro Standard'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 479,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[10px] text-sky-600 mt-1",
                                                    children: [
                                                        "Membresía comercial ",
                                                        billingPeriod === 'annual' ? 'anual de pago único' : 'mensual recurrente',
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 482,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 bg-white p-4 border border-sky-100 rounded-none shadow-none",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-xs text-sky-700",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Membresía base"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 488,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-semibold text-sky-950",
                                                                    children: [
                                                                        simulatedCheckoutTier === 'executive' ? billingPeriod === 'monthly' ? '$249.00' : '$1,499.00' : billingPeriod === 'monthly' ? '$129.00' : '$799.00',
                                                                        " MXN"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 489,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 487,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-xs text-sky-700 mt-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Impuestos (IVA 16%)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 494,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "$0.00 MXN"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 495,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 493,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "border-t border-sky-200 mt-3 pt-3 flex justify-between text-sm text-sky-950 font-bold",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Total a pagar"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 498,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sky-600 font-black",
                                                                    children: [
                                                                        simulatedCheckoutTier === 'executive' ? billingPeriod === 'monthly' ? '$249.00' : '$1,499.00' : billingPeriod === 'monthly' ? '$129.00' : '$799.00',
                                                                        " MXN"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 499,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 497,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 486,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 475,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 relative w-full aspect-[1.586/1] bg-gradient-to-br from-blue-800 to-sky-900 border border-blue-700/80 p-5 flex flex-col justify-between shadow-xl overflow-hidden rounded-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-start",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-10 h-8 bg-gradient-to-br from-amber-200 via-amber-300 to-yellow-500 rounded-none border border-amber-100/50 shadow-inner p-1 flex flex-col justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "border-b border-amber-800/10 h-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 510,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "border-b border-amber-800/10 h-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 511,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "border-b border-amber-800/10 h-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 512,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 509,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-slate-900 font-bold italic tracking-tighter text-sm uppercase drop-shadow-none",
                                                            children: cardNumber.startsWith('4') ? 'Visa Pro' : cardNumber.startsWith('5') ? 'Mastercard' : 'Bank Card'
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 514,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-lg md:text-xl font-mono text-slate-900 tracking-widest text-center my-4 font-black drop-shadow-none",
                                                    children: cardNumber || '•••• •••• •••• ••••'
                                                }, void 0, false, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 519,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-end",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-left drop-shadow-none",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[7px] text-sky-200 uppercase tracking-wider font-semibold",
                                                                    children: "Titular"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 525,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-slate-900 font-bold tracking-wide truncate max-w-[120px] uppercase font-mono",
                                                                    children: cardName || 'NOMBRE DEL TITULAR'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 526,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 524,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-right drop-shadow-none",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[7px] text-sky-200 uppercase tracking-wider font-semibold",
                                                                    children: "Vence"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 531,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-slate-900 font-bold font-mono",
                                                                    children: cardExpiry || 'MM/YY'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 532,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 530,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 523,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 507,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 474,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 flex flex-col justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                            onSubmit: handleSimulatedSubmit,
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "text-xs font-black text-sky-950 uppercase tracking-wider mb-3",
                                                            children: "Detalles de la Tarjeta"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 544,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1",
                                                                            children: "Nombre en la Tarjeta"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 547,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            required: true,
                                                                            placeholder: "EJ. JOHN SMITH",
                                                                            value: cardName,
                                                                            onChange: (e)=>setCardName(e.target.value.toUpperCase()),
                                                                            disabled: checkoutProcessing,
                                                                            className: "w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors uppercase font-mono tracking-wider"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 548,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 546,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1",
                                                                            children: "Número de Tarjeta"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 560,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "relative",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    required: true,
                                                                                    maxLength: 19,
                                                                                    placeholder: "4111 2222 3333 4444",
                                                                                    value: cardNumber,
                                                                                    onChange: (e)=>{
                                                                                        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                                                                                        let matches = val.match(/\d{4,16}/g);
                                                                                        let match = matches && matches[0] || '';
                                                                                        let parts = [];
                                                                                        for(let i = 0, len = match.length; i < len; i += 4){
                                                                                            parts.push(match.substring(i, i + 4));
                                                                                        }
                                                                                        if (parts.length > 0) {
                                                                                            setCardNumber(parts.join(' '));
                                                                                        } else {
                                                                                            setCardNumber(val);
                                                                                        }
                                                                                    },
                                                                                    disabled: checkoutProcessing,
                                                                                    className: "w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono tracking-widest pl-8"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 562,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"], {
                                                                                    size: 14,
                                                                                    className: "absolute left-2.5 top-2.5 text-sky-400"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 585,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 561,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 559,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-2 gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1",
                                                                                    children: "Vencimiento"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 591,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    required: true,
                                                                                    maxLength: 5,
                                                                                    placeholder: "MM/YY",
                                                                                    value: cardExpiry,
                                                                                    onChange: (e)=>{
                                                                                        let val = e.target.value.replace(/[^0-9]/g, '');
                                                                                        if (val.length >= 2) {
                                                                                            setCardExpiry(val.substring(0, 2) + '/' + val.substring(2, 4));
                                                                                        } else {
                                                                                            setCardExpiry(val);
                                                                                        }
                                                                                    },
                                                                                    disabled: checkoutProcessing,
                                                                                    className: "w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono text-center tracking-widest"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 592,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 590,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1",
                                                                                    children: "CVC / CVV"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 611,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "password",
                                                                                    required: true,
                                                                                    maxLength: 4,
                                                                                    placeholder: "•••",
                                                                                    value: cardCvv,
                                                                                    onChange: (e)=>setCardCvv(e.target.value.replace(/[^0-9]/g, '')),
                                                                                    disabled: checkoutProcessing,
                                                                                    className: "w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono text-center tracking-widest"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                                    lineNumber: 612,
                                                                                    columnNumber: 29
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                            lineNumber: 610,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                                    lineNumber: 589,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 545,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 543,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                checkoutError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[10px] text-rose-500 font-semibold animate-pulse",
                                                    children: [
                                                        "⚠️ ",
                                                        checkoutError
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 628,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                checkoutProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-full py-3 bg-sky-50 border border-sky-200 rounded-none flex flex-col items-center justify-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                            size: 16,
                                                            className: "animate-spin text-sky-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 633,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[9px] font-black text-sky-600 uppercase tracking-widest animate-pulse",
                                                            children: checkoutStatusText
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 634,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 632,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "submit",
                                                    className: "w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-900 font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-none shadow-sky-500/20 rounded-none",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                            size: 12
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                            lineNumber: 643,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        "Simular Pago Autorizado"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                    lineNumber: 639,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 542,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 text-center border-t border-sky-200 pt-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[8px] text-sky-600 flex items-center justify-center gap-1 font-semibold uppercase tracking-wider",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                        size: 11,
                                                        className: "text-[#D4AF37]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                        lineNumber: 651,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    "Conexión Simulada Segura SSL de Grado Bancario."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/pro/UpgradeModal.tsx",
                                                lineNumber: 650,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/components/pro/UpgradeModal.tsx",
                                            lineNumber: 649,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                                    lineNumber: 541,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/pro/UpgradeModal.tsx",
                    lineNumber: 424,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/pro/UpgradeModal.tsx",
                lineNumber: 423,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/pro/UpgradeModal.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/components/dashboard/PracticeReminderWidget.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PracticeReminderWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BellOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell-off.js [app-ssr] (ecmascript) <export default as BellOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pwaNotifications$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pwaNotifications.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function PracticeReminderWidget({ themeColor = 'orange' }) {
    const [enabled, setEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isExpanded, setIsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [reminderTimes, setReminderTimes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        '08:00',
        '14:00',
        '20:00'
    ]);
    const [statusMessage, setStatusMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, []);
    const handleToggle = async ()=>{
        const nextState = !enabled;
        if (nextState) {
            if ('Notification' in window) {
                const permission = await Notification.requestPermission();
                if (permission === 'granted') {
                    localStorage.setItem('practice_reminders_enabled', 'true');
                    localStorage.setItem('practice_reminders_times', JSON.stringify(reminderTimes));
                    setEnabled(true);
                    setStatusMessage('¡Recordatorios activados!');
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pwaNotifications$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sendPwaNotification"])('OnixLingo', '¡Felicidades! Tus recordatorios diarios se programaron.', '/dashboard');
                } else {
                    setStatusMessage('Permiso denegado por el navegador.');
                }
            } else {
                setStatusMessage('Tu navegador no soporta notificaciones.');
            }
        } else {
            localStorage.setItem('practice_reminders_enabled', 'false');
            setEnabled(false);
            setStatusMessage('Recordatorios desactivados.');
        }
        setTimeout(()=>setStatusMessage(null), 3000);
    };
    const handleTimeChange = (index, newTime)=>{
        const updated = [
            ...reminderTimes
        ];
        updated[index] = newTime;
        setReminderTimes(updated);
        if (enabled) {
            localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
            setStatusMessage(`Alerta ${index + 1} actualizada`);
            setTimeout(()=>setStatusMessage(null), 2500);
        }
    };
    const addReminder = ()=>{
        if (reminderTimes.length >= 5) {
            setStatusMessage('Máximo 5 alertas permitidas');
            setTimeout(()=>setStatusMessage(null), 2500);
            return;
        }
        const updated = [
            ...reminderTimes,
            '12:00'
        ];
        setReminderTimes(updated);
        if (enabled) {
            localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
        }
    };
    const removeReminder = (index)=>{
        if (reminderTimes.length <= 1) {
            setStatusMessage('Debes tener al menos 1 alerta');
            setTimeout(()=>setStatusMessage(null), 2500);
            return;
        }
        const updated = reminderTimes.filter((_, i)=>i !== index);
        setReminderTimes(updated);
        if (enabled) {
            localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
        }
    };
    const colorMap = {
        orange: {
            primary: 'bg-orange-600',
            bg: 'bg-orange-50/50',
            border: 'border-orange-200',
            text: 'text-orange-600',
            button: 'bg-orange-600 hover:bg-orange-700'
        },
        teal: {
            primary: 'bg-[#D4AF37]/20',
            bg: 'bg-teal-50/50',
            border: 'border-teal-200',
            text: 'text-teal-650',
            button: 'bg-[#D4AF37]/20 hover:bg-teal-700'
        },
        blue: {
            primary: 'bg-[#D4AF37]/20',
            bg: 'bg-blue-50/50',
            border: 'border-blue-200',
            text: 'text-[#D4AF37]',
            button: 'bg-[#D4AF37]/20 hover:bg-blue-700'
        },
        wood: {
            primary: 'bg-[#D4AF37]/20',
            bg: 'bg-[#2a1409]',
            border: 'border-[#4a240f]',
            text: 'text-[#D4AF37]',
            button: 'bg-[#D4AF37]/20 hover:bg-amber-700'
        }
    };
    const colors = colorMap[themeColor] || colorMap.orange;
    const isWood = themeColor === 'wood';
    const woodPanelStyle = {
        backgroundColor: '#2a1409',
        backgroundImage: `
      linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 100%),
      radial-gradient(ellipse at 50% 0%, rgba(255, 223, 128, 0.06) 0%, transparent 70%),
      linear-gradient(90deg, rgba(0,0,0,0.1) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.1) 100%)
    `,
        border: '3px solid #4a240f',
        borderTopColor: '#5d3017',
        borderBottomColor: '#301608',
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.75)'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: isWood ? `border ${colors.border} px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group text-[#ecd3b5] animate-fade-in-up opacity-0 [animation-delay:200ms]` : `bg-white border ${colors.border} px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group animate-fade-in-up opacity-0 [animation-delay:200ms]`,
        style: isWood ? woodPanelStyle : undefined,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "button",
                    tabIndex: 0,
                    "aria-expanded": isExpanded,
                    onClick: ()=>setIsExpanded((prev)=>!prev),
                    onKeyDown: (e)=>{
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setIsExpanded((prev)=>!prev);
                        }
                    },
                    className: "flex items-center justify-between gap-2 cursor-pointer select-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                    size: 13,
                                    className: `${colors.text} shrink-0`
                                }, void 0, false, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 173,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `font-black uppercase tracking-tight truncate ${isWood ? 'text-white' : themeColor === 'orange' ? 'text-orange-950' : 'text-sky-950'}`,
                                    style: {
                                        fontSize: '12.5px'
                                    },
                                    children: "Recordatorio de Práctica"
                                }, void 0, false, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${isWood ? 'bg-[#361d0f] text-amber-200/80' : 'bg-slate-100 text-slate-600'}`,
                                    children: reminderTimes.length
                                }, void 0, false, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 182,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                            lineNumber: 172,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5 shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: (e)=>{
                                        e.stopPropagation();
                                        handleToggle();
                                    },
                                    className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${enabled ? `${colors.primary} text-slate-900 border border-[#D4AF37]/50` : isWood ? 'bg-[#361d0f] text-[#D4AF37] border border-[#5d3017] hover:bg-[#462614]' : themeColor === 'orange' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100'}`,
                                    title: enabled ? 'Desactivar recordatorios' : 'Activar recordatorios',
                                    children: [
                                        enabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                            size: 12
                                        }, void 0, false, {
                                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                            lineNumber: 209,
                                            columnNumber: 26
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BellOff$3e$__["BellOff"], {
                                            size: 12
                                        }, void 0, false, {
                                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                            lineNumber: 209,
                                            columnNumber: 47
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: enabled ? 'Activo' : 'Activar'
                                        }, void 0, false, {
                                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                            lineNumber: 210,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 192,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isWood ? 'text-amber-200/80 hover:bg-[#361d0f]' : 'text-slate-500 hover:bg-slate-100'}`,
                                    "aria-hidden": "true",
                                    children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                        lineNumber: 219,
                                        columnNumber: 29
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                        lineNumber: 219,
                                        columnNumber: 55
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 213,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                            lineNumber: 191,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-3 pt-3 border-t border-slate-200/70 space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-[11px] font-medium leading-snug ${isWood ? 'text-amber-100/80' : themeColor === 'orange' ? 'text-orange-700' : 'text-slate-600'}`,
                            children: "Mantén activa tu racha y no pierdas tu XP diario."
                        }, void 0, false, {
                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                            lineNumber: 226,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 gap-2",
                            children: reminderTimes.map((time, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${isWood ? 'bg-[#100501]/70 border-[#3c1e0a]' : themeColor === 'orange' ? 'bg-orange-50/70 border-orange-200' : 'bg-slate-50/90 border-slate-200'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `flex items-center gap-2 text-xs font-bold shrink-0 ${isWood ? 'text-[#ecd3b5]' : themeColor === 'orange' ? 'text-orange-900' : 'text-slate-800'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `w-6 h-6 rounded-lg flex items-center justify-center ${isWood ? 'bg-[#2a1409] text-[#D4AF37]' : themeColor === 'orange' ? 'bg-orange-100 text-orange-600' : 'bg-sky-100 text-sky-700'}`,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        size: 12
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "Alerta ",
                                                        idx + 1
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                    lineNumber: 259,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                            lineNumber: 247,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1.5 shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "time",
                                                    value: time,
                                                    onChange: (e)=>handleTimeChange(idx, e.target.value),
                                                    className: `px-2 py-1 text-xs font-bold font-mono outline-none rounded-lg min-w-[106px] ${isWood ? 'bg-[#1b0e06] border border-[#5d3017] text-white focus:border-[#ecd3b5]/60' : themeColor === 'orange' ? 'bg-white border border-orange-200 text-orange-950 focus:border-orange-400' : 'bg-white border border-slate-200 text-slate-900 focus:border-sky-400'}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                    lineNumber: 263,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>removeReminder(idx),
                                                    className: `w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${isWood ? 'text-amber-200/70 hover:bg-red-950/60 hover:text-red-400' : 'text-slate-500 hover:bg-red-50 hover:text-red-600'}`,
                                                    title: "Eliminar alerta",
                                                    "aria-label": `Eliminar alerta ${idx + 1}`,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                        lineNumber: 286,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                            lineNumber: 262,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, idx, true, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 237,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                            lineNumber: 235,
                            columnNumber: 13
                        }, this),
                        reminderTimes.length < 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: addReminder,
                            className: `w-full py-2 rounded-xl border border-dashed flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${isWood ? 'border-[#5d3017] text-[#D4AF37] hover:bg-[#361d0f]' : themeColor === 'orange' ? 'border-orange-300 text-orange-700 hover:bg-orange-50' : 'border-sky-300 text-sky-700 hover:bg-sky-50'}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                    size: 12
                                }, void 0, false, {
                                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                                    lineNumber: 306,
                                    columnNumber: 17
                                }, this),
                                " Añadir Alerta (",
                                reminderTimes.length,
                                "/5)"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                            lineNumber: 295,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                    lineNumber: 225,
                    columnNumber: 11
                }, this),
                statusMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-2 text-[10px] font-bold text-center text-[#B45309] bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-lg py-1.5 px-2",
                    children: statusMessage
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
                    lineNumber: 313,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
            lineNumber: 157,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/dashboard/PracticeReminderWidget.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ads/AdBanner.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdBanner",
    ()=>AdBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.js [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/store/uiStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
// ⚙️ CONFIGURACIÓN DE TUS ANUNCIOS
const AD_CONFIG = {
    // 📘 ANUNCIO 1: Sidebar (Tu enlace del libro)
    sidebar: {
        title: "English Grammar in Use",
        desc: "La biblia de la gramática. El libro #1 para pasar de B1 a B2.",
        button: "Ver precio en Amazon",
        // 👇 ¡AQUÍ ESTÁ TU ENLACE REAL!
        link: "https://amzn.to/4jxtsLh",
        bgColor: "bg-blue-100",
        iconColor: "text-[#D4AF37]",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"]
    },
    // 🎧 ANUNCIO 2: Horizontal (Puedes cambiar este link luego por unos audífonos)
    horizontal: {
        title: "Mejora tu Listening",
        desc: "Auriculares con cancelación de ruido recomendados para estudiar.",
        button: "Ver Oferta",
        link: "https://amazon.com",
        bgColor: "bg-orange-100",
        iconColor: "text-orange-600",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"]
    }
};
const AdBanner = ({ variant = 'horizontal', slot, style })=>{
    const [shouldShow, setShouldShow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { userTier } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUIStore"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Mostrar anuncios únicamente a usuarios del plan Free
        if (userTier === 'free') {
            setShouldShow(true);
        } else {
            setShouldShow(false);
        }
    }, [
        userTier
    ]);
    // --- MODO ADSENSE MOCK (Cuando se pasa slot y style, como en los laterales) ---
    if (slot && style) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: style,
            className: `bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center p-4 rounded-none transition-opacity ${!shouldShow ? 'opacity-30' : 'opacity-80 hover:opacity-100'}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[10px] font-black text-black uppercase tracking-widest mb-2",
                    children: "Espacio AdSense"
                }, void 0, false, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[8px] font-bold text-black font-mono bg-white px-2 py-1 border border-slate-200",
                    children: [
                        "Slot: ",
                        slot
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                !shouldShow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[8px] font-bold text-rose-500 mt-2 uppercase tracking-widest text-center",
                    children: "(Oculto para usuarios PRO)"
                }, void 0, false, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 61,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/ads/AdBanner.tsx",
            lineNumber: 50,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    if (!shouldShow) return null;
    // --- DISEÑO SIDEBAR (Vertical) ---
    if (variant === 'sidebar') {
        const ad = AD_CONFIG.sidebar;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-8 mx-4 p-5 rounded-none border border-slate-200 bg-white shadow-none relative overflow-hidden group hover:shadow-none transition-shadow",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute top-0 right-0 bg-amber-400 px-2 py-1 rounded-bl-xl text-[9px] font-black text-slate-900 uppercase tracking-wider",
                    children: "Top Ventas"
                }, void 0, false, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 76,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center text-center relative z-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `w-16 h-16 ${ad.bgColor} rounded-none flex items-center justify-center mb-3 shadow-inner group-hover:scale-105 transition-transform`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ad.icon, {
                                className: ad.iconColor,
                                size: 32
                            }, void 0, false, {
                                fileName: "[project]/components/ads/AdBanner.tsx",
                                lineNumber: 80,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/components/ads/AdBanner.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-sm font-black text-slate-900 leading-tight mb-2 px-2",
                            children: ad.title
                        }, void 0, false, {
                            fileName: "[project]/components/ads/AdBanner.tsx",
                            lineNumber: 82,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-black mb-4 leading-relaxed",
                            children: ad.desc
                        }, void 0, false, {
                            fileName: "[project]/components/ads/AdBanner.tsx",
                            lineNumber: 83,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: ad.link,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text-xs font-bold bg-[#FF9900] hover:bg-[#ffad33] text-black py-3 rounded-none w-full transition-colors flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/components/ads/AdBanner.tsx",
                                        lineNumber: 87,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " ",
                                    ad.button
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ads/AdBanner.tsx",
                                lineNumber: 86,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/components/ads/AdBanner.tsx",
                            lineNumber: 85,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/ads/AdBanner.tsx",
            lineNumber: 75,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // --- DISEÑO HORIZONTAL (Largo) ---
    const ad = AD_CONFIG.horizontal;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-10 w-full max-w-4xl mx-auto px-4 sm:px-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white border border-slate-200 rounded-none p-1 flex items-center justify-between shadow-none relative overflow-hidden pr-2 sm:pr-6 hover:border-[#D4AF37]/30 transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute top-0 left-0 bg-white text-black text-[9px] font-bold px-2 py-1 rounded-br-lg uppercase tracking-widest z-10",
                        children: "Recomendado"
                    }, void 0, false, {
                        fileName: "[project]/components/ads/AdBanner.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 sm:gap-6 p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `w-12 h-12 sm:w-16 sm:h-16 ${ad.bgColor} rounded-none flex items-center justify-center shrink-0`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ad.icon, {
                                    className: ad.iconColor,
                                    size: 28
                                }, void 0, false, {
                                    fileName: "[project]/components/ads/AdBanner.tsx",
                                    lineNumber: 107,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/components/ads/AdBanner.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "font-black text-slate-900 text-sm sm:text-lg",
                                        children: ad.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/ads/AdBanner.tsx",
                                        lineNumber: 110,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-black max-w-md",
                                        children: ad.desc
                                    }, void 0, false, {
                                        fileName: "[project]/components/ads/AdBanner.tsx",
                                        lineNumber: 111,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ads/AdBanner.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ads/AdBanner.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: ad.link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "shrink-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "bg-slate-50 hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-none transition-colors shadow-none shadow-slate-900/10",
                            children: ad.button
                        }, void 0, false, {
                            fileName: "[project]/components/ads/AdBanner.tsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/components/ads/AdBanner.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/ads/AdBanner.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center mt-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "/dashboard/pro",
                    className: "text-[10px] text-black hover:text-[#D4AF37] font-medium underline transition-colors cursor-pointer",
                    children: "Eliminar anuncios con Titanium Pro"
                }, void 0, false, {
                    fileName: "[project]/components/ads/AdBanner.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/ads/AdBanner.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ads/AdBanner.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/components/MiniVortexTransition.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MiniVortexTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
function MiniVortexTransition({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 1
                },
                animate: {
                    opacity: 0,
                    display: "none"
                },
                transition: {
                    duration: 0.25,
                    delay: 0.14,
                    ease: "easeOut"
                },
                className: "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none",
                style: {
                    perspective: '1100px',
                    background: 'radial-gradient(circle at center, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.96) 55%, rgba(241,245,249,0.94) 100%)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.2,
                            rotate: 0,
                            opacity: 0.9
                        },
                        animate: {
                            scale: 3.5,
                            rotate: 90,
                            opacity: 0
                        },
                        transition: {
                            duration: 0.55,
                            ease: [
                                0.2,
                                0.8,
                                0.2,
                                1
                            ]
                        },
                        className: "absolute w-72 h-72 rounded-full pointer-events-none",
                        style: {
                            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.35) 18deg, transparent 40deg, rgba(147,51,234,0.28) 110deg, transparent 140deg, rgba(14,165,233,0.32) 220deg, transparent 255deg, rgba(212,175,55,0.3) 320deg, transparent 360deg)',
                            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 15%, transparent 72%)',
                            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 15%, transparent 72%)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MiniVortexTransition.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.2,
                            opacity: 0.9
                        },
                        animate: {
                            scale: [
                                0.2,
                                1.4,
                                18
                            ],
                            opacity: [
                                0.9,
                                1,
                                0
                            ]
                        },
                        transition: {
                            duration: 0.5,
                            times: [
                                0,
                                0.28,
                                1
                            ],
                            ease: [
                                0.4,
                                0,
                                0.2,
                                1
                            ]
                        },
                        className: "absolute w-5 h-5 rounded-full",
                        style: {
                            background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #f3e5ab 35%, #d4af37 75%, #92400e 100%)',
                            boxShadow: '0 0 65px 22px rgba(212,175,55,0.75), 0 0 90px 35px rgba(147,51,234,0.25)',
                            transformStyle: 'preserve-3d'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MiniVortexTransition.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.2,
                            rotateX: 65,
                            rotateY: 20,
                            rotateZ: -180,
                            opacity: 0.9
                        },
                        animate: {
                            scale: 32,
                            rotateZ: 180,
                            opacity: [
                                0.9,
                                1,
                                0
                            ]
                        },
                        transition: {
                            duration: 0.55,
                            delay: 0.02,
                            ease: [
                                0.25,
                                0.1,
                                0.25,
                                1
                            ]
                        },
                        className: "absolute w-8 h-8 rounded-full border-t-[3px] border-l-[3px] border-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.85),inset_0_0_20px_rgba(212,175,55,0.75)]",
                        style: {
                            transformStyle: 'preserve-3d'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MiniVortexTransition.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.2,
                            rotateX: -50,
                            rotateY: -35,
                            rotateZ: 180,
                            opacity: 0.85
                        },
                        animate: {
                            scale: 42,
                            rotateZ: -180,
                            opacity: [
                                0.85,
                                1,
                                0
                            ]
                        },
                        transition: {
                            duration: 0.6,
                            delay: 0.06,
                            ease: [
                                0.25,
                                0.1,
                                0.25,
                                1
                            ]
                        },
                        className: "absolute w-6 h-6 rounded-full border-b-[2.5px] border-r-[2.5px] border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.75),inset_0_0_16px_rgba(56,189,248,0.6)]",
                        style: {
                            transformStyle: 'preserve-3d'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MiniVortexTransition.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.2,
                            rotateX: 74,
                            rotateY: 0,
                            rotateZ: 0,
                            opacity: 0.8
                        },
                        animate: {
                            scale: 52,
                            rotateZ: 360,
                            opacity: [
                                0.8,
                                0.9,
                                0
                            ]
                        },
                        transition: {
                            duration: 0.65,
                            delay: 0.1,
                            ease: [
                                0.25,
                                0.1,
                                0.25,
                                1
                            ]
                        },
                        className: "absolute w-6 h-6 rounded-full border-[2px] border-purple-400/80 shadow-[0_0_28px_rgba(168,85,247,0.55),inset_0_0_22px_rgba(168,85,247,0.4)]",
                        style: {
                            transformStyle: 'preserve-3d'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/MiniVortexTransition.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MiniVortexTransition.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    scale: 0.98
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                transition: {
                    duration: 0.25,
                    delay: 0.1,
                    ease: "easeOut"
                },
                className: "w-full relative z-10",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/MiniVortexTransition.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/app/dashboard/chess/styles.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "metalPanelLightStyle",
    ()=>metalPanelLightStyle,
    "metalPanelStyle",
    ()=>metalPanelStyle,
    "metalThemeBgStyle",
    ()=>metalThemeBgStyle
]);
const metalThemeBgStyle = {
    backgroundColor: '#1b0e06',
    backgroundImage: `
    linear-gradient(90deg, rgba(46, 23, 7, 0.45) 0%, rgba(20, 10, 3, 0.45) 100%),
    repeating-linear-gradient(90deg, transparent 0px, transparent 150px, rgba(0, 0, 0, 0.35) 150px, rgba(0, 0, 0, 0.35) 154px),
    repeating-linear-gradient(0deg, transparent 0px, transparent 80px, rgba(0, 0, 0, 0.25) 80px, rgba(0, 0, 0, 0.25) 82px),
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 60%),
    radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.04) 0%, transparent 50%),
    repeating-linear-gradient(35deg, rgba(82, 45, 17, 0.03) 0px, rgba(82, 45, 17, 0.03) 2px, transparent 2px, transparent 6px),
    repeating-linear-gradient(-35deg, rgba(82, 45, 17, 0.03) 0px, rgba(82, 45, 17, 0.03) 2px, transparent 2px, transparent 6px),
    linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, transparent 50%, rgba(0, 0, 0, 0.3) 100%)
  `,
    boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.95)'
};
const metalPanelStyle = {
    backgroundColor: '#2a1409',
    backgroundImage: `
    linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 100%),
    radial-gradient(ellipse at 50% 0%, rgba(255, 223, 128, 0.06) 0%, transparent 70%),
    linear-gradient(90deg, rgba(0,0,0,0.1) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.1) 100%)
  `,
    border: '3px solid #4a240f',
    borderTopColor: '#5d3017',
    borderBottomColor: '#301608',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.75)'
};
const metalPanelLightStyle = {
    backgroundColor: '#3b1e0d',
    backgroundImage: `
    linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, transparent 100%),
    linear-gradient(90deg, rgba(0,0,0,0.05) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.05) 100%)
  `,
    border: '2px solid #5d3017',
    borderTopColor: '#6e391b',
    borderBottomColor: '#41200a',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 6px 16px rgba(0, 0, 0, 0.5)'
};
}),
"[project]/components/PulseLoader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PulseLoader",
    ()=>PulseLoader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function PulseLoader({ text = 'Cargando...' }) {
    void text;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col items-center justify-center bg-transparent relative w-full h-full overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute w-80 h-80 rounded-full pointer-events-none",
                style: {
                    background: 'radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(56,189,248,0.14) 38%, rgba(212,175,55,0.08) 62%, transparent 75%)',
                    filter: 'blur(18px)'
                }
            }, void 0, false, {
                fileName: "[project]/components/PulseLoader.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center justify-center w-56 h-56 mb-6",
                style: {
                    perspective: '950px',
                    transformStyle: 'preserve-3d'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-44 h-44 rounded-full pointer-events-none animate-spin opacity-55",
                        style: {
                            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(168,85,247,0.28) 20deg, transparent 45deg, rgba(56,189,248,0.28) 120deg, transparent 150deg, rgba(212,175,55,0.25) 230deg, transparent 265deg, rgba(168,85,247,0.25) 320deg, transparent 360deg)',
                            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, transparent 72%)',
                            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, transparent 72%)',
                            animationDuration: '7s'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-48 h-48 flex items-center justify-center pointer-events-none",
                        style: {
                            transform: 'translateY(52px) rotateX(74deg)',
                            transformStyle: 'preserve-3d'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute w-full h-full rounded-full border-[3px] border-purple-500/70 shadow-[0_0_24px_rgba(168,85,247,0.55)] animate-ping",
                                style: {
                                    animationDuration: '2.2s'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute w-4/5 h-4/5 rounded-full border-[2.5px] border-sky-400/75 shadow-[0_0_20px_rgba(56,189,248,0.55)] animate-ping",
                                style: {
                                    animationDuration: '2.2s',
                                    animationDelay: '0.55s'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute w-3/5 h-3/5 rounded-full border-2 border-amber-400/65 shadow-[0_0_16px_rgba(251,191,36,0.5)] animate-ping",
                                style: {
                                    animationDuration: '2.2s',
                                    animationDelay: '1.1s'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-16 h-16 rounded-full bg-purple-950/30 blur-md animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-40 h-40 flex items-center justify-center pointer-events-none",
                        style: {
                            transform: 'rotateX(52deg) rotateY(35deg)',
                            transformStyle: 'preserve-3d'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full rounded-full border-2 border-purple-400/50 animate-ping",
                            style: {
                                animationDuration: '2.4s',
                                animationDelay: '0.3s'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/PulseLoader.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-36 h-36 pointer-events-none",
                        style: {
                            transform: 'rotateX(66deg) rotateY(22deg)',
                            transformStyle: 'preserve-3d'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full rounded-full border-[3px] border-purple-500/85 border-t-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.65),inset_0_0_14px_rgba(168,85,247,0.4)] animate-spin",
                            style: {
                                animationDuration: '2.6s'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-3 h-3 rounded-full bg-gradient-to-br from-white to-purple-400 shadow-[0_0_14px_#c084fc] -mt-1.5 mx-auto"
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/PulseLoader.tsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-32 h-32 pointer-events-none",
                        style: {
                            transform: 'rotateX(64deg) rotateY(-38deg)',
                            transformStyle: 'preserve-3d'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full rounded-full border-[2.5px] border-sky-400/85 border-b-sky-100 shadow-[0_0_20px_rgba(56,189,248,0.6),inset_0_0_12px_rgba(56,189,248,0.35)] animate-spin",
                            style: {
                                animationDuration: '2.1s',
                                animationDirection: 'reverse'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white to-sky-400 shadow-[0_0_12px_#38bdf8] mx-auto mt-[120px]"
                            }, void 0, false, {
                                fileName: "[project]/components/PulseLoader.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/PulseLoader.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute w-28 h-28 pointer-events-none",
                        style: {
                            transform: 'rotateX(-58deg) rotateY(48deg)',
                            transformStyle: 'preserve-3d'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full rounded-full border-2 border-dashed border-amber-400/80 shadow-[0_0_16px_rgba(212,175,55,0.45)] animate-spin",
                            style: {
                                animationDuration: '3.4s'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/PulseLoader.tsx",
                            lineNumber: 114,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-14 h-14 rounded-full animate-pulse",
                        style: {
                            background: 'radial-gradient(circle at 30% 26%, #ffffff 0%, #f5d0fe 16%, #c084fc 38%, #7e22ce 72%, #3b0764 100%)',
                            boxShadow: '0 14px 34px rgba(147, 51, 234, 0.65), 0 0 32px rgba(168, 85, 247, 0.75), inset -5px -7px 14px rgba(25, 5, 55, 0.65), inset 3px 3px 10px rgba(255, 255, 255, 0.7)'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute top-2 left-3 w-4 h-2.5 rounded-full bg-white/85 blur-[0.5px]",
                            style: {
                                transform: 'rotate(-25deg)'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/PulseLoader.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PulseLoader.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PulseLoader.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PulseLoader.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/dashboard/chess/components/ChessHeaderStats.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChessHeaderStats",
    ()=>ChessHeaderStats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.js [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crown.js [app-ssr] (ecmascript) <export default as Crown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$swords$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Swords$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/swords.js [app-ssr] (ecmascript) <export default as Swords>");
'use client';
;
;
const ChessHeaderStats = ({ user, stats })=>{
    const arenaElo = user?.chess_elo ?? stats.arenaElo;
    const tacticalElo = user?.chess_tactical_elo ?? stats.tacticalElo;
    const rankLabel = arenaElo >= 1600 ? 'CEO' : arenaElo >= 1400 ? 'Manager' : 'Asociado';
    const items = [
        {
            label: 'ELO Táctico',
            value: tacticalElo,
            desc: 'Problemas de táctica',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"],
            color: 'text-[#B45309]',
            bg: 'bg-[#D4AF37]/15'
        },
        {
            label: 'ELO Arena',
            value: arenaElo,
            desc: 'Combate en vivo',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$swords$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Swords$3e$__["Swords"],
            color: 'text-blue-700',
            bg: 'bg-blue-100'
        },
        {
            label: 'Resueltos',
            value: stats.puzzlesSolved,
            desc: 'Módulos completados',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
            color: 'text-emerald-700',
            bg: 'bg-emerald-100'
        },
        {
            label: 'Racha Activa',
            value: stats.puzzlesSolved > 0 ? '5 Días' : '0 Días',
            desc: 'Días entrenando',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"],
            color: 'text-orange-600',
            bg: 'bg-orange-100'
        },
        {
            label: 'Rango',
            value: rankLabel,
            desc: 'Jerarquía Arena',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"],
            color: 'text-[#B45309]',
            bg: 'bg-[#D4AF37]/15'
        },
        {
            label: 'Puntos XP',
            value: stats.puzzlesSolved * 15 + 320,
            desc: 'Experiencia total',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
            color: 'text-sky-700',
            bg: 'bg-sky-100'
        },
        {
            label: 'Win Rate',
            value: stats.puzzlesSolved > 0 ? '58%' : '100%',
            desc: 'Efectividad PvP',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
            color: 'text-rose-700',
            bg: 'bg-rose-100'
        },
        {
            label: 'Precisión',
            value: stats.puzzlesSolved > 0 ? '84%' : '100%',
            desc: 'Acierto inicial',
            Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
            color: 'text-purple-700',
            bg: 'bg-purple-100'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-2 w-full mt-3",
        children: items.map(({ label, value, desc, Icon, color, bg })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-slate-50/90 border border-slate-200 p-2.5 rounded-xl flex flex-col justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-black text-base sm:text-lg text-black leading-none font-mono truncate",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${bg} ${color}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] text-black font-black uppercase tracking-wider leading-tight",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[9.5px] text-slate-700 font-medium leading-tight mt-0.5 truncate",
                                children: desc
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, label, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)))
    }, void 0, false, {
        fileName: "[project]/app/dashboard/chess/components/ChessHeaderStats.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/app/dashboard/chess/chess-trophies.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHESS_TROPHIES",
    ()=>CHESS_TROPHIES
]);
const CHESS_TROPHIES = [
    // Básicos
    {
        title: 'Pensador Táctico',
        desc: 'Resuelve al menos 1 reto de táctica',
        condition: (s)=>s.puzzlesSolved >= 1
    },
    {
        title: 'Superviviente del Reto',
        desc: 'Mantén tu racha activa resolviendo puzzles',
        condition: (s)=>s.puzzlesSolved > 0
    },
    // Hitos de Puzzles Resueltos (15 trofeos)
    {
        title: 'Iniciado en Táctica',
        desc: 'Resuelve 5 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 5
    },
    {
        title: 'Calculador',
        desc: 'Resuelve 10 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 10
    },
    {
        title: 'Vista de Águila',
        desc: 'Resuelve 25 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 25
    },
    {
        title: 'Cazador de Patrones',
        desc: 'Resuelve 50 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 50
    },
    {
        title: 'Mente Analítica',
        desc: 'Resuelve 100 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 100
    },
    {
        title: 'Estratega de Acero',
        desc: 'Resuelve 200 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 200
    },
    {
        title: 'Táctico Experto',
        desc: 'Resuelve 300 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 300
    },
    {
        title: 'Visionario del Tablero',
        desc: 'Resuelve 400 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 400
    },
    {
        title: 'Rey de los Problemas',
        desc: 'Resuelve 500 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 500
    },
    {
        title: 'Computadora Humana',
        desc: 'Resuelve 750 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 750
    },
    {
        title: 'Maestro de la Táctica',
        desc: 'Resuelve 1000 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 1000
    },
    {
        title: 'Táctico Implacable',
        desc: 'Resuelve 1500 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 1500
    },
    {
        title: 'Genio Calculador',
        desc: 'Resuelve 2000 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 2000
    },
    {
        title: 'Oráculo del Tablero',
        desc: 'Resuelve 3000 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 3000
    },
    {
        title: 'Leyenda Táctica',
        desc: 'Resuelve 5000 problemas de táctica',
        condition: (s)=>s.puzzlesSolved >= 5000
    },
    // Hitos de ELO Táctico (25 trofeos)
    {
        title: 'Aspirante Táctico',
        desc: 'Alcanza ELO 900+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 900
    },
    {
        title: 'Estudiante Aplicado',
        desc: 'Alcanza ELO 1000+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1000
    },
    {
        title: 'Táctico Prometedor',
        desc: 'Alcanza ELO 1100+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1100
    },
    {
        title: 'Ojo Entrenado',
        desc: 'Alcanza ELO 1200+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1200
    },
    {
        title: 'Buscador de Mates',
        desc: 'Alcanza ELO 1300+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1300
    },
    {
        title: 'Ajedrecista Sólido',
        desc: 'Alcanza ELO 1400+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1400
    },
    {
        title: 'Peligro en el Tablero',
        desc: 'Alcanza ELO 1500+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1500
    },
    {
        title: 'Jugador de Club',
        desc: 'Alcanza ELO 1600+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1600
    },
    {
        title: 'Francotirador',
        desc: 'Alcanza ELO 1700+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1700
    },
    {
        title: 'Experto en Combinaciones',
        desc: 'Alcanza ELO 1800+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1800
    },
    {
        title: 'Fuerza Mayor',
        desc: 'Alcanza ELO 1900+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 1900
    },
    {
        title: 'Candidato a Maestro',
        desc: 'Alcanza ELO 2000+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2000
    },
    {
        title: 'Mago de las Piezas',
        desc: 'Alcanza ELO 2100+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2100
    },
    {
        title: 'Maestro Nacional (Táctica)',
        desc: 'Alcanza ELO 2200+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2200
    },
    {
        title: 'Maestro FIDE (Táctica)',
        desc: 'Alcanza ELO 2300+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2300
    },
    {
        title: 'Maestro Internacional (Táctica)',
        desc: 'Alcanza ELO 2400+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2400
    },
    {
        title: 'Gran Maestro (Táctica)',
        desc: 'Alcanza ELO 2500+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2500
    },
    {
        title: 'Super Gran Maestro',
        desc: 'Alcanza ELO 2600+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2600
    },
    {
        title: 'Élite Mundial (Táctica)',
        desc: 'Alcanza ELO 2700+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2700
    },
    {
        title: 'Candidato al Título',
        desc: 'Alcanza ELO 2800+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2800
    },
    {
        title: 'Retador del Mundo',
        desc: 'Alcanza ELO 2900+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 2900
    },
    {
        title: 'Campeón Mundial (Táctica)',
        desc: 'Alcanza ELO 3000+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 3000
    },
    {
        title: 'Mente Cuántica',
        desc: 'Alcanza ELO 3100+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 3100
    },
    {
        title: 'Dios de la Táctica',
        desc: 'Alcanza ELO 3200+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 3200
    },
    {
        title: 'Stockfish Humano',
        desc: 'Alcanza ELO 3300+ Táctico',
        condition: (s, u)=>(u?.chess_tactical_elo ?? s.tacticalElo) >= 3300
    },
    // Hitos de ELO Arena (28 trofeos)
    {
        title: 'Gladiador de la Arena',
        desc: 'Juega tu primera partida en la Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) > 1200
    },
    {
        title: 'Aprendiz de Arena',
        desc: 'Alcanza ELO 1000+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1000
    },
    {
        title: 'Combatiente Regular',
        desc: 'Alcanza ELO 1100+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1100
    },
    {
        title: 'Guerrero de la Arena',
        desc: 'Alcanza ELO 1200+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1200
    },
    {
        title: 'Estratega de Batalla',
        desc: 'Alcanza ELO 1300+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1300
    },
    {
        title: 'Maestro del ELO',
        desc: 'Alcanza ELO 1400+ en Arena o 1000+ Táctico',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1400 || (u?.chess_tactical_elo ?? s.tacticalElo) >= 1000
    },
    {
        title: 'Manager de Arena',
        desc: 'Alcanza ELO 1500+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1500
    },
    {
        title: 'Ejecutivo Fuerte',
        desc: 'Alcanza ELO 1600+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1600
    },
    {
        title: 'CEO del Tablero',
        desc: 'Alcanza ELO 1700+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1700
    },
    {
        title: 'Presidente del Club',
        desc: 'Alcanza ELO 1800+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1800
    },
    {
        title: 'Clase A',
        desc: 'Alcanza ELO 1900+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 1900
    },
    {
        title: 'Experto en Arena',
        desc: 'Alcanza ELO 2000+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2000
    },
    {
        title: 'Maestro Nacional',
        desc: 'Alcanza ELO 2100+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2100
    },
    {
        title: 'Rey de la Arena',
        desc: 'Alcanza ELO 2200+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2200
    },
    {
        title: 'Maestro FIDE',
        desc: 'Alcanza ELO 2300+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2300
    },
    {
        title: 'Maestro Internacional',
        desc: 'Alcanza ELO 2400+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2400
    },
    {
        title: 'Gran Maestro',
        desc: 'Alcanza ELO 2500+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2500
    },
    {
        title: 'Emperador del Tablero',
        desc: 'Alcanza ELO 2600+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2600
    },
    {
        title: 'Súper Gran Maestro',
        desc: 'Alcanza ELO 2700+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2700
    },
    {
        title: 'Leyenda del Ajedrez',
        desc: 'Alcanza ELO 2800+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2800
    },
    {
        title: 'Campeón Mundial',
        desc: 'Alcanza ELO 2900+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 2900
    },
    {
        title: 'Entidad Divina',
        desc: 'Alcanza ELO 3000+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3000
    },
    {
        title: 'AlphaZero',
        desc: 'Alcanza ELO 3100+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3100
    },
    {
        title: 'Más Allá del Límite',
        desc: 'Alcanza ELO 3200+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3200
    },
    {
        title: 'Jugador Invencible',
        desc: 'Alcanza ELO 3300+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3300
    },
    {
        title: 'Magnus Carlsen',
        desc: 'Alcanza ELO 3400+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3400
    },
    {
        title: 'Computadora Cuántica',
        desc: 'Alcanza ELO 3500+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3500
    },
    {
        title: 'Ajedrez Resuelto',
        desc: 'Alcanza ELO 3600+ en Arena',
        condition: (s, u)=>(u?.chess_elo ?? s.arenaElo) >= 3600
    },
    // Conceptos y Maestría Específica (30 trofeos condicionados por progresión general)
    {
        title: 'Dominio de la Apertura',
        desc: 'Demuestra control en la fase inicial del juego',
        condition: (s)=>s.puzzlesSolved >= 20
    },
    {
        title: 'Estratega del Medio Juego',
        desc: 'Domina las transiciones y planes complejos',
        condition: (s)=>s.puzzlesSolved >= 40
    },
    {
        title: 'Verdugo del Final',
        desc: 'Convierte ventajas en victorias seguras',
        condition: (s)=>s.puzzlesSolved >= 60
    },
    {
        title: 'Rey del Mate',
        desc: 'Ejecuta mates rápidos y precisos',
        condition: (s)=>s.puzzlesSolved >= 80
    },
    {
        title: 'Defensor de Hierro',
        desc: 'Salva posiciones inferiores',
        condition: (s)=>s.puzzlesSolved >= 120
    },
    {
        title: 'Atacante Feroz',
        desc: 'Lanza ofensivas imparables',
        condition: (s)=>s.puzzlesSolved >= 140
    },
    {
        title: 'Calculador Profundo',
        desc: 'Resuelve puzzles de múltiples jugadas',
        condition: (s)=>s.puzzlesSolved >= 160
    },
    {
        title: 'Dueño del Centro',
        desc: 'Comprende la importancia de las casillas centrales',
        condition: (s)=>s.puzzlesSolved >= 180
    },
    {
        title: 'Desarrollo Rápido',
        desc: 'Optimiza la salida de tus piezas',
        condition: (s)=>s.puzzlesSolved >= 220
    },
    {
        title: 'Seguridad del Rey',
        desc: 'Mantiene al rey a salvo bajo presión',
        condition: (s)=>s.puzzlesSolved >= 240
    },
    {
        title: 'Estructura de Peones',
        desc: 'Maneja las cadenas de peones con maestría',
        condition: (s)=>s.puzzlesSolved >= 260
    },
    {
        title: 'Alfil Bueno',
        desc: 'Aprovecha las diagonales abiertas',
        condition: (s)=>s.puzzlesSolved >= 280
    },
    {
        title: 'Caballo Poderoso',
        desc: 'Utiliza los caballos en puestos avanzados',
        condition: (s)=>s.puzzlesSolved >= 320
    },
    {
        title: 'Torres en 7ma',
        desc: 'Infiltra tus torres en la posición enemiga',
        condition: (s)=>s.puzzlesSolved >= 340
    },
    {
        title: 'Reina Dominante',
        desc: 'Centraliza tu pieza más poderosa',
        condition: (s)=>s.puzzlesSolved >= 360
    },
    {
        title: 'Sacrificio Brillante',
        desc: 'Entrega material por ataque o mate',
        condition: (s)=>s.puzzlesSolved >= 380
    },
    {
        title: 'Clavada Mortal',
        desc: 'Aprovecha las piezas inmovilizadas del rival',
        condition: (s)=>s.puzzlesSolved >= 420
    },
    {
        title: 'Ataque Doble',
        desc: 'Genera amenazas múltiples',
        condition: (s)=>s.puzzlesSolved >= 440
    },
    {
        title: 'Ataque a la Descubierta',
        desc: 'Sorprende con movimientos ocultos',
        condition: (s)=>s.puzzlesSolved >= 460
    },
    {
        title: 'Desviación Táctica',
        desc: 'Aleja a los defensores clave',
        condition: (s)=>s.puzzlesSolved >= 480
    },
    {
        title: 'Atracción Fatal',
        desc: 'Fuerza al rey enemigo a una red de mate',
        condition: (s)=>s.puzzlesSolved >= 520
    },
    {
        title: 'Intercepción',
        desc: 'Corta las líneas de defensa del rival',
        condition: (s)=>s.puzzlesSolved >= 540
    },
    {
        title: 'Eliminación del Defensor',
        desc: 'Destruye a la pieza que protege el objetivo',
        condition: (s)=>s.puzzlesSolved >= 560
    },
    {
        title: 'Bloqueo Estratégico',
        desc: 'Paraliza la posición enemiga',
        condition: (s)=>s.puzzlesSolved >= 580
    },
    {
        title: 'Zugzwang',
        desc: 'Obliga al rival a empeorar su posición',
        condition: (s)=>s.puzzlesSolved >= 620
    },
    {
        title: 'Peón Pasado',
        desc: 'Crea amenazas de promoción decisivas',
        condition: (s)=>s.puzzlesSolved >= 640
    },
    {
        title: 'Rey Activo',
        desc: 'Usa al rey como pieza de ataque en el final',
        condition: (s)=>s.puzzlesSolved >= 660
    },
    {
        title: 'Oposición',
        desc: 'Domina el final de peones ganando la oposición',
        condition: (s)=>s.puzzlesSolved >= 680
    },
    {
        title: 'Triangulación',
        desc: 'Pierde un tiempo para ganar la partida',
        condition: (s)=>s.puzzlesSolved >= 720
    },
    {
        title: 'Fortaleza Inexpugnable',
        desc: 'Construye una defensa que no puede ser rota',
        condition: (s)=>s.puzzlesSolved >= 740
    }
];
}),
"[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChessLeaderboardWidget",
    ()=>ChessLeaderboardWidget,
    "ChessTrophiesWidget",
    ()=>ChessTrophiesWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.js [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$trophies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/chess-trophies.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const ChessLeaderboardWidget = ({ leaderboard })=>{
    const [isExpanded, setIsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const myRankIndex = leaderboard.findIndex((item)=>item.isMe);
    const myEntry = myRankIndex >= 0 ? leaderboard[myRankIndex] : null;
    const myPosition = myRankIndex >= 0 ? `#${myRankIndex + 1}` : '#—';
    const myName = myEntry?.name ? myEntry.name.substring(0, 2).toUpperCase() : 'TÚ';
    const myScore = myEntry?.count ?? '1200 ELO';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_20px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "button",
                tabIndex: 0,
                "aria-expanded": isExpanded,
                onClick: ()=>setIsExpanded((prev)=>!prev),
                onKeyDown: (e)=>{
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsExpanded((prev)=>!prev);
                    }
                },
                className: "flex items-center justify-between gap-2 cursor-pointer select-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                                size: 14,
                                className: "text-[#D4AF37] shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-black uppercase tracking-tight text-sky-950 truncate",
                                style: {
                                    fontSize: '12.5px'
                                },
                                children: "Ranking de la Arena"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono",
                                children: myPosition
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0",
                        "aria-hidden": "true",
                        children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                            lineNumber: 46,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                            lineNumber: 46,
                            columnNumber: 51
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 pt-2.5 border-t border-slate-200/70 space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-medium text-black leading-snug",
                        children: "Tu posición actual según tu ELO en la Arena."
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between p-2.5 rounded-xl border border-sky-200 bg-sky-50/40 text-black font-extrabold",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-black bg-[#D4AF37]/25 text-black",
                                        children: myRankIndex >= 0 ? myRankIndex + 1 : '—'
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-black",
                                        children: [
                                            myName,
                                            " (Tú)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-black text-black",
                                children: myScore
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                lineNumber: 51,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const ChessTrophiesWidget = ({ stats, user })=>{
    const [isExpanded, setIsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const unlockedCount = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$trophies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHESS_TROPHIES"].filter((badge)=>badge.condition(stats, user)).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_20px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "button",
                tabIndex: 0,
                "aria-expanded": isExpanded,
                onClick: ()=>setIsExpanded((prev)=>!prev),
                onKeyDown: (e)=>{
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsExpanded((prev)=>!prev);
                    }
                },
                className: "flex items-center justify-between gap-2 cursor-pointer select-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                size: 14,
                                className: "text-[#D4AF37] shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-black uppercase tracking-tight text-sky-950 truncate",
                                style: {
                                    fontSize: '12.5px'
                                },
                                children: "Trofeos de Ajedrez"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono",
                                children: [
                                    unlockedCount,
                                    "/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$trophies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHESS_TROPHIES"].length
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0",
                        "aria-hidden": "true",
                        children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                            lineNumber: 105,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                            lineNumber: 105,
                            columnNumber: 51
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 pt-2.5 border-t border-slate-200/70 space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-medium text-black leading-snug",
                        children: "Conquista lecciones tácticas y PvP para desbloquear."
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1.5 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$trophies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHESS_TROPHIES"].map((badge, idx)=>{
                            const isUnlocked = badge.condition(stats, user);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex items-center justify-between p-2 rounded-lg border ${isUnlocked ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-black' : 'border-slate-200 bg-white text-black'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                                size: 12,
                                                className: isUnlocked ? 'text-[#D4AF37]' : 'text-black'
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                                lineNumber: 128,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-left min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-black leading-tight truncate",
                                                        children: badge.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[10px] font-semibold text-black mt-0.5 leading-tight",
                                                        children: badge.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                                lineNumber: 129,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                        lineNumber: 127,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] font-black uppercase tracking-widest shrink-0 ml-2",
                                        children: isUnlocked ? '✓' : '🔒'
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                        lineNumber: 134,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, idx, true, {
                                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                                lineNumber: 119,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChessLevelAccordion",
    ()=>ChessLevelAccordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/chess-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/styles.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const ChessLevelAccordion = ({ modules, expandedLevel, setExpandedLevel, userTier, setShowUpgrade })=>{
    const [expandedModules, setExpandedModules] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const toggleModule = (moduleId)=>{
        setExpandedModules((prev)=>({
                ...prev,
                [moduleId]: !prev[moduleId]
            }));
    };
    const calculateProgress = (lessons)=>{
        if (!lessons || lessons.length === 0) return 0;
        const completed = lessons.filter((l)=>l.completed).length;
        return Math.round(completed / lessons.length * 100);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHESS_LEVELS"].map((level)=>{
            const isLevelExpanded = expandedLevel === level.id;
            const levelModules = modules.filter((m)=>m.level === level.id);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                className: "rounded-none overflow-hidden transition-all duration-300 shadow-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        onClick: ()=>setExpandedLevel(isLevelExpanded ? null : level.id),
                        className: "p-6 md:p-8 bg-[#1f0f06] border-b border-[#3c1e0a]/60 flex items-center justify-between cursor-pointer hover:bg-[#2b160b] transition-colors relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-400/5 via-transparent to-transparent pointer-events-none"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                lineNumber: 51,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl md:text-2xl font-black text-black font-serif italic tracking-tight",
                                        children: level.title
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                        lineNumber: 53,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15px] text-black/70 mt-1 max-w-2xl",
                                        children: level.desc
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                lineNumber: 52,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                size: 24,
                                className: `text-black shrink-0 ml-4 transition-transform duration-200 ${isLevelExpanded ? 'rotate-180' : ''}`
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                lineNumber: 56,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                        lineNumber: 47,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    isLevelExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 md:p-6 space-y-6 bg-[#120703]/50",
                        children: levelModules.map((module)=>{
                            const currentProgress = calculateProgress(module.lessons);
                            const isCompleted = currentProgress === 100;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                                className: `rounded-none ${module.locked ? 'opacity-65' : 'hover:border-[#62351b]'} overflow-hidden transition-all duration-300 shadow-none`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>{
                                            if (module.locked) {
                                                setShowUpgrade(true);
                                            } else {
                                                toggleModule(module.id);
                                            }
                                        },
                                        className: "p-5 md:p-6 flex items-start gap-5 border-b border-[#3c1e0a]/60 relative cursor-pointer hover:bg-[#0f172a]/20 transition-all",
                                        children: [
                                            isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/100/5 rounded-full blur-3xl"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                lineNumber: 84,
                                                columnNumber: 27
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-12 h-12 rounded-none bg-gradient-to-br ${module.color} flex items-center justify-center text-slate-900 shadow-none shrink-0 border border-black/30 ${module.locked ? 'grayscale' : ''}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(module.icon, {
                                                    size: 24
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                    lineNumber: 88,
                                                    columnNumber: 27
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                lineNumber: 87,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 relative z-10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between items-start mb-2 flex-wrap gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                className: "text-lg font-bold text-white leading-tight",
                                                                children: module.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                lineNumber: 93,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3",
                                                                children: module.locked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2 text-black font-bold text-[13px] bg-[#221006]/85 border border-[#3c1e0a]/40 px-2 py-1 rounded-none animate-pulse",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                            size: 12,
                                                                            className: "text-[#D4AF37]",
                                                                            fill: "currentColor"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                            lineNumber: 97,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        " Bloqueado"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 96,
                                                                    columnNumber: 33
                                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: `text-[13px] font-bold px-2 py-1 rounded-none border ${isCompleted ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40' : 'text-[#f8fafc] bg-[#0f172a] border-[#334155]'}`,
                                                                            children: [
                                                                                currentProgress,
                                                                                "% Completado"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                            lineNumber: 101,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                            size: 14,
                                                                            className: `text-black transition-transform duration-200 ${expandedModules[module.id] ? 'rotate-180' : ''}`
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                            lineNumber: 104,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                lineNumber: 94,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                        lineNumber: 92,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[15px] text-black mb-3 max-w-2xl leading-relaxed",
                                                        children: module.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                        lineNumber: 112,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    !module.locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-1.5 w-full bg-[#130a04] border border-[#3c1e0a] rounded-none overflow-hidden max-w-xs",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `h-full bg-gradient-to-r ${module.color} transition-all duration-1000`,
                                                            style: {
                                                                width: `${currentProgress}%`
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                            lineNumber: 117,
                                                            columnNumber: 31
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                        lineNumber: 116,
                                                        columnNumber: 29
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                lineNumber: 91,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                        lineNumber: 73,
                                        columnNumber: 23
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    !module.locked && !!expandedModules[module.id] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-[#100501]/75 border-t border-[#3c1e0a]/40 max-h-[350px] overflow-y-auto custom-scrollbar",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                                                children: `
                            .custom-scrollbar::-webkit-scrollbar {
                              width: 6px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-track {
                              background: #100501;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb {
                              background: #3c1e0a;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                              background: #334155;
                            }
                          `
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                lineNumber: 126,
                                                columnNumber: 27
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            module.lessons.map((lesson, idx)=>{
                                                const isLessonLocked = userTier === 'free' && module.id !== 'lvl1-mod1';
                                                const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `flex items-center justify-between p-3 md:px-6 border-b border-[#3c1e0a]/40 transition-colors group rounded-none w-full
                                  ${isLessonLocked ? 'opacity-40 cursor-not-allowed bg-slate-50/20' : 'hover:bg-[#D4AF37]/20/10 cursor-pointer'}`,
                                                    onClick: (e)=>{
                                                        if (isLessonLocked) {
                                                            e.preventDefault();
                                                            setShowUpgrade(true);
                                                        }
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: `w-7 h-7 rounded-none flex items-center justify-center text-[13px] font-bold border transition-colors 
                                    ${lesson.completed ? 'bg-emerald-600 border-emerald-500 text-slate-900 shadow-none' : isLessonLocked ? 'border-slate-800 text-black' : 'bg-transparent border-[#0f172a] text-[#f8fafc]/50 group-hover:border-[#D4AF37]/30 group-hover:text-black'}`,
                                                                    children: lesson.completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                        size: 12,
                                                                        fill: "currentColor"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                        lineNumber: 158,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0)) : isLessonLocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                        size: 10,
                                                                        className: "text-black"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                        lineNumber: 158,
                                                                        columnNumber: 116
                                                                    }, ("TURBOPACK compile-time value", void 0)) : idx + 1
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 155,
                                                                    columnNumber: 35
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: `font-bold text-[15px] ${lesson.completed ? 'text-black line-through decoration-slate-700' : isLessonLocked ? 'text-black' : 'text-[#f8fafc] group-hover:text-white'}`,
                                                                    children: lesson.title
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 160,
                                                                    columnNumber: 35
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 33
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        lesson.completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs text-black/60 font-bold uppercase tracking-wider flex items-center gap-0.5",
                                                                    children: [
                                                                        "⏱️ ",
                                                                        lesson.id.charCodeAt(lesson.id.length - 1) * 7 % 45 + 15,
                                                                        "s"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 167,
                                                                    columnNumber: 37
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-0.5 bg-slate-950/60 px-1.5 py-0.5 rounded-none border border-slate-800/40",
                                                                    children: [
                                                                        1,
                                                                        2,
                                                                        3
                                                                    ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                            size: 10,
                                                                            className: "text-[#D4AF37]",
                                                                            fill: "currentColor"
                                                                        }, star, false, {
                                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                            lineNumber: 172,
                                                                            columnNumber: 41
                                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 170,
                                                                    columnNumber: 37
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                            lineNumber: 166,
                                                            columnNumber: 35
                                                        }, ("TURBOPACK compile-time value", void 0)) : isLessonLocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-1.5 text-black text-[13px] font-black uppercase tracking-widest mr-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                    size: 10
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 178,
                                                                    columnNumber: 37
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                " Locked"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                            lineNumber: 177,
                                                            columnNumber: 35
                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-black text-black/0 group-hover:text-black uppercase tracking-widest transition-colors",
                                                                    children: "Jugar"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 182,
                                                                    columnNumber: 37
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-8 h-8 rounded-none border border-[#3c1e0a] flex items-center justify-center text-[#f8fafc]/50 group-hover:bg-slate-400 group-hover:text-slate-900 group-hover:border-slate-400 transition-all",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                        size: 12,
                                                                        fill: "currentColor"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                        lineNumber: 186,
                                                                        columnNumber: 39
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                                    lineNumber: 185,
                                                                    columnNumber: 37
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                            lineNumber: 181,
                                                            columnNumber: 35
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 31
                                                }, ("TURBOPACK compile-time value", void 0));
                                                return isLessonLocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: content
                                                }, lesson.id, false, {
                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                    lineNumber: 194,
                                                    columnNumber: 31
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `/dashboard/chess/practice?lessonId=${lesson.id}`,
                                                    className: "block w-full",
                                                    children: content
                                                }, lesson.id, false, {
                                                    fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                                    lineNumber: 196,
                                                    columnNumber: 31
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                        lineNumber: 125,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, module.id, true, {
                                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                                lineNumber: 70,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                        lineNumber: 64,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, level.id, true, {
                fileName: "[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx",
                lineNumber: 45,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0));
        })
    }, void 0, false);
};
}),
"[project]/app/dashboard/chess/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChessLobbyPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crown.js [app-ssr] (ecmascript) <export default as Crown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$swords$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Swords$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/swords.js [app-ssr] (ecmascript) <export default as Swords>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain.js [app-ssr] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/chess-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/apiClient.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$useAuthStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/store/useAuthStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/store/uiStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$pro$2f$UpgradeModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/pro/UpgradeModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$PracticeReminderWidget$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/PracticeReminderWidget.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ads$2f$AdBanner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ads/AdBanner.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MiniVortexTransition$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MiniVortexTransition.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/styles.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedMeshBackground$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AnimatedMeshBackground.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PulseLoader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PulseLoader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessHeaderStats$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/components/ChessHeaderStats.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessStatsWidgets$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/components/ChessStatsWidgets.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessLevelAccordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/dashboard/chess/components/ChessLevelAccordion.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const CHESS_ICONS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$swords$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Swords$3e$__["Swords"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"]
];
const COLORS = [
    'from-blue-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-pink-600',
    'from-purple-500 to-violet-600',
    'from-cyan-500 to-blue-600',
    'from-slate-700 to-slate-900'
];
const MODULES_UI_CONFIG = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LOGICAL_MODULES"].map((mod, idx)=>{
    const lessons = mod.lessonIds.map((l_id)=>{
        const base = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$chess$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BASE_MODULES"].find((b)=>b.id === l_id);
        return {
            id: base?.id || l_id,
            title: base?.title || l_id,
            desc: base?.desc || '',
            completed: false
        };
    });
    return {
        id: mod.id,
        title: mod.title,
        desc: mod.desc,
        level: mod.level,
        icon: CHESS_ICONS[idx % CHESS_ICONS.length],
        color: COLORS[idx % COLORS.length],
        locked: idx > 0,
        lessons
    };
});
function ChessLobbyPage() {
    const { user, updateUser } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$useAuthStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthStore"])();
    const { userTier, energy, checkAndResetDailyLimits } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUIStore"])();
    const [modules, setModules] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        tacticalElo: 800,
        arenaElo: 1200,
        puzzlesSolved: 0
    });
    const [leaderboard, setLeaderboard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showUpgrade, setShowUpgrade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [expandedLevel, setExpandedLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        checkAndResetDailyLimits();
    }, [
        checkAndResetDailyLimits
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchCoreData = async ()=>{
            let completedLessons = [];
            let latestTacticalElo = 800;
            let latestArenaElo = 1200;
            try {
                const results = await Promise.allSettled([
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/users/me'),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/chess/progress')
                ]);
                const rejected = results.filter((r)=>r.status === 'rejected');
                if (rejected.length > 0) {
                    const firstRealError = rejected.find((r)=>{
                        const err = r.reason;
                        const isAbort = err?.code === 'ERR_CANCELED' || err?.message === 'canceled' || err?.name === 'AbortError';
                        const is401 = err?.response?.status === 401;
                        return !isAbort && !is401;
                    });
                    if (firstRealError) {
                        throw firstRealError.reason;
                    }
                    return;
                }
                const [userRes, chessRes] = results.map((r)=>r.value);
                latestTacticalElo = userRes.data.chess_tactical_elo ?? 800;
                latestArenaElo = userRes.data.chess_elo ?? 1200;
                updateUser({
                    chess_elo: userRes.data.chess_elo,
                    chess_tactical_elo: userRes.data.chess_tactical_elo
                });
                completedLessons = chessRes.data.completed_lessons || [];
            } catch (e) {
                console.error("⚠️ Error de conexión:", e);
            } finally{
                const dynamicModules = MODULES_UI_CONFIG.map((mod, index)=>{
                    const lessons = mod.lessons.map((lesson)=>{
                        return {
                            id: lesson.id,
                            title: lesson.title,
                            completed: completedLessons.includes(lesson.id)
                        };
                    });
                    const isModuleLocked = userTier === 'free' && index > 0;
                    return {
                        ...mod,
                        locked: isModuleLocked,
                        lessons
                    };
                });
                setModules(dynamicModules);
                setStats({
                    tacticalElo: latestTacticalElo,
                    shadowElo: latestArenaElo,
                    arenaElo: latestArenaElo,
                    puzzlesSolved: completedLessons.length
                });
                setIsLoading(false);
            }
        };
        const fetchLeaderboard = async ()=>{
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/progress/leaderboard');
                setLeaderboard(res.data.leaderboard || []);
            } catch (e) {
                console.warn("No se pudo cargar el leaderboard");
            }
        };
        fetchCoreData();
        fetchLeaderboard();
    }, [
        updateUser,
        userTier
    ]);
    const getChessLeaderboard = ()=>{
        const list = [
            ...leaderboard
        ];
        const myArenaElo = user?.chess_elo ?? stats.arenaElo;
        if (!list.some((item)=>item.isMe)) {
            list.push({
                rank: '-',
                alias: user?.username || 'Tú',
                xp: myArenaElo - 800,
                isMe: true
            });
        }
        return list.filter((item)=>{
            const name = item.alias?.toLowerCase() || '';
            return name !== 'diana' && name !== 'dina';
        }).sort((a, b)=>b.xp - a.xp).map((item, idx)=>({
                rank: item.rank === '-' ? '-' : idx + 1,
                name: item.alias,
                count: `${800 + Math.round(item.xp || 0)} ELO`,
                isMe: item.isMe
            }));
    };
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalThemeBgStyle"],
            className: "wood-theme-bg min-h-screen flex flex-col items-center justify-center text-[#D4AF37] rounded-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PulseLoader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PulseLoader"], {}, void 0, false, {
                fileName: "[project]/app/dashboard/chess/page.tsx",
                lineNumber: 181,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/dashboard/chess/page.tsx",
            lineNumber: 180,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MiniVortexTransition$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalThemeBgStyle"],
            className: "wood-theme-bg min-h-screen text-[#f8fafc] font-sans pb-20 rounded-none relative overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedMeshBackground$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    className: "absolute inset-0 z-0 opacity-40 mix-blend-screen"
                }, void 0, false, {
                    fileName: "[project]/app/dashboard/chess/page.tsx",
                    lineNumber: 189,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-full mx-auto flex flex-col xl:flex-row gap-6 pt-6 px-4 relative z-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden xl:block w-[160px] shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-20 flex justify-center w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ads$2f$AdBanner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AdBanner"], {
                                    slot: "1234567890",
                                    style: {
                                        display: 'inline-block',
                                        width: '160px',
                                        height: '600px'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                    lineNumber: 197,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/page.tsx",
                            lineNumber: 195,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                                    className: "relative border-b-4 border-[#020617] pb-12 pt-8 px-6 overflow-hidden rounded-none",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-400/5 via-transparent to-transparent"
                                        }, void 0, false, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 206,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "max-w-5xl mx-auto relative z-10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between mb-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/dashboard",
                                                            className: "inline-flex items-center gap-2 text-[#f8fafc] hover:text-slate-900 transition-colors font-bold text-base bg-[#0f172a] px-4 py-2 rounded-none border border-[#334155] hover:bg-[#1e293b]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                                    size: 16
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 210,
                                                                    columnNumber: 19
                                                                }, this),
                                                                " Volver al LMS"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 209,
                                                            columnNumber: 17
                                                        }, this),
                                                        userTier === 'free' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative w-16 h-5 bg-slate-50 rounded-[4px] border border-slate-700 p-0.5 flex items-center shadow-[inset_0_1.5px_4px_rgba(0,0,0,0.8)] overflow-hidden",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: `h-full rounded-[2px] transition-all duration-500 ${energy > 50 ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : energy > 20 ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-gradient-to-r from-rose-600 to-rose-400 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]'}`,
                                                                            style: {
                                                                                width: `${energy}%`
                                                                            }
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 215,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "absolute inset-0 flex items-center justify-center text-xs font-black text-slate-900 font-mono leading-none tracking-wider drop-shadow-[0_1.5px_2px_rgba(0,0,0,1)]",
                                                                            children: [
                                                                                energy,
                                                                                "%"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 225,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 214,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-[3px] h-2.5 bg-slate-700 rounded-r-[2px] -ml-[1px] shadow-none shrink-0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 229,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 213,
                                                            columnNumber: 19
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs font-black uppercase tracking-wider text-emerald-400",
                                                            children: "Energía Ilimitada"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 232,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 208,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col gap-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col md:flex-row justify-between items-start md:items-end gap-6",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-3 mb-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "px-3 py-1 rounded-none bg-amber-950/60 text-amber-400 border border-amber-800/40 text-[13px] font-black uppercase tracking-widest flex items-center gap-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"], {
                                                                                    size: 12
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                    lineNumber: 241,
                                                                                    columnNumber: 25
                                                                                }, this),
                                                                                " Titanium Chess Academy"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 240,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 239,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                        className: "text-4xl md:text-5xl font-black text-white tracking-tight mb-2 drop-shadow-none",
                                                                        children: "Escuela de Ajedrez"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 244,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-black max-w-2xl text-base md:text-base leading-relaxed",
                                                                        children: 'El ajedrez no se trata de mover piezas, se trata de reconocer patrones. Completa estos módulos para desarrollar tu "ojo táctico".'
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 247,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 238,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 237,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessHeaderStats$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChessHeaderStats"], {
                                                            user: user,
                                                            stats: stats
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 254,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 236,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 207,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                    lineNumber: 205,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-5xl mx-auto px-6 -mt-8 relative z-20 space-y-8 w-full",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/dashboard/chess/practice?lessonId=daily-puzzle",
                                            className: "block",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                                                className: "p-1 rounded-none shadow-2xl group cursor-pointer hover:border-[#62351b] transition-all",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-[#170902]/60 backdrop-blur-sm rounded-none p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute right-0 top-0 w-64 h-64 bg-[#D4AF37]/20/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 266,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-5 relative z-10",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-16 h-16 rounded-none bg-[#0f172a] border border-[#334155] flex items-center justify-center text-amber-400 shadow-none group-hover:scale-115 group-hover:rotate-3 transition-transform duration-300",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                        size: 32,
                                                                        fill: "currentColor"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 270,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 269,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "text-xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors",
                                                                            children: "Reto Diario: Entrenamiento de Élite"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 273,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-base text-black",
                                                                            children: "Resuelve el problema de hoy para mantener tu racha."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 274,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-2 mt-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[13px] bg-red-950/60 text-red-400 px-2 py-0.5 rounded-none border border-red-800/40 font-bold",
                                                                                    children: "DIFÍCIL"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                    lineNumber: 276,
                                                                                    columnNumber: 25
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[13px] bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded-none border border-emerald-800/40 font-bold",
                                                                                    children: "+25 XP"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                    lineNumber: 277,
                                                                                    columnNumber: 25
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                            lineNumber: 275,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 272,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 268,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative z-10 bg-[#f8fafc] text-[#1e130c] px-6 py-3 rounded-none font-black text-base hover:bg-[#fbf8f0] transition-colors flex items-center gap-2 shadow-none w-full md:w-auto justify-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                    size: 16,
                                                                    fill: "currentColor"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                    lineNumber: 283,
                                                                    columnNumber: 21
                                                                }, this),
                                                                " RESOLVER AHORA"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                lineNumber: 264,
                                                columnNumber: 15
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 263,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/dashboard/chess/vs-ai",
                                                    className: "block",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                                                        className: "p-6 rounded-none shadow-xl hover:border-[#62351b] hover:scale-[1.01] transition-all duration-300 group cursor-pointer relative overflow-hidden h-full flex flex-col justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute right-0 top-0 w-32 h-32 bg-[#D4AF37]/20/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 293,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-3 mb-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "w-12 h-12 bg-[#0f172a] text-amber-400 rounded-none border border-[#334155] flex items-center justify-center",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                                                    size: 24
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                    lineNumber: 297,
                                                                                    columnNumber: 25
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                lineNumber: 296,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-[13px] font-black uppercase tracking-wider text-amber-400",
                                                                                children: "Cognitive Engine"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                lineNumber: 299,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 295,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors",
                                                                        children: "Jugar contra el Simulador"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 301,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-base text-black mb-6",
                                                                        children: "Pon a prueba tu pensamiento estratégico en tiempo real contra el Simulador con 3 niveles ejecutivos: Principiante, Manager y CEO."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 302,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 294,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2 text-amber-400 text-[15px] font-black uppercase tracking-widest mt-auto",
                                                                children: [
                                                                    "ENTRAR AL LAB ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                        size: 16,
                                                                        className: "group-hover:translate-x-1 transition-transform"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 305,
                                                                        columnNumber: 35
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 304,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                        lineNumber: 292,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 291,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/dashboard/chess/arena",
                                                    className: "block",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$styles$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["metalPanelStyle"],
                                                        className: "p-6 rounded-none shadow-xl hover:border-[#62351b] hover:scale-[1.01] transition-all duration-300 group cursor-pointer relative overflow-hidden h-full flex flex-col justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute right-0 top-0 w-32 h-32 bg-[#D4AF37]/20/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 312,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-3 mb-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "w-12 h-12 bg-[#0f172a] text-amber-400 rounded-none border border-[#334155] flex items-center justify-center",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$swords$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Swords$3e$__["Swords"], {
                                                                                    size: 24
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                    lineNumber: 316,
                                                                                    columnNumber: 25
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                lineNumber: 315,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-[13px] font-black uppercase tracking-wider text-amber-400",
                                                                                children: "Matchmaking Realtime"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                                lineNumber: 318,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 314,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors",
                                                                        children: "Arena PvP (Multijugador)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 320,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-base text-black mb-6",
                                                                        children: "Enfréntate en vivo a otros estudiantes de la academia. Control de tiempo Bullet, Blitz y Rapid con emparejamiento por ELO."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 321,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 313,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2 text-amber-400 text-[15px] font-black uppercase tracking-widest mt-auto",
                                                                children: [
                                                                    "ENTRAR A LA ARENA ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                        size: 16,
                                                                        className: "group-hover:translate-x-1 transition-transform"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                        lineNumber: 324,
                                                                        columnNumber: 39
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                                                lineNumber: 323,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 310,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 290,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$PracticeReminderWidget$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    themeColor: "wood"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 332,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessStatsWidgets$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChessLeaderboardWidget"], {
                                                    leaderboard: getChessLeaderboard()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 333,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessStatsWidgets$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChessTrophiesWidget"], {
                                                    stats: stats,
                                                    user: user
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 334,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 331,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-amber-900/30 pb-4",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-xl font-bold font-serif italic text-white",
                                                            children: "Ruta del Aprendizaje"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                                            lineNumber: 341,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/chess/page.tsx",
                                                        lineNumber: 340,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 339,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$dashboard$2f$chess$2f$components$2f$ChessLevelAccordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChessLevelAccordion"], {
                                                    modules: modules,
                                                    expandedLevel: expandedLevel,
                                                    setExpandedLevel: setExpandedLevel,
                                                    userTier: userTier,
                                                    setShowUpgrade: setShowUpgrade
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                                    lineNumber: 345,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/dashboard/chess/page.tsx",
                                            lineNumber: 338,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                    lineNumber: 260,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/dashboard/chess/page.tsx",
                            lineNumber: 202,
                            columnNumber: 9
                        }, this),
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden xl:block w-[160px] shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-20 flex justify-center w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ads$2f$AdBanner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AdBanner"], {
                                    slot: "0987654321",
                                    style: {
                                        display: 'inline-block',
                                        width: '160px',
                                        height: '600px'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/chess/page.tsx",
                                    lineNumber: 360,
                                    columnNumber: 14
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/chess/page.tsx",
                                lineNumber: 359,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/chess/page.tsx",
                            lineNumber: 358,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/dashboard/chess/page.tsx",
                    lineNumber: 192,
                    columnNumber: 7
                }, this),
                showUpgrade && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$pro$2f$UpgradeModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["UpgradeModal"], {
                    onClose: ()=>setShowUpgrade(false)
                }, void 0, false, {
                    fileName: "[project]/app/dashboard/chess/page.tsx",
                    lineNumber: 366,
                    columnNumber: 23
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/dashboard/chess/page.tsx",
            lineNumber: 188,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/dashboard/chess/page.tsx",
        lineNumber: 187,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_3aeedcbb._.js.map