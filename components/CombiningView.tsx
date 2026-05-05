'use client';

import { useState, useEffect } from 'react';
import RunningPuppy from './puppies/RunningPuppy';
import Bone from './puppies/Bone';

const MESSAGES = [
  'Sniffing through pages…',
  'Teaching the pups to sit in order…',
  'Stapling with paws (carefully)…',
  'Almost there — good boy!',
  'One more sniff…',
];

interface Props {
  progress: number;
  fileCount: number;
  outputName: string;
}

export default function CombiningView({ progress, fileCount, outputName }: Props) {
  const [frame, setFrame] = useState<0 | 1>(0);

  useEffect(() => {
    const t = setInterval(() => setFrame((f) => (f === 0 ? 1 : 0)), 180);
    return () => clearInterval(t);
  }, []);

  const msgIndex = Math.min(MESSAGES.length - 1, Math.floor(progress / (100 / MESSAGES.length)));
  const puppyLeft = Math.max(2, Math.min(94, progress * 0.92));

  return (
    <section
      style={{
        marginTop: 24,
        background: 'var(--card)',
        border: '1.5px solid var(--card-edge)',
        borderRadius: 28,
        padding: '64px 36px 56px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Running puppy track */}
      <div style={{ position: 'relative', height: 130, marginBottom: 24 }}>
        <div
          style={{
            position: 'absolute',
            left: '8%',
            right: '8%',
            top: 110,
            height: 2,
            borderTop: '2px dashed var(--card-edge)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: `calc(${puppyLeft}% - 60px)`,
            transition: 'left .12s linear',
          }}
        >
          <RunningPuppy size={120} ink="var(--ink)" frame={frame} />
        </div>
        <div style={{ position: 'absolute', right: '4%', top: 80 }}>
          <Bone size={48} color="var(--caramel)" />
        </div>
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-caveat), cursive',
          fontSize: 48,
          margin: 0,
          color: 'var(--ink)',
          lineHeight: 1,
        }}
      >
        Combining the pack!
      </h2>
      <div style={{ fontSize: 14, color: 'var(--ink-dim)', marginTop: 10, marginBottom: 28 }}>
        {fileCount} files →{' '}
        <b style={{ color: 'var(--ink)' }}>{outputName}.pdf</b>
      </div>

      {/* Progress bar */}
      <div
        style={{
          maxWidth: 540,
          margin: '0 auto',
          height: 18,
          background: 'var(--accent-bg)',
          border: '1.5px solid var(--card-edge)',
          borderRadius: 999,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: 'var(--caramel)',
            transition: 'width .12s linear',
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent 0 8px, rgba(255,255,255,.18) 8px 16px)',
          }}
        />
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: 'var(--font-caveat), cursive',
          fontSize: 24,
          color: 'var(--caramel)',
        }}
      >
        {Math.floor(progress)}% · {MESSAGES[msgIndex]}
      </div>
    </section>
  );
}
