'use client';

import { useRef } from 'react';
import SittingPuppy from './puppies/SittingPuppy';
import Paw from './puppies/Paw';
import Bone from './puppies/Bone';
import { formatSize } from '@/lib/pdf-merge';
import type { PdfFile } from '@/types';

function PdfIcon() {
  return (
    <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
      <path
        d="M3 2 L14 2 L20 8 L20 24 L3 24 Z"
        fill="#FFFCF6"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 2 L14 8 L20 8"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="4" y="13" width="14" height="7" rx="1.5" fill="var(--caramel)" />
      <text
        x="11"
        y="18.5"
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize="5"
        fontWeight="800"
        fill="#FFFCF6"
      >
        PDF
      </text>
    </svg>
  );
}

const CONFETTI = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 8 + 5) % 95}%`,
  top: `${(i * 13 + 4) % 90}%`,
  rotate: `${(i * 47) % 360}deg`,
  size: 16 + (i % 3) * 4,
  useCaramel: i % 2 === 0,
}));

interface Props {
  files: PdfFile[];
  outputName: string;
  mergedBytes: Uint8Array;
  onReset: () => void;
}

export default function DoneView({ files, outputName, mergedBytes, onReset }: Props) {
  const totalPages = files.reduce((s, f) => s + (f.pages || 0), 0);
  const totalSize = files.reduce((s, f) => s + f.size, 0);

  function handleDownload() {
    const blob = new Blob([mergedBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${outputName}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section
      style={{
        marginTop: 24,
        background: 'var(--card)',
        border: '1.5px solid var(--card-edge)',
        borderRadius: 28,
        padding: '52px 36px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Confetti */}
      {CONFETTI.map((c, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: c.left,
            top: c.top,
            transform: `rotate(${c.rotate})`,
            opacity: 0.25,
            pointerEvents: 'none',
          }}
        >
          <Paw size={c.size} color={c.useCaramel ? 'var(--caramel)' : 'var(--ink-dim)'} />
        </div>
      ))}

      {/* Sitting puppy + speech bubble */}
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <SittingPuppy size={160} ink="var(--ink)" />
        <div
          style={{
            position: 'absolute',
            top: -8,
            right: -120,
            transform: 'rotate(4deg)',
            background: 'var(--accent-bg)',
            border: '2px solid var(--card-edge)',
            padding: '8px 16px',
            borderRadius: 18,
            fontFamily: 'var(--font-caveat), cursive',
            fontSize: 26,
            color: 'var(--ink)',
            whiteSpace: 'nowrap',
          }}
        >
          Woof!! 🦴
        </div>
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-caveat), cursive',
          fontSize: 56,
          margin: '12px 0 0',
          color: 'var(--ink)',
          lineHeight: 1,
        }}
      >
        Good boy. Good PDF.
      </h2>
      <div style={{ fontSize: 14, color: 'var(--ink-dim)', marginTop: 8 }}>
        {files.length} files merged · {totalPages} pages · {formatSize(totalSize)}
      </div>

      {/* Output card */}
      <div
        style={{
          maxWidth: 460,
          margin: '28px auto 0',
          background: 'var(--drop-bg)',
          border: '1.5px solid var(--card-edge)',
          borderRadius: 18,
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
        }}
      >
        <PdfIcon />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              color: 'var(--ink)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {outputName}.pdf
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>ready to fetch</div>
        </div>
        <button
          onClick={handleDownload}
          style={{
            background: 'var(--caramel)',
            color: '#1F1A14',
            border: 'none',
            padding: '10px 18px',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
            fontFamily: 'inherit',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            boxShadow: '0 3px 0 var(--card-edge)',
            flexShrink: 0,
          }}
        >
          <Bone size={16} color="#FFFCF6" /> Download
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
        <button
          onClick={onReset}
          style={{
            background: 'transparent',
            color: 'var(--ink)',
            border: '1.5px solid var(--card-edge)',
            padding: '10px 18px',
            borderRadius: 999,
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Combine another pack
        </button>
        <button
          style={{
            background: 'transparent',
            color: 'var(--ink-dim)',
            border: 'none',
            padding: '10px 18px',
            borderRadius: 999,
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Share the leash
        </button>
      </div>
    </section>
  );
}
