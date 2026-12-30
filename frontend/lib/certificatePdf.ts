import { generateQrMatrix } from './qrCode';

export interface CertificatePdfInput {
  studentName: string;
  title: string;
  subtitleLabel: string;
  achievementPhrase: string;
  scoreLabel: string;
  score: string;
  cefr: string;
  xpEarned: number;
  issuedDate: string;
  certHash: string;
  verifyUrl?: string;
}

export type CertificateExportFormat = 'pdf' | 'png';

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawWrappedCenterText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, startY + idx * lineHeight);
  });

  return startY + lines.length * lineHeight;
}

function wrapTextAllowCharBreak(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  const pushToken = (token: string) => {
    if (ctx.measureText(token).width <= maxWidth) {
      if (!current) {
        current = token;
      } else {
        const test = `${current} ${token}`;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          lines.push(current);
          current = token;
        }
      }
      return;
    }

    if (current) {
      lines.push(current);
      current = '';
    }
    let chunk = '';
    for (const ch of token) {
      const next = chunk + ch;
      if (ctx.measureText(next).width > maxWidth && chunk) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = next;
      }
    }
    if (chunk) current = chunk;
  };

  for (const w of words) pushToken(w);
  if (current) lines.push(current);
  return lines;
}

function drawAdaptiveStudentName(
  ctx: CanvasRenderingContext2D,
  name: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  maxTotalHeight: number
): number {
  const sizes = [54, 48, 42, 36, 30, 26, 22];
  let chosenSize = sizes[sizes.length - 1];
  let chosenLines: string[] = [];

  for (const size of sizes) {
    ctx.font = `900 ${size}px Georgia, serif`;
    const wrapped = wrapTextAllowCharBreak(ctx, name, maxWidth);
    const lh = Math.round(size * 1.12);
    if (wrapped.length * lh <= maxTotalHeight && wrapped.length <= 2) {
      chosenSize = size;
      chosenLines = wrapped;
      break;
    }
    chosenSize = size;
    chosenLines = wrapped;
  }

  ctx.font = `900 ${chosenSize}px Georgia, serif`;
  const lineHeight = Math.round(chosenSize * 1.12);
  chosenLines.forEach((line, idx) => {
    ctx.fillText(line, centerX, startY + idx * lineHeight);
  });

  return startY + chosenLines.length * lineHeight;
}

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function base64ToUint8Array(base64: string): Uint8Array {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpeg(jpegBytes: Uint8Array, imgW: number, imgH: number): Blob {
  const pageW = Math.round(imgW / 2);
  const pageH = Math.round(imgH / 2);
  const enc = new TextEncoder();

  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  const obj1 = enc.encode('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  const obj2 = enc.encode('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  const obj3 = enc.encode(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );
  const obj4Head = enc.encode(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  const obj4Tail = enc.encode('\nendstream\nendobj\n');
  const obj5 = enc.encode(
    `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
  );

  const header = enc.encode('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const offsets: number[] = [0];
  let cursor = header.length;

  offsets.push(cursor);
  cursor += obj1.length;

  offsets.push(cursor);
  cursor += obj2.length;

  offsets.push(cursor);
  cursor += obj3.length;

  offsets.push(cursor);
  cursor += obj4Head.length + jpegBytes.length + obj4Tail.length;

  offsets.push(cursor);
  cursor += obj5.length;

  const xrefOffset = cursor;
  const xrefLines = ['xref\n0 6\n0000000000 65535 f \n'];
  for (let i = 1; i <= 5; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  const xrefBytes = enc.encode(xrefLines.join('') + trailer);

  const chunks: Uint8Array[] = [
    header,
    obj1,
    obj2,
    obj3,
    obj4Head,
    jpegBytes,
    obj4Tail,
    obj5,
    xrefBytes,
  ];
  const totalBytes = chunks.reduce((acc, c) => acc + c.length, 0);
  const mergedBuffer = new ArrayBuffer(totalBytes);
  const mergedView = new Uint8Array(mergedBuffer);
  let writePos = 0;
  for (const chunk of chunks) {
    mergedView.set(chunk, writePos);
    writePos += chunk.length;
  }
  return new Blob([mergedBuffer], { type: 'application/pdf' });
}

async function renderLandscapeCertificateCanvas(data: CertificatePdfInput): Promise<HTMLCanvasElement> {
  const W = 1600;
  const H = 1100;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas no disponible');

  const logo = await loadLogoImage('/onixlingo-logo.png?v=2');

  // Fondo exterior blanco
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Marco exterior dorado degradado (esquinas cuadradas rectangulares)
  const borderGrad = ctx.createLinearGradient(24, 24, W - 24, H - 24);
  borderGrad.addColorStop(0, '#D4AF37');
  borderGrad.addColorStop(0.5, '#9A7400');
  borderGrad.addColorStop(1, '#EAB308');
  ctx.fillStyle = borderGrad;
  ctx.fillRect(24, 24, W - 48, H - 48);

  // Papel marfil interior (esquinas cuadradas rectangulares)
  ctx.save();
  ctx.beginPath();
  ctx.rect(32, 32, W - 64, H - 64);
  ctx.clip();

  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(32, 32, W - 64, H - 64);

  // Resplandor radial sutil
  const radial = ctx.createRadialGradient(W / 2, 140, 30, W / 2, 220, 820);
  radial.addColorStop(0, 'rgba(212, 175, 55, 0.14)');
  radial.addColorStop(1, 'rgba(255, 253, 247, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(32, 32, W - 64, H - 64);

  // Trama diagonal sutil
  ctx.strokeStyle = 'rgba(180, 134, 11, 0.03)';
  ctx.lineWidth = 2;
  for (let d = -H; d < W + H; d += 28) {
    ctx.beginPath();
    ctx.moveTo(d, 32);
    ctx.lineTo(d - H, H - 32);
    ctx.stroke();
  }

  // Banda superior ejecutiva clara (horizontal)
  const bannerGrad = ctx.createLinearGradient(32, 32, W - 32, 144);
  bannerGrad.addColorStop(0, 'rgba(254, 243, 199, 0.96)');
  bannerGrad.addColorStop(0.5, '#FFF6D6');
  bannerGrad.addColorStop(1, 'rgba(254, 243, 199, 0.96)');
  ctx.fillStyle = bannerGrad;
  ctx.fillRect(32, 32, W - 64, 112);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(32, 144);
  ctx.lineTo(W - 32, 144);
  ctx.stroke();

  // Logo superior izquierdo
  if (logo) {
    ctx.drawImage(logo, 76, 52, 68, 68);
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#7A5900';
  ctx.font = '900 24px sans-serif';
  ctx.fillText('ONIXLINGO ACADEMIC BOARD', 164, 83);

  ctx.fillStyle = '#000000';
  ctx.font = '700 17px monospace';
  ctx.fillText('CONSTANCIA DE EVALUACIÓN', 164, 112);

  // Píldora Folio arriba a la derecha (rectangular con espacio holgado)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(W - 376, 62, 304, 48);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(W - 376, 62, 304, 48);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#000000';
  ctx.font = '900 20px monospace';
  ctx.fillText(data.certHash, W - 224, 94);

  ctx.restore();

  // Marco interior horizontal ornamental (rectangular 90°)
  const innerX = 70;
  const innerY = 176;
  const innerW = W - 140;
  const innerH = H - 236;

  ctx.strokeStyle = 'rgba(184, 134, 11, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(innerX, innerY, innerW, innerH);

  // 4 esquineros dorados
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 4;
  const cLen = 30;
  const pad = 20;
  ctx.beginPath();
  ctx.moveTo(innerX + pad, innerY + pad + cLen);
  ctx.lineTo(innerX + pad, innerY + pad);
  ctx.lineTo(innerX + pad + cLen, innerY + pad);
  ctx.moveTo(innerX + innerW - pad - cLen, innerY + pad);
  ctx.lineTo(innerX + innerW - pad, innerY + pad);
  ctx.lineTo(innerX + innerW - pad, innerY + pad + cLen);
  ctx.moveTo(innerX + pad, innerY + innerH - pad - cLen);
  ctx.lineTo(innerX + pad, innerY + innerH - pad);
  ctx.lineTo(innerX + pad + cLen, innerY + innerH - pad);
  ctx.moveTo(innerX + innerW - pad - cLen, innerY + innerH - pad);
  ctx.lineTo(innerX + innerW - pad, innerY + innerH - pad);
  ctx.lineTo(innerX + innerW - pad, innerY + innerH - pad - cLen);
  ctx.stroke();

  // Marca de agua central del logo OnixLingo
  if (logo) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.drawImage(logo, W / 2 - 205, innerY + innerH / 2 - 205, 410, 410);
    ctx.restore();
  }

  // Contenido horizontal centrado
  const cx = W / 2;
  let y = innerY + 66;

  // Subtítulo con líneas laterales
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 380, y - 8);
  ctx.lineTo(cx - 245, y - 8);
  ctx.moveTo(cx + 245, y - 8);
  ctx.lineTo(cx + 380, y - 8);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#8A6500';
  ctx.font = '900 22px sans-serif';
  ctx.fillText(data.subtitleLabel.toUpperCase(), cx, y);

  y += 48;
  ctx.fillStyle = '#000000';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('Se otorga el presente reconocimiento oficial a', cx, y);

  y += 68;
  ctx.fillStyle = '#000000';
  y = drawAdaptiveStudentName(ctx, data.studentName, cx, y, 1220, 108);

  // Divisor con rombo dorado
  y += 2;
  ctx.strokeStyle = 'rgba(184, 134, 11, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 320, y);
  ctx.lineTo(cx - 22, y);
  ctx.moveTo(cx + 22, y);
  ctx.lineTo(cx + 320, y);
  ctx.stroke();
  ctx.fillStyle = '#9A7400';
  ctx.font = '700 22px sans-serif';
  ctx.fillText('◆', cx, y + 7);

  y += 46;
  ctx.fillStyle = '#000000';
  ctx.font = '600 25px sans-serif';
  y = drawWrappedCenterText(ctx, data.achievementPhrase, cx, y, 1180, 34);

  // Placa del título (rectangular con autoajuste para títulos largos)
  y += 20;
  const upperTitle = data.title.toUpperCase();
  let titleFontSize = 28;
  for (const sz of [28, 25, 22, 19]) {
    ctx.font = `900 ${sz}px sans-serif`;
    titleFontSize = sz;
    if (ctx.measureText(upperTitle).width <= 1040) break;
  }
  const titleWidth = Math.min(1160, Math.max(540, ctx.measureText(upperTitle).width + 100));
  const plaqueGrad = ctx.createLinearGradient(cx - titleWidth / 2, y, cx + titleWidth / 2, y);
  plaqueGrad.addColorStop(0, 'rgba(254, 243, 199, 0.85)');
  plaqueGrad.addColorStop(0.5, '#FFF6D6');
  plaqueGrad.addColorStop(1, 'rgba(254, 243, 199, 0.85)');
  ctx.fillStyle = plaqueGrad;
  ctx.fillRect(cx - titleWidth / 2, y, titleWidth, 64);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - titleWidth / 2, y, titleWidth, 64);

  ctx.fillStyle = '#000000';
  ctx.fillText(upperTitle, cx, y + Math.round(32 + titleFontSize * 0.35));

  // 3 tarjetas métricas horizontales (rectangulares, ~15% más grande rango/mérito, etiquetas negras)
  y += 98;
  const boxW = 340;
  const boxH = 112;
  const gap = 36;
  const startX = cx - (boxW * 3 + gap * 2) / 2;

  const cards = [
    { label: data.scoreLabel.toUpperCase(), val: data.score, color: '#8A6500' },
    { label: 'RANGO MCER', val: data.cefr, color: '#000000' },
    { label: 'MÉRITO XP', val: `+${data.xpEarned}`, color: '#065F46' },
  ];

  cards.forEach((card, i) => {
    const bx = startX + i * (boxW + gap);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fillRect(bx, y, boxW, boxH);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, y, boxW, boxH);

    ctx.fillStyle = '#000000';
    ctx.font = '900 20px sans-serif';
    ctx.fillText(card.label, bx + boxW / 2, y + 38);

    ctx.fillStyle = card.color;
    ctx.font = '900 42px monospace';
    ctx.fillText(card.val, bx + boxW / 2, y + 88);
  });

  // Pie de firmas, QR de verificación, sello y fecha
  const footerY = innerY + innerH - 160;
  ctx.strokeStyle = 'rgba(184, 134, 11, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(innerX + 54, footerY);
  ctx.lineTo(innerX + innerW - 54, footerY);
  ctx.stroke();

  // Izquierda: QR real escaneable + fecha y folio permanente
  const qrTarget = data.verifyUrl || `https://onixlingo.onixu.company/verify/${encodeURIComponent(data.certHash)}`;
  const qrMatrix = generateQrMatrix(qrTarget);
  const qrSize = 112;
  const qrQuiet = 2;
  const qrTotalModules = qrMatrix.length + qrQuiet * 2;
  const cell = qrSize / qrTotalModules;
  const qrX = innerX + 58;
  const qrY = footerY + 22;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX, qrY, qrSize, qrSize);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = '#0F172A';
  for (let r = 0; r < qrMatrix.length; r++) {
    for (let c = 0; c < qrMatrix[r].length; c++) {
      if (qrMatrix[r][c]) {
        ctx.fillRect(
          qrX + (c + qrQuiet) * cell,
          qrY + (r + qrQuiet) * cell,
          Math.ceil(cell),
          Math.ceil(cell)
        );
      }
    }
  }

  const metaX = qrX + qrSize + 22;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#000000';
  ctx.font = '900 15px sans-serif';
  ctx.fillText('FECHA DE EMISIÓN', metaX, footerY + 42);

  ctx.fillStyle = '#000000';
  ctx.font = '700 21px monospace';
  ctx.fillText(data.issuedDate, metaX, footerY + 70);

  ctx.fillStyle = '#000000';
  ctx.font = '700 17px monospace';
  ctx.fillText(`Folio: ${data.certHash}`, metaX, footerY + 99);

  ctx.fillStyle = '#8A6500';
  ctx.font = '800 13px sans-serif';
  ctx.fillText('ESCANEA QR PARA VERIFICAR', metaX, footerY + 126);

  // Derecha: bloque organizado con leyenda de registro digital + sello dorado oficial
  const sealCenterX = innerX + innerW - 118;
  const sealCenterY = footerY + 78;

  ctx.textAlign = 'right';
  ctx.fillStyle = '#000000';
  ctx.font = '900 17px sans-serif';
  ctx.fillText('REGISTRO DIGITAL VERIFICABLE', sealCenterX - 74, footerY + 66);

  ctx.fillStyle = '#000000';
  ctx.font = '700 14px monospace';
  ctx.fillText('Validación criptográfica OnixLingo', sealCenterX - 74, footerY + 92);

  ctx.save();
  ctx.translate(sealCenterX, sealCenterY);
  ctx.rotate((-6 * Math.PI) / 180);

  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  const sealGrad = ctx.createLinearGradient(-52, -52, 52, 52);
  sealGrad.addColorStop(0, '#FEF3C7');
  sealGrad.addColorStop(1, '#FDE68A');
  ctx.fillStyle = sealGrad;
  ctx.fill();

  ctx.setLineDash([7, 5]);
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(154, 116, 0, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A5900';
  ctx.font = '900 12px sans-serif';
  ctx.fillText('VERIFICADO', 0, 5);
  ctx.restore();

  return canvas;
}

async function downloadCanvasAsPdf(canvas: HTMLCanvasElement, filename: string): Promise<void> {
  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const base64Part = jpegDataUrl.split(',')[1] || '';
  const jpegBytes = base64ToUint8Array(base64Part);
  const pdfBlob = buildPdfFromJpeg(jpegBytes, canvas.width, canvas.height);

  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export interface SessionReportPdfInput {
  lessonTitle: string;
  studentName: string;
  stageLabel: string;
  accuracy: number;
  correctAnswers: number;
  totalQuestionsAnswered: number;
  xpAccumulated: number;
  elapsedTime: string;
  focusArea?: string;
  recommendation?: string;
}

export async function downloadSessionReportPdf(data: SessionReportPdfInput): Promise<void> {
  const W = 1280;
  const H = 880;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas no disponible');

  const logo = await loadLogoImage('/onixlingo-logo.png?v=2');

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Encabezado limpio
  ctx.fillStyle = '#EFF6FF';
  ctx.fillRect(26, 26, W - 52, 118);
  ctx.strokeStyle = '#BFDBFE';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(26, 144);
  ctx.lineTo(W - 26, 144);
  ctx.stroke();

  if (logo) {
    ctx.drawImage(logo, 56, 52, 62, 62);
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#1D4ED8';
  ctx.font = '800 16px sans-serif';
  ctx.fillText('ONIXLINGO PRO · REPORTE DE SESIÓN EN VIVO', logo ? 136 : 56, 76);

  ctx.fillStyle = '#0F172A';
  ctx.font = '900 28px sans-serif';
  ctx.fillText((data.lessonTitle || 'Lección OnixLingo').slice(0, 52), logo ? 136 : 56, 114);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 16px sans-serif';
  ctx.fillText(new Date().toLocaleDateString('es-MX'), W - 56, 78);
  ctx.font = '700 15px sans-serif';
  ctx.fillText(`Estudiante: ${data.studentName || 'Estudiante'}`, W - 56, 108);

  // Tarjetas métricas (4 columnas)
  const cards = [
    { label: 'PRECISIÓN ACTUAL', value: `${data.accuracy}%`, accent: '#047857' },
    { label: 'ACIERTOS', value: `${data.correctAnswers} / ${data.totalQuestionsAnswered}`, accent: '#1D4ED8' },
    { label: 'MÉRITO XP', value: `+${data.xpAccumulated} XP`, accent: '#B45309' },
    { label: 'TIEMPO ACTIVO', value: data.elapsedTime || '0:00', accent: '#0F172A' },
  ];
  const cardW = 274;
  const cardH = 148;
  const gap = 24;
  const startX = (W - (cardW * 4 + gap * 3)) / 2;
  const cardY = 200;

  cards.forEach((c, idx) => {
    const x = startX + idx * (cardW + gap);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(x, cardY, cardW, cardH);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, cardY, cardW, cardH);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 14px sans-serif';
    ctx.fillText(c.label, x + cardW / 2, cardY + 46);

    ctx.fillStyle = c.accent;
    ctx.font = '900 40px sans-serif';
    ctx.fillText(c.value, x + cardW / 2, cardY + 106);
  });

  // Progreso de fase y enfoque
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(startX, 396, W - startX * 2, 300);
  ctx.strokeStyle = '#CBD5E1';
  ctx.strokeRect(startX, 396, W - startX * 2, 300);

  ctx.fillStyle = '#0F172A';
  ctx.font = '900 20px sans-serif';
  ctx.fillText(`Etapa actual: ${data.stageLabel}`, startX + 32, 452);

  ctx.font = '700 18px sans-serif';
  ctx.fillText(`Área prioritaria: ${data.focusArea || 'Desempeño equilibrado hasta el momento'}`, startX + 32, 514);
  ctx.fillText(`Recomendación: ${data.recommendation || 'Continúa avanzando manteniendo tu precisión.'}`, startX + 32, 574);

  ctx.fillStyle = '#475569';
  ctx.font = '600 15px sans-serif';
  ctx.fillText('Documento generado localmente desde Configuración PRO · OnixLingo', startX + 32, 654);

  const safeTitle = (data.lessonTitle || 'Sesion').replace(/[^a-zA-Z0-9_-]+/g, '_');
  await downloadCanvasAsPdf(canvas, `Reporte_PRO_${safeTitle}.pdf`);
}

export async function downloadCertificate(
  data: CertificatePdfInput,
  format: CertificateExportFormat
): Promise<void> {
  const canvas = await renderLandscapeCertificateCanvas(data);
  const safeBaseName = `Certificado_${data.title.replace(/\s+/g, '_')}_${data.studentName.replace(/\s+/g, '_')}`;

  if (format === 'png') {
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('No se pudo exportar PNG'))),
        'image/png'
      );
    });
    const url = URL.createObjectURL(pngBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${safeBaseName}.png`;
    link.click();
    URL.revokeObjectURL(url);
    return;
  }

  await downloadCanvasAsPdf(canvas, `${safeBaseName}.pdf`);
}
