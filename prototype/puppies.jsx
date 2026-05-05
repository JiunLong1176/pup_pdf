/* Original line-art puppy doodles. Hand-drawn SVG paths in a simple ink style.
   These are intentionally loose / charming — no specific character IP. */

const Puppy = ({ size = 80, ink = '#3A2E22', stroke = 2.2, mood = 'happy', style = {} }) => {
  // Different mood -> different mouth/eyes
  const mouths = {
    happy: <path d="M40 56 Q44 60 48 56" />,
    smile: <path d="M38 55 Q44 62 50 55" />,
    o: <ellipse cx="44" cy="58" rx="2.5" ry="3" fill={ink} stroke="none" />,
    tongue: <g>
      <path d="M38 55 Q44 62 50 55" />
      <path d="M42 60 Q44 66 46 60" fill="#E8A0A0" stroke={ink} strokeWidth="1.5" />
    </g>,
  };
  const eyes = mood === 'sleepy'
    ? <g><path d="M34 44 Q37 46 40 44" /><path d="M48 44 Q51 46 54 44" /></g>
    : <g><circle cx="37" cy="44" r="2" fill={ink} stroke="none" /><circle cx="51" cy="44" r="2" fill={ink} stroke="none" /></g>;
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none"
      stroke={ink} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {/* head */}
      <path d="M22 40 Q22 22 44 22 Q66 22 66 40 Q66 60 44 64 Q22 60 22 40 Z" />
      {/* left ear */}
      <path d="M24 30 Q14 36 18 50 Q22 48 26 44" />
      {/* right ear */}
      <path d="M64 30 Q74 36 70 50 Q66 48 62 44" />
      {/* nose */}
      <path d="M41 50 Q44 53 47 50 Q47 54 44 54 Q41 54 41 50 Z" fill={ink} />
      {/* nose to mouth line */}
      <path d="M44 54 L44 56" />
      {eyes}
      {mouths[mood] || mouths.happy}
      {/* cheek blush dots */}
      <circle cx="30" cy="52" r="1.5" fill="#E8A0A0" stroke="none" opacity="0.6" />
      <circle cx="58" cy="52" r="1.5" fill="#E8A0A0" stroke="none" opacity="0.6" />
    </svg>
  );
};

// Small full-body puppy (sitting)
const SittingPuppy = ({ size = 120, ink = '#3A2E22', stroke = 2.2, style = {} }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 120 132" fill="none"
    stroke={ink} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {/* body */}
    <path d="M36 80 Q30 110 50 116 Q70 120 84 116 Q98 110 92 80" />
    {/* front legs */}
    <path d="M52 110 L52 124 Q52 126 56 126 L60 126" />
    <path d="M72 110 L72 124 Q72 126 76 126 L80 126" />
    {/* back paw */}
    <path d="M86 116 Q96 118 96 110" />
    {/* tail */}
    <path d="M92 86 Q104 78 100 66" />
    {/* head */}
    <path d="M30 50 Q30 28 56 28 Q82 28 82 50 Q82 74 56 78 Q30 74 30 50 Z" />
    {/* ears */}
    <path d="M32 38 Q22 46 26 62 Q32 60 36 54" />
    <path d="M80 38 Q90 46 86 62 Q80 60 76 54" />
    {/* face */}
    <circle cx="46" cy="52" r="2" fill={ink} />
    <circle cx="66" cy="52" r="2" fill={ink} />
    <path d="M53 60 Q56 63 59 60 Q59 65 56 65 Q53 65 53 60 Z" fill={ink} />
    <path d="M56 65 L56 67" />
    <path d="M50 67 Q56 73 62 67" />
    {/* collar */}
    <path d="M40 76 Q56 84 76 76" stroke="#D4A574" strokeWidth="3" />
    <circle cx="58" cy="82" r="2" fill="#D4A574" stroke="none" />
  </svg>
);

