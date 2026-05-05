export default function SleepingPuppy({
  size = 140,
  ink = '#3A2E22',
  stroke = 2.2,
  style,
}: {
  size?: number;
  ink?: string;
  stroke?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 140 98"
      fill="none"
      stroke={ink}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d="M30 70 Q30 50 60 46 Q92 44 110 60 Q120 76 100 86 Q70 92 50 88 Q26 84 30 70 Z" />
      <path d="M104 70 Q116 64 110 54" />
      <path d="M22 60 Q14 50 24 42 Q40 36 50 50 Q52 64 38 68 Q26 70 22 60 Z" />
      <path d="M28 44 Q20 34 12 42 Q14 50 22 50" />
      <path d="M30 56 Q34 58 38 56" />
      <ellipse cx="22" cy="58" rx="2" ry="1.6" fill={ink} stroke="none" />
      <text x="60" y="30" fontFamily="Caveat, cursive" fontSize="22" fill={ink} stroke="none">z</text>
      <text x="74" y="22" fontFamily="Caveat, cursive" fontSize="18" fill={ink} stroke="none">z</text>
      <text x="86" y="14" fontFamily="Caveat, cursive" fontSize="14" fill={ink} stroke="none">z</text>
    </svg>
  );
}
