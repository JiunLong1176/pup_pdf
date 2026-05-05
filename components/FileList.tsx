'use client';

import FileRow from './FileRow';
import Bone from './puppies/Bone';
import Puppy from './puppies/Puppy';
import { formatSize } from '@/lib/pdf-merge';
import type { PdfFile } from '@/types';

interface Props {
  files: PdfFile[];
  dragId: string | null;
  overId: string | null;
  onRowDragStart: (e: React.DragEvent, id: string) => void;
  onRowDragOver: (e: React.DragEvent, id: string) => void;
  onRowDrop: (e: React.DragEvent, id: string) => void;
  onRowDragEnd: () => void;
  onRemove: (id: string) => void;
  outputName: string;
  setOutputName: (name: string) => void;
  editingName: boolean;
  setEditingName: (v: boolean) => void;
  onCombine: () => void;
  onAddMore: () => void;
  onClear: () => void;
}

export default function FileList({
  files,
  dragId,
  overId,
  onRowDragStart,
  onRowDragOver,
  onRowDrop,
  onRowDragEnd,
  onRemove,
  outputName,
  setOutputName,
  editingName,
  setEditingName,
  onCombine,
  onAddMore,
  onClear,
}: Props) {
  const totalPages = files.reduce((s, f) => s + (f.pages || 0), 0);
  const totalSize = files.reduce((s, f) => s + f.size, 0);
  const canCombine = files.length >= 2;

  return (
    <section style={{ marginTop: 28, zIndex: 1, position: 'relative' }}>
      {/* Section header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Puppy size={36} mood="smile" ink="var(--ink)" />
          <h2
            style={{
              fontFamily: 'var(--font-caveat), cursive',
              fontSize: 32,
              margin: 0,
              color: 'var(--ink)',
              lineHeight: 1,
            }}
          >
            The Pack{' '}
            <span style={{ color: 'var(--ink-dim)', fontSize: 22 }}>
              · {files.length} {files.length === 1 ? 'pup' : 'pups'}
            </span>
          </h2>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={onAddMore}
            style={{
              background: 'var(--card)',
              color: 'var(--ink)',
              border: '1.5px solid var(--card-edge)',
              padding: '8px 14px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            + Add more
          </button>
          <button
            onClick={onClear}
            style={{
              background: 'transparent',
              color: 'var(--ink-dim)',
              border: '1.5px solid transparent',
              padding: '8px 14px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* File table */}
      <div
        style={{
          background: 'var(--card)',
          border: '1.5px solid var(--card-edge)',
          borderRadius: 22,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '40px 30px 1fr 90px 90px 40px',
            gap: 12,
            padding: '12px 18px',
            background: 'var(--accent-bg)',
            fontSize: 11,
            color: 'var(--ink-dim)',
            textTransform: 'uppercase',
            letterSpacing: 0.6,
            fontWeight: 700,
            borderBottom: '1.5px solid var(--card-edge)',
          }}
        >
          <span>Order</span>
          <span />
          <span>Filename</span>
          <span style={{ textAlign: 'right' }}>Pages</span>
          <span style={{ textAlign: 'right' }}>Size</span>
          <span />
        </div>
        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
          {files.map((f, i) => (
            <FileRow
              key={f.id}
              file={f}
              index={i}
              isDragging={dragId === f.id}
              isOver={overId === f.id}
              onDragStart={(e) => onRowDragStart(e, f.id)}
              onDragOver={(e) => onRowDragOver(e, f.id)}
              onDrop={(e) => onRowDrop(e, f.id)}
              onDragEnd={onRowDragEnd}
              onRemove={() => onRemove(f.id)}
            />
          ))}
        </div>
      </div>

      {/* Combine bar */}
      <div
        style={{
          marginTop: 18,
          background: 'var(--card)',
          border: '1.5px solid var(--card-edge)',
          borderRadius: 22,
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 12,
              color: 'var(--ink-dim)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 4,
            }}
          >
            Output filename
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {editingName ? (
              <input
                autoFocus
                value={outputName}
                onChange={(e) => setOutputName(e.target.value)}
                onBlur={() => setEditingName(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setEditingName(false);
                }}
                style={{
                  flex: 1,
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'var(--ink)',
                  border: 'none',
                  background: 'transparent',
                  outline: '2px dashed var(--caramel)',
                  borderRadius: 8,
                  padding: '4px 8px',
                  fontFamily: 'inherit',
                }}
              />
            ) : (
              <button
                onClick={() => setEditingName(true)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'var(--ink)',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  maxWidth: '100%',
                  overflow: 'hidden',
                }}
              >
                <span
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {outputName}
                </span>
                <span style={{ fontSize: 12, color: 'var(--caramel)', fontWeight: 600 }}>
                  ✎ rename
                </span>
              </button>
            )}
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-dim)', marginTop: 6 }}>
            ≈ {totalPages} pages · {formatSize(totalSize)} combined
          </div>
        </div>

        <button
          disabled={!canCombine}
          onClick={onCombine}
          style={{
            background: canCombine ? 'var(--ink)' : 'var(--card-edge)',
            color: canCombine ? 'var(--cream)' : 'var(--ink-dim)',
            border: 'none',
            padding: '16px 28px',
            borderRadius: 999,
            fontSize: 16,
            fontWeight: 700,
            cursor: canCombine ? 'pointer' : 'not-allowed',
            fontFamily: 'inherit',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: canCombine ? '0 4px 0 var(--card-edge)' : 'none',
            transition: 'transform .1s',
            flexShrink: 0,
          }}
        >
          <Bone size={20} color="var(--caramel)" />
          {canCombine ? 'Combine the pack!' : 'Need 2+ files'}
        </button>
      </div>
    </section>
  );
}
