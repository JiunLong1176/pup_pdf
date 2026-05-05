'use client';

import Paw from './puppies/Paw';
import SleepingPuppy from './puppies/SleepingPuppy';

const PAWPRINTS = [
  { x: 4, y: 6, r: -22, s: 18, o: 0.18 },
  { x: 92, y: 12, r: 14, s: 22, o: 0.20 },
  { x: 80, y: 78, r: -8, s: 28, o: 0.16 },
  { x: 8, y: 82, r: 30, s: 20, o: 0.18 },
  { x: 50, y: 4, r: 0, s: 14, o: 0.12 },
  { x: 96, y: 50, r: 22, s: 18, o: 0.14 },
  { x: 2, y: 44, r: -18, s: 16, o: 0.14 },
];

export default function BackgroundDecor({ ink }: { ink: string }) {
  return (
    <>
      {PAWPRINTS.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'fixed',
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `rotate(${p.r}deg)`,
            opacity: p.o,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <Paw size={p.s} color={ink} />
        </div>
      ))}
      <div
        style={{
          position: 'fixed',
          right: 28,
          bottom: 18,
          opacity: 0.6,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <SleepingPuppy size={120} ink={ink} />
      </div>
    </>
  );
}
