'use client';

import Puppy from './puppies/Puppy';
import type { HeadMood } from '@/types';

export default function Header({
  mood,
  dark,
  onToggleDark,
  pawCursor,
  onTogglePaw,
}: {
  mood: HeadMood;
  dark: boolean;
  onToggleDark: () => void;
  pawCursor: boolean;
  onTogglePaw: () => void;
}) {
  return (
    <header
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        zIndex: 1,
      }}
    >
      {/* Logo + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: 'var(--accent-bg)',
            border: '2px solid var(--card-edge)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: '0 4px 0 var(--card-edge)',
            flexShrink: 0,
          }}
        >
          <Puppy size={48} ink="var(--ink)" mood={mood} />
        </div>
        <div>
          <div
            style={{
              fontFamily: 'var(--font-caveat), cursive',
              fontSize: 38,
              fontWeight: 700,
              color: 'var(--ink)',
              lineHeight: 1,
              letterSpacing: 0.5,
            }}
          >
            PupPDF
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-dim)', marginTop: 2 }}>
            The friendliest PDF merger
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={onTogglePaw}
          title={pawCursor ? 'Disable paw cursor' : 'Enable paw cursor'}
          style={{
            background: pawCursor ? 'var(--caramel)' : 'var(--accent-bg)',
            border: '1.5px solid var(--card-edge)',
            color: pawCursor ? '#1F1A14' : 'var(--ink)',
            fontSize: 18,
            padding: '8px 12px',
            borderRadius: 999,
            cursor: 'pointer',
            fontFamily: 'inherit',
            lineHeight: 1,
            boxShadow: '0 2px 0 var(--card-edge)',
            transition: 'background .15s',
          }}
        >
          🐾
        </button>
        <button
          onClick={onToggleDark}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            background: 'var(--accent-bg)',
            border: '1.5px solid var(--card-edge)',
            color: 'var(--ink)',
            fontSize: 18,
            padding: '8px 12px',
            borderRadius: 999,
            cursor: 'pointer',
            fontFamily: 'inherit',
            lineHeight: 1,
            boxShadow: '0 2px 0 var(--card-edge)',
          }}
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
