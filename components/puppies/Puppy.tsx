import type { HeadMood } from '@/types';

export default function Puppy({
  size = 80,
  ink = '#3A2E22',
  stroke = 2.2,
  mood = 'happy',
  style,
}: {
  size?: number;
  ink?: string;
  stroke?: number;
  mood?: HeadMood;
  style?: React.CSSProperties;
}) {
  const mouths: Record<string, React.ReactNode> = {
    happy: <path d="M40 56 Q44 60 48 56" />,
    smile: <path d="M38 55 Q44 62 50 55" />,
    o: <ellipse cx="44" cy="58" rx="2.5" ry="3" fill={ink} stroke="none" />,
    tongue: (
      <g>
        <path d="M38 55 Q44 62 50 55" />
        <path d="M42 60 Q44 66 46 60" fill="#E8A0A0" stroke={ink} strokeWidth={1.5} />
      </g>
    ),
  };

  const eyes =
    mood === 'sleepy' ? (
      <g>
        <path d="M34 44 Q37 46 40 44" />
        <path d="M48 44 Q51 46 54 44" />
      </g>
    ) : (
      <g>
        <circle cx="37" cy="44" r="2" fill={ink} stroke="none" />
        <circle cx="51" cy="44" r="2" fill={ink} stroke="none" />
      </g>
    );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      stroke={ink}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d="M22 40 Q22 22 44 22 Q66 22 66 40 Q66 60 44 64 Q22 60 22 40 Z" />
      <path d="M24 30 Q14 36 18 50 Q22 48 26 44" />
      <path d="M64 30 Q74 36 70 50 Q66 48 62 44" />
      <path d="M41 50 Q44 53 47 50 Q47 54 44 54 Q41 54 41 50 Z" fill={ink} />
      <path d="M44 54 L44 56" />
      {eyes}
      {mouths[mood] ?? mouths.happy}
      <circle cx="30" cy="52" r="1.5" fill="#E8A0A0" stroke="none" opacity="0.6" />
      <circle cx="58" cy="52" r="1.5" fill="#E8A0A0" stroke="none" opacity="0.6" />
    </svg>
  );
}
