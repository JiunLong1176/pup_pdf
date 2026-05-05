'use client';

import { useRef } from 'react';
import Paw from './puppies/Paw';
import Bone from './puppies/Bone';
import Heart from './puppies/Heart';
import SittingPuppy from './puppies/SittingPuppy';

interface Props {
  hovering: boolean;
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onFiles: (files: FileList) => void;
}

export default function DropZone({ hovering, onDrop, onDragOver, onDragLeave, onFiles }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handlePick() {
    inputRef.current?.click();
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      onFiles(e.target.files);
      e.target.value = '';
    }
  }

  return (
    <section style={{ position: 'relative', marginTop: 8, zIndex: 1 }}>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,application/pdf"
        style={{ display: 'none' }}
        onChange={handleInputChange}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-caveat), cursive',
            fontSize: 64,
            lineHeight: 1,
            margin: 0,
            color: 'var(--ink)',
            fontWeight: 700,
            maxWidth: '70%',
          }}
        >
          Fetch your PDFs.
          <br />
          <span style={{ color: 'var(--caramel)' }}>We&apos;ll combine &apos;em.</span>
        </h1>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            color: 'var(--ink-dim)',
            fontSize: 13,
          }}
        >
          <Heart size={14} color="var(--caramel)" />
          <span>
            Trained on <b style={{ color: 'var(--ink)' }}>4.2M</b> documents · paws-itively private
          </span>
        </div>
      </div>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        style={{
          position: 'relative',
          background: 'var(--drop-bg)',
          border: `2.5px dashed ${hovering ? 'var(--caramel)' : 'var(--card-edge)'}`,
          borderRadius: 28,
          padding: '52px 36px',
          textAlign: 'center',
          transition: 'border-color .15s, transform .15s, background .15s',
          transform: hovering ? 'translateY(-2px)' : 'none',
        }}
      >
        {/* Drop zone label */}
        <div
          style={{
            position: 'absolute',
            top: -28,
            left: 36,
            background: 'var(--accent-bg)',
            border: '2px solid var(--card-edge)',
            padding: '6px 14px',
            borderRadius: 999,
            fontFamily: 'var(--font-caveat), cursive',
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--ink)',
          }}
        >
          drop zone
        </div>

        {/* Sitting puppy decor */}
        <div
          style={{
            position: 'absolute',
            top: -14,
            right: 40,
            transform: 'rotate(8deg)',
          }}
        >
          <SittingPuppy size={88} ink="var(--ink)" />
        </div>

        {/* Bone icon */}
        <div style={{ display: 'grid', placeItems: 'center', marginBottom: 18 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 24,
              background: 'var(--accent-bg)',
              border: '2px solid var(--card-edge)',
              display: 'grid',
              placeItems: 'center',
              transform: hovering ? 'rotate(-8deg) scale(1.06)' : 'rotate(-4deg)',
              transition: 'transform .2s',
              boxShadow: '0 4px 0 var(--card-edge)',
            }}
          >
            <Bone size={48} color="var(--caramel)" />
          </div>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-caveat), cursive',
            fontSize: 36,
            fontWeight: 600,
            color: 'var(--ink)',
            marginBottom: 6,
          }}
        >
          {hovering ? "Drop it like it's hot 🦴" : 'Drag your PDFs here'}
        </div>
        <div style={{ fontSize: 14, color: 'var(--ink-dim)', marginBottom: 20 }}>
          or click to{' '}
          <button
            onClick={handlePick}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--caramel)',
              fontWeight: 700,
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: 14,
              padding: 0,
              fontFamily: 'inherit',
            }}
          >
            pick from your folder
          </button>
          &nbsp;· up to 100+ files · 200&nbsp;MB each
        </div>
        <button
          onClick={handlePick}
          style={{
            background: 'var(--caramel)',
            color: '#FFFCF6',
            border: 'none',
            padding: '14px 28px',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 15,
            cursor: 'pointer',
            fontFamily: 'inherit',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 0 var(--card-edge)',
          }}
        >
          <Paw size={18} color="#FFFCF6" /> Add PDFs
        </button>
      </div>

      {/* Feature cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 14,
          marginTop: 28,
        }}
      >
        {[
          { emoji: '🦮', title: '100+ at a time', body: "Drag a whole pack. We won't flinch — promise." },
          { emoji: '🐕', title: 'Reorder by drag', body: 'Shuffle pages like training treats. Snouts on top.' },
          { emoji: '🐾', title: 'Local & private', body: 'Files stay on your device. No data sniffing.' },
        ].map(({ emoji, title, body }) => (
          <div
            key={title}
            style={{
              background: 'var(--card)',
              border: '1.5px solid var(--card-edge)',
              borderRadius: 18,
              padding: '18px 20px',
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 6 }}>{emoji}</div>
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{title}</div>
            <div style={{ fontSize: 13, color: 'var(--ink-dim)', lineHeight: 1.45 }}>{body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
