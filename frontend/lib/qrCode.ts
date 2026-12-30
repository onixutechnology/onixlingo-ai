// Pure TypeScript ISO/IEC 18004 QR Code Matrix Generator (Byte Mode, Error Correction M, Versions 1–8)

interface QrVersionSpec {
  version: number;
  size: number;
  totalDataCodewords: number;
  ecPerBlock: number;
  blocks: number[]; // length = number of blocks, value = data codewords in block
  remainderBits: number;
  alignCoords: number[];
}

// ISO/IEC 18004 EC Level M specifications for Versions 1 to 8 (up to 152 UTF-8 bytes)
const QR_VERSIONS_M: QrVersionSpec[] = [
  { version: 1, size: 21, totalDataCodewords: 16, ecPerBlock: 10, blocks: [16], remainderBits: 0, alignCoords: [] },
  { version: 2, size: 25, totalDataCodewords: 28, ecPerBlock: 16, blocks: [28], remainderBits: 7, alignCoords: [6, 18] },
  { version: 3, size: 29, totalDataCodewords: 44, ecPerBlock: 26, blocks: [44], remainderBits: 7, alignCoords: [6, 22] },
  { version: 4, size: 33, totalDataCodewords: 64, ecPerBlock: 18, blocks: [32, 32], remainderBits: 7, alignCoords: [6, 26] },
  { version: 5, size: 37, totalDataCodewords: 86, ecPerBlock: 24, blocks: [43, 43], remainderBits: 7, alignCoords: [6, 30] },
  { version: 6, size: 41, totalDataCodewords: 108, ecPerBlock: 16, blocks: [27, 27, 27, 27], remainderBits: 7, alignCoords: [6, 34] },
  { version: 7, size: 45, totalDataCodewords: 124, ecPerBlock: 18, blocks: [31, 31, 31, 31], remainderBits: 0, alignCoords: [6, 22, 38] },
  { version: 8, size: 49, totalDataCodewords: 154, ecPerBlock: 22, blocks: [38, 38, 39, 39], remainderBits: 0, alignCoords: [6, 24, 42] },
];

// GF(256) with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function computeRsRemainder(data: number[], ecCount: number): number[] {
  let gen: number[] = [1];
  for (let i = 0; i < ecCount; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], factor);
    }
    gen = next;
  }

  const res = new Array(ecCount).fill(0);
  for (const byte of data) {
    const factor = byte ^ res[0];
    res.shift();
    res.push(0);
    for (let j = 0; j < ecCount; j++) {
      res[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return res;
}

function getFormatInfoBitsM(maskPattern: number): number {
  // Error Correction Level M = 00 -> 5-bit data = (0b00 << 3) | maskPattern
  const data = maskPattern & 0x07;
  let rem = data << 10;
  const poly = 0x537;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) {
      rem ^= poly << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function getVersionInfoBits(version: number): number {
  let rem = version << 12;
  const poly = 0x1f25;
  for (let i = 17; i >= 12; i--) {
    if ((rem >> i) & 1) {
      rem ^= poly << (i - 12);
    }
  }
  return (version << 12) | rem;
}

function drawFinderPattern(matrix: number[][], isFunc: boolean[][], row: number, col: number) {
  const size = matrix.length;
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = row + dr;
      const c = col + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const dark =
        dr >= 0 &&
        dr <= 6 &&
        dc >= 0 &&
        dc <= 6 &&
        (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      matrix[r][c] = dark ? 1 : 0;
      isFunc[r][c] = true;
    }
  }
}

function drawAlignmentPattern(matrix: number[][], isFunc: boolean[][], row: number, col: number) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const r = row + dr;
      const c = col + dc;
      const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
      matrix[r][c] = dark ? 1 : 0;
      isFunc[r][c] = true;
    }
  }
}

