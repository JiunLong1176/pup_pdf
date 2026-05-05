'use client';

import { formatSize } from '@/lib/pdf-merge';
import type { PdfFile } from '@/types';

function DragHandle() {
  return (
    <svg width="10" height="16" viewBox="0 0 10 16" fill="var(--ink-dim)">
      <circle cx="2" cy="3" r="1.4" />
      <circle cx="8" cy="3" r="1.4" />
      <circle cx="2" cy="8" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="2" cy="13" r="1.4" />
      <circle cx="8" cy="13" r="1.4" />
    </svg>
  );
}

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

interface Props {
  file: PdfFile;
  index: number;
  isDragging: boolean;
  isOver: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  onRemove: () => void;
}

export default function FileRow({
  file,
  index,
  isDragging,
  isOver,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onRemove,
}: Props) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      style={{
        display: 'grid',
        gridTemplateColumns: '40px 30px 1fr 90px 90px 40px',
        gap: 12,
        alignItems: 'center',
        padding: '12px 18px',
        borderBottom: '1px solid var(--card-edge)',
        background: isOver ? 'var(--accent-bg)' : 'transparent',
        opacity: isDragging ? 0.4 : 1,
        transition: 'background .12s',
        cursor: 'grab',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          fontFamily: 'var(--font-caveat), cursive',
          fontSize: 22,
          color: 'var(--ink-dim)',
          fontWeight: 700,
        }}
      >
        <DragHandle /> {index + 1}
      </span>
      <PdfIcon />
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontWeight: 600,
            color: 'var(--ink)',
            fontSize: 14,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {file.name}
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-dim)', marginTop: 2 }}>
          {file.pages > 0 ? `${file.pages} pages` : 'reading…'} · ready to fetch
        </div>
      </div>
      <span
        style={{
          textAlign: 'right',
          color: 'var(--ink)',
          fontSize: 14,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {file.pages > 0 ? file.pages : '—'}
      </span>
      <span
        style={{
          textAlign: 'right',
          color: 'var(--ink)',
          fontSize: 14,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatSize(file.size)}
      </span>
      <button
        onClick={onRemove}
        title="Remove"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--ink-dim)',
          cursor: 'pointer',
          borderRadius: 999,
          width: 28,
          height: 28,
          display: 'grid',
          placeItems: 'center',
          fontSize: 18,
          fontFamily: 'inherit',
        }}
      >
        ×
      </button>
    </div>
  );
}
