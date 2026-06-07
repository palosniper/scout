import {
  CHAR_GRADIENTS,
  CHAR_COLOR_KEYS,
  parseChar,
  charFromName,
  getInitials,
} from '@/lib/avatar';

// Body shapes (the blob outline) — 4 variations
function Body({ face, fill, stroke }: { face: number; fill: string; stroke: string }) {
  switch (face) {
    case 1: // tall rounded
      return <rect x="24" y="18" width="52" height="64" rx="26" fill={fill} stroke={stroke} strokeWidth="3" />;
    case 2: // wide blob
      return <path d="M50 20C72 20 82 36 82 54C82 74 68 84 50 84C32 84 18 74 18 54C18 36 28 20 50 20Z" fill={fill} stroke={stroke} strokeWidth="3" />;
    case 3: // egg with ears
      return (
        <>
          <circle cx="34" cy="26" r="9" fill={fill} stroke={stroke} strokeWidth="3" />
          <circle cx="66" cy="26" r="9" fill={fill} stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="56" rx="30" ry="28" fill={fill} stroke={stroke} strokeWidth="3" />
        </>
      );
    default: // round
      return <circle cx="50" cy="52" r="32" fill={fill} stroke={stroke} strokeWidth="3" />;
  }
}

// Eyes — 5 variations
function Eyes({ eyes }: { eyes: number }) {
  const c = '#1f2937';
  switch (eyes) {
    case 1: // wide
      return (
        <>
          <circle cx="40" cy="50" r="5" fill="#fff" /><circle cx="40" cy="51" r="2.6" fill={c} />
          <circle cx="60" cy="50" r="5" fill="#fff" /><circle cx="60" cy="51" r="2.6" fill={c} />
        </>
      );
    case 2: // happy arcs
      return (
        <>
          <path d="M35 51C37 47 43 47 45 51" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M55 51C57 47 63 47 65 51" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case 3: // sleepy
      return (
        <>
          <path d="M35 50H45" stroke={c} strokeWidth="3" strokeLinecap="round" />
          <path d="M55 50H65" stroke={c} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 4: // big sparkle
      return (
        <>
          <circle cx="40" cy="50" r="6" fill={c} /><circle cx="42" cy="48" r="2" fill="#fff" />
          <circle cx="60" cy="50" r="6" fill={c} /><circle cx="62" cy="48" r="2" fill="#fff" />
        </>
      );
    default: // dots
      return (
        <>
          <circle cx="40" cy="50" r="3.5" fill={c} />
          <circle cx="60" cy="50" r="3.5" fill={c} />
        </>
      );
  }
}

// Mouth — 5 variations
function Mouth({ mouth }: { mouth: number }) {
  const c = '#1f2937';
  switch (mouth) {
    case 1: // big smile
      return <path d="M40 62C44 69 56 69 60 62" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />;
    case 2: // small o
      return <circle cx="50" cy="63" r="3.5" fill={c} />;
    case 3: // cat smile
      return <path d="M42 62C45 65 48 65 50 62C52 65 55 65 58 62" stroke={c} strokeWidth="2.6" fill="none" strokeLinecap="round" />;
    case 4: // tongue
      return (
        <>
          <path d="M42 62C46 67 54 67 58 62" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="53" cy="65" r="3" fill="#f87171" />
        </>
      );
    default: // neutral line
      return <path d="M44 63H56" stroke={c} strokeWidth="3" strokeLinecap="round" />;
  }
}

export function Avatar({
  name,
  avatar,
  size = 44,
}: {
  name: string;
  avatar: string | null;
  size?: number;
}) {
  const parsed = parseChar(avatar);

  // No character chosen → initials with deterministic color
  if (!parsed) {
    const c = charFromName(name);
    const [from, to] = CHAR_GRADIENTS[c.color] ?? CHAR_GRADIENTS.violet;
    return (
      <div
        className="rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ width: size, height: size, background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <span className="text-white font-semibold" style={{ fontSize: size * 0.34 }}>
          {getInitials(name)}
        </span>
      </div>
    );
  }

  const [from, to] = CHAR_GRADIENTS[parsed.color] ?? CHAR_GRADIENTS.violet;
  const gid = `g-${parsed.color}`;

  return (
    <div
      className="rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${from}22, ${to}22)` }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <Body face={parsed.face} fill={`url(#${gid})`} stroke={to} />
        <Eyes eyes={parsed.eyes} />
        <Mouth mouth={parsed.mouth} />
      </svg>
    </div>
  );
}
