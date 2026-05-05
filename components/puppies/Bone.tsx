export default function Bone({
  size = 24,
  color = '#D4A574',
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 48 24" fill={color} style={style}>
      <path d="M8 4 Q2 4 2 9 Q2 12 5 12 Q2 13 2 16 Q2 21 8 21 Q12 21 13 17 L35 17 Q36 21 40 21 Q46 21 46 16 Q46 13 43 12 Q46 12 46 9 Q46 4 40 4 Q36 4 35 8 L13 8 Q12 4 8 4 Z" />
    </svg>
  );
}