// Sleeping puppy curled up
const SleepingPuppy = ({ size = 140, ink = '#3A2E22', stroke = 2.2, style = {} }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 140 98" fill="none"
    stroke={ink} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {/* body curl */}
    <path d="M30 70 Q30 50 60 46 Q92 44 110 60 Q120 76 100 86 Q70 92 50 88 Q26 84 30 70 Z" />
    {/* tail tucked */}
    <path d="M104 70 Q116 64 110 54" />
    {/* head resting */}
    <path d="M22 60 Q14 50 24 42 Q40 36 50 50 Q52 64 38 68 Q26 70 22 60 Z" />
    {/* ear flop */}
    <path d="M28 44 Q20 34 12 42 Q14 50 22 50" />
    {/* sleeping eye */}
    <path d="M30 56 Q34 58 38 56" />
    {/* nose */}
    <ellipse cx="22" cy="58" rx="2" ry="1.6" fill={ink} stroke="none" />
    {/* zzz */}
    <text x="60" y="30" fontFamily="Caveat, cursive" fontSize="22" fill={ink} stroke="none">z</text>
    <text x="74" y="22" fontFamily="Caveat, cursive" fontSize="18" fill={ink} stroke="none">z</text>
    <text x="86" y="14" fontFamily="Caveat, cursive" fontSize="14" fill={ink} stroke="none">z</text>
  </svg>
);

// Running/walking puppy (for combining animation)
const RunningPuppy = ({ size = 120, ink = '#3A2E22', stroke = 2.2, frame = 0, style = {} }) => {
  // frame 0 vs 1 -> swap leg positions
  const legA = frame === 0 ? "M50 100 L46 118" : "M50 100 L54 118";
  const legB = frame === 0 ? "M64 100 L70 118" : "M64 100 L60 118";
  const legC = frame === 0 ? "M80 100 L86 118" : "M80 100 L78 118";
  const legD = frame === 0 ? "M94 100 L90 118" : "M94 100 L98 118";
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 130 118" fill="none"
      stroke={ink} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {/* body */}
      <path d="M40 88 Q40 74 70 72 Q100 70 104 88 Q104 100 88 102 Q60 104 44 100 Q36 96 40 88 Z" />
      {/* tail wag */}
      <path d={frame === 0 ? "M104 80 Q118 72 116 60" : "M104 80 Q118 86 122 76"} />
      {/* head */}
      <path d="M16 78 Q12 60 32 56 Q50 56 50 76 Q48 90 30 90 Q18 88 16 78 Z" />
      {/* ear */}
      <path d="M28 60 Q22 48 14 56 Q14 66 22 68" />
      {/* eye */}
      <circle cx="28" cy="74" r="1.6" fill={ink} />
      {/* nose */}
      <ellipse cx="14" cy="74" rx="2.2" ry="1.8" fill={ink} stroke="none" />
      {/* mouth open */}
      <path d="M18 78 Q22 82 26 80" />
      {/* tongue */}
      <path d="M18 79 Q20 84 22 80" stroke="#E8A0A0" />
      {/* legs */}
      <path d={legA} />
      <path d={legB} />
      <path d={legC} />
      <path d={legD} />
    </svg>
  );
};

// Tiny paw print
const Paw = ({ size = 24, color = '#D4A574', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <ellipse cx="12" cy="16" rx="5" ry="4.2" />
    <ellipse cx="5" cy="11" rx="2.2" ry="2.8" />
    <ellipse cx="19" cy="11" rx="2.2" ry="2.8" />
    <ellipse cx="9" cy="6" rx="2" ry="2.5" />
    <ellipse cx="15" cy="6" rx="2" ry="2.5" />
  </svg>
);

// Bone shape
const Bone = ({ size = 24, color = '#D4A574', style = {} }) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 48 24" fill={color} style={style}>
    <path d="M8 4 Q2 4 2 9 Q2 12 5 12 Q2 13 2 16 Q2 21 8 21 Q12 21 13 17 L35 17 Q36 21 40 21 Q46 21 46 16 Q46 13 43 12 Q46 12 46 9 Q46 4 40 4 Q36 4 35 8 L13 8 Q12 4 8 4 Z" />
  </svg>
);

// Heart
const Heart = ({ size = 16, color = '#C9695B', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} style={style}>
    <path d="M8 14 Q1 9 1 5 Q1 2 4 2 Q6.5 2 8 4.5 Q9.5 2 12 2 Q15 2 15 5 Q15 9 8 14 Z" />
  </svg>
);

window.Puppy = Puppy;
window.SittingPuppy = SittingPuppy;
window.SleepingPuppy = SleepingPuppy;
window.RunningPuppy = RunningPuppy;
window.Paw = Paw;
window.Bone = Bone;
window.Heart = Heart;
