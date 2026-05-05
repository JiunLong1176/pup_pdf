export default function SittingPuppy({
  size = 120,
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
      height={size * 1.1}
      viewBox="0 0 120 132"
      fill="none"
      stroke={ink}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d="M36 80 Q30 110 50 116 Q70 120 84 116 Q98 110 92 80" />
      <path d="M52 110 L52 124 Q52 126 56 126 L60 126" />
      <path d="M72 110 L72 124 Q72 126 76 126 L80 126" />
      <path d="M86 116 Q96 118 96 110" />
      <path d="M92 86 Q104 78 100 66" />
      <path d="M30 50 Q30 28 56 28 Q82 28 82 50 Q82 74 56 78 Q30 74 30 50 Z" />
      <path d="M32 38 Q22 46 26 62 Q32 60 36 54" />
      <path d="M80 38 Q90 46 86 62 Q80 60 76 54" />
      <circle cx="46" cy="52" r="2" fill={ink} stroke="none" />
      <circle cx="66" cy="52" r="2" fill={ink} stroke="none" />
      <path d="M53 60 Q56 63 59 60 Q59 65 56 65 Q53 65 53 60 Z" fill={ink} />
      <path d="M56 65 L56 67" />
      <path d="M50 67 Q56 73 62 67" />
      <path d="M40 76 Q56 84 76 76" stroke="#D4A574" strokeWidth={3} />
      <circle cx="58" cy="82" r="2" fill="#D4A574" stroke="none" />
    </svg>
  );
}
