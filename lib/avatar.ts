// Character avatar system — cute blob creatures, generated as SVG.
// Stored in `avatar_url` as "char:3:5:2:violet". Format: char:<face>:<eyes>:<mouth>:<color>
// null = initials fallback.

export const CHAR_GRADIENTS: Record<string, [string, string]> = {
  violet: ['#a78bfa', '#7c3aed'],
  blue: ['#60a5fa', '#2563eb'],
  cyan: ['#22d3ee', '#0891b2'],
  pink: ['#f472b6', '#db2777'],
  rose: ['#fb7185', '#e11d48'],
  emerald: ['#34d399', '#059669'],
  amber: ['#fbbf24', '#d97706'],
  orange: ['#fb923c', '#ea580c'],
  indigo: ['#818cf8', '#4f46e5'],
  slate: ['#94a3b8', '#475569'],
};

export const CHAR_COLOR_KEYS = Object.keys(CHAR_GRADIENTS);
export const CHAR_FACE_COUNT = 4;
export const CHAR_EYE_COUNT = 5;
export const CHAR_MOUTH_COUNT = 5;

export function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || '?';
}

export function parseChar(avatar: string | null) {
  if (!avatar || !avatar.startsWith('char:')) return null;
  const [, face, eyes, mouth, color] = avatar.split(':');
  return {
    face: parseInt(face) || 0,
    eyes: parseInt(eyes) || 0,
    mouth: parseInt(mouth) || 0,
    color: color || 'violet',
  };
}

export function buildChar(face: number, eyes: number, mouth: number, color: string) {
  return `char:${face}:${eyes}:${mouth}:${color}`;
}

export function charFromName(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return {
    face: h % CHAR_FACE_COUNT,
    eyes: (h >> 3) % CHAR_EYE_COUNT,
    mouth: (h >> 6) % CHAR_MOUTH_COUNT,
    color: CHAR_COLOR_KEYS[(h >> 9) % CHAR_COLOR_KEYS.length],
  };
}

export function randomChar() {
  const r = (n: number) => Math.floor(Math.random() * n);
  return buildChar(
    r(CHAR_FACE_COUNT),
    r(CHAR_EYE_COUNT),
    r(CHAR_MOUTH_COUNT),
    CHAR_COLOR_KEYS[r(CHAR_COLOR_KEYS.length)]
  );
}
