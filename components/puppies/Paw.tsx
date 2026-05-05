export default function Paw({
  size = 24,
  color = '#D4A574',
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
      <ellipse cx="12" cy="16" rx="5" ry="4.2" />
      <ellipse cx="5" cy="11" rx="2.2" ry="2.8" />
      <ellipse cx="19" cy="11" rx="2.2" ry="2.8" />
      <ellipse cx="9" cy="6" rx="2" ry="2.5" />
      <ellipse cx="15" cy="6" rx="2" ry="2.5" />
    </svg>
  );
}