function evaluatePenalty(m: number[][]): number {
  const n = m.length;
  let penalty = 0;

  // N1: 5+ consecutive same-color modules in row/col
  for (let r = 0; r < n; r++) {
    let runColor = m[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c++) {
      if (m[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = m[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c++) {
    let runColor = m[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r++) {
      if (m[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = m[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // N2: 2x2 blocks of same color
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // N3: 1:1:3:1:1 pattern (1011101) with 4 light modules on either side
  const patA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
  const patB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c <= n - 11; c++) {
      let matchA = true;
      let matchB = true;
      for (let k = 0; k < 11; k++) {
        if (m[r][c + k] !== patA[k]) matchA = false;
        if (m[r][c + k] !== patB[k]) matchB = false;
      }
      if (matchA || matchB) penalty += 40;
    }
  }
  for (let c = 0; c < n; c++) {
    for (let r = 0; r <= n - 11; r++) {
      let matchA = true;
      let matchB = true;
      for (let k = 0; k < 11; k++) {
        if (m[r + k][c] !== patA[k]) matchA = false;
        if (m[r + k][c] !== patB[k]) matchB = false;
      }
      if (matchA || matchB) penalty += 40;
    }
  }

  // N4: Balance of dark modules
  let darkCount = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (m[r][c] === 1) darkCount++;
    }
  }
  const pct = (darkCount * 100) / (n * n);
  const k = Math.floor(Math.abs(pct - 50) / 5);
  penalty += k * 10;

  return penalty;
}

function applyFormatAndMask(
  base: number[][],
  isFunc: boolean[][],
  mask: number,
  version: number
): number[][] {
  const n = base.length;
  const out = base.map((row, r) =>
    row.map((val, c) => {
      if (isFunc[r][c]) return val;
      let invert = false;
      switch (mask) {
        case 0: invert = (r + c) % 2 === 0; break;
        case 1: invert = r % 2 === 0; break;
        case 2: invert = c % 3 === 0; break;
        case 3: invert = (r + c) % 3 === 0; break;
        case 4: invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
        case 5: invert = ((r * c) % 2) + ((r * c) % 3) === 0; break;
        case 6: invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
        case 7: invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
      }
      return invert ? val ^ 1 : val;
    })
  );

  // Place format info bits around top-left finder + bottom-left & top-right (ISO/IEC 18004)
  const fmt = getFormatInfoBitsM(mask);
  for (let i = 0; i <= 5; i++) out[i][8] = (fmt >> i) & 1;
  out[7][8] = (fmt >> 6) & 1;
  out[8][8] = (fmt >> 7) & 1;
  out[8][7] = (fmt >> 8) & 1;
  for (let i = 9; i < 15; i++) out[8][14 - i] = (fmt >> i) & 1;

  for (let i = 0; i < 8; i++) out[8][n - 1 - i] = (fmt >> i) & 1;
  for (let i = 8; i < 15; i++) out[n - 15 + i][8] = (fmt >> i) & 1;

  if (version >= 7) {
    const vBits = getVersionInfoBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >> i) & 1;
      const a = Math.floor(i / 3);
      const b = (i % 3) + n - 11;
      out[a][b] = bit;
      out[b][a] = bit;
    }
  }

  return out;
}

/**
 * Generates a boolean QR matrix (true = dark module) compatible with ISO/IEC 18004.
 */
export function generateQrMatrix(text: string): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(text));
  const spec =
    QR_VERSIONS_M.find((v) => bytes.length + 2 <= v.totalDataCodewords) ||
    QR_VERSIONS_M[QR_VERSIONS_M.length - 1];

  const maxDataPayload = spec.totalDataCodewords - 2;
  const payload = bytes.slice(0, maxDataPayload);

  // Build data bit stream: mode (0100), byte count (8 bits), data bytes, terminator
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(payload.length, 8);
  for (const b of payload) pushBits(b, 8);

  const maxBits = spec.totalDataCodewords * 8;
  const terminatorLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < terminatorLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    dataBytes.push(val);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataBytes.length < spec.totalDataCodewords) {
    dataBytes.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // Split into blocks and compute Reed-Solomon EC codewords
  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let offset = 0;
  for (const blockLen of spec.blocks) {
    const blk = dataBytes.slice(offset, offset + blockLen);
    offset += blockLen;
    dataBlocks.push(blk);
    ecBlocks.push(computeRsRemainder(blk, spec.ecPerBlock));
  }

  // Interleave data codewords, then EC codewords
  const finalCodewords: number[] = [];
  const maxBlockData = Math.max(...spec.blocks);
  for (let i = 0; i < maxBlockData; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) finalCodewords.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      if (i < blk.length) finalCodewords.push(blk[i]);
    }
  }

  const totalBitStream: number[] = [];
  for (const cw of finalCodewords) {
    for (let b = 7; b >= 0; b--) totalBitStream.push((cw >> b) & 1);
  }
  for (let r = 0; r < spec.remainderBits; r++) totalBitStream.push(0);

  // Initialize matrix and function-module mask
  const n = spec.size;
  const matrix: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  const isFunc: boolean[][] = Array.from({ length: n }, () => new Array(n).fill(false));

  drawFinderPattern(matrix, isFunc, 0, 0);
  drawFinderPattern(matrix, isFunc, 0, n - 7);
  drawFinderPattern(matrix, isFunc, n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    const bit = i % 2 === 0 ? 1 : 0;
    matrix[6][i] = bit;
    isFunc[6][i] = true;
    matrix[i][6] = bit;
    isFunc[i][6] = true;
  }

  // Alignment patterns
  for (const r of spec.alignCoords) {
    for (const c of spec.alignCoords) {
      const overlapsFinder =
        (r <= 8 && c <= 8) || (r <= 8 && c >= n - 9) || (r >= n - 9 && c <= 8);
      if (!overlapsFinder) {
        drawAlignmentPattern(matrix, isFunc, r, c);
      }
    }
  }

  // Reserve format info & dark module
  for (let i = 0; i <= 8; i++) {
    if (!isFunc[8][i]) isFunc[8][i] = true;
    if (!isFunc[i][8]) isFunc[i][8] = true;
  }
  for (let i = n - 8; i < n; i++) {
    isFunc[8][i] = true;
    isFunc[i][8] = true;
  }
  matrix[4 * spec.version + 9][8] = 1;
  isFunc[4 * spec.version + 9][8] = true;

  // Reserve version info area if >= 7
  if (spec.version >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = n - 11; j < n - 8; j++) {
        isFunc[i][j] = true;
        isFunc[j][i] = true;
      }
    }
  }

  // Zigzag placement
  let bitIdx = 0;
  let goingUp = true;
  for (let rightCol = n - 1; rightCol > 0; rightCol -= 2) {
    if (rightCol === 6) rightCol--;
    for (let step = 0; step < n; step++) {
      const r = goingUp ? n - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = rightCol - dx;
        if (!isFunc[r][c]) {
          matrix[r][c] = bitIdx < totalBitStream.length ? totalBitStream[bitIdx] : 0;
          bitIdx++;
        }
      }
    }
    goingUp = !goingUp;
  }

  // Pick optimal mask pattern (0–7)
  let bestMask = 0;
  let bestScore = Infinity;
  let bestMatrix: number[][] = matrix;

  for (let mask = 0; mask < 8; mask++) {
    const masked = applyFormatAndMask(matrix, isFunc, mask, spec.version);
    const score = evaluatePenalty(masked);
    if (score < bestScore) {
      bestScore = score;
      bestMask = mask;
      bestMatrix = masked;
    }
  }
  void bestMask;

  return bestMatrix.map((row) => row.map((cell) => cell === 1));
}
