export default function Heart({
  size = 16,
  color = '#C9695B',
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={color} style={style}>
      <path d="M8 14 Q1 9 1 5 Q1 2 4 2 Q6.5 2 8 4.5 Q9.5 2 12 2 Q15 2 15 5 Q15 9 8 14 Z" />
    </svg>
  );
}
