'use client';

import React, { useMemo } from 'react';
import { generateQrMatrix } from '@/lib/qrCode';

interface CertificateQrCodeProps {
  value: string;
  size?: number;
  className?: string;
}

export default function CertificateQrCode({
  value,
  size = 56,
  className = '',
}: CertificateQrCodeProps) {
  const matrix = useMemo(() => generateQrMatrix(value || 'ONX'), [value]);
  const modules = matrix.length;
  const quietZone = 2;
  const total = modules + quietZone * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      className={`bg-white border border-amber-400/80 ${className}`}
      role="img"
      aria-label={`Código QR de verificación: ${value}`}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quietZone}
              y={r + quietZone}
              width={1}
              height={1}
              fill="#0F172A"
            />
          ) : null
        )
      )}
    </svg>
  );
}
