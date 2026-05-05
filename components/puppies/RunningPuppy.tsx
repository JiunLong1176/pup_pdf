export default function RunningPuppy({
  size = 120,
  ink = '#3A2E22',
  stroke = 2.2,
  frame = 0,
  style,
}: {
  size?: number;
  ink?: string;
  stroke?: number;
  frame?: 0 | 1;
  style?: React.CSSProperties;
}) {
  const legA = frame === 0 ? 'M50 100 L46 118' : 'M50 100 L54 118';
  const legB = frame === 0 ? 'M64 100 L70 118' : 'M64 100 L60 118';
  const legC = frame === 0 ? 'M80 100 L86 118' : 'M80 100 L78 118';
  const legD = frame === 0 ? 'M94 100 L90 118' : 'M94 100 L98 118';
  const tail = frame === 0 ? 'M104 80 Q118 72 116 60' : 'M104 80 Q118 86 122 76';

  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 130 118"
      fill="none"
      stroke={ink}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d="M40 88 Q40 74 70 72 Q100 70 104 88 Q104 100 88 102 Q60 104 44 100 Q36 96 40 88 Z" />
      <path d={tail} />
      <path d="M16 78 Q12 60 32 56 Q50 56 50 76 Q48 90 30 90 Q18 88 16 78 Z" />
      <path d="M28 60 Q22 48 14 56 Q14 66 22 68" />
      <circle cx="28" cy="74" r="1.6" fill={ink} stroke="none" />
      <ellipse cx="14" cy="74" rx="2.2" ry="1.8" fill={ink} stroke="none" />
      <path d="M18 78 Q22 82 26 80" />
      <path d="M18 79 Q20 84 22 80" stroke="#E8A0A0" />
      <path d={legA} />
      <path d={legB} />
      <path d={legC} />
      <path d={legD} />
    </svg>
  );
}
