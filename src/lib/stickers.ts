// Center-collage decoration. Purely visual — these emoji are scattered art, not
// navigation. Positions are % of the board; size in px; rot in deg.
// Swap an emoji for a cut-out later by changing `art` to an <img> in Board.tsx.
export type Sticker = { art: string; left: number; top: number; size: number; rot: number };

export const STICKERS: Sticker[] = [
  { art: '🥾', left: 8, top: 6, size: 68, rot: -14 },
  { art: '📷', left: 72, top: 3, size: 54, rot: 11 },
  { art: '🍛', left: 30, top: 20, size: 46, rot: 7 },
  { art: '🗻', left: 86, top: 26, size: 60, rot: -8 },
  { art: '🎞️', left: 4, top: 40, size: 44, rot: 16 },
  { art: '🧴', left: 80, top: 50, size: 42, rot: -11 },
  { art: '🌱', left: 16, top: 66, size: 52, rot: 9 },
  { art: '🪨', left: 66, top: 70, size: 46, rot: -6 },
  { art: '☕️', left: 40, top: 80, size: 40, rot: 13 },
  { art: '🐕', left: 88, top: 80, size: 50, rot: -9 },
  { art: '📗', left: 2, top: 84, size: 40, rot: 6 },
  { art: '🏔️', left: 52, top: 4, size: 44, rot: -13 },
  { art: '📕', left: 24, top: 44, size: 38, rot: -5 },
  { art: '😴', left: 60, top: 44, size: 36, rot: 10 },
  { art: '🍵', left: 44, top: 60, size: 42, rot: -7 },
];
