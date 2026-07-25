// Single source of truth for category order + slugs.
// Kept in its own tiny module (not velite.config.ts) so importing it into a
// page/component never drags Velite + esbuild into the client bundle.
export const CATEGORIES = [
  'software',
  'outside',
  'film',
  'daily',
  'things',
  'other',
  'contact',
] as const;

export type Category = (typeof CATEGORIES)[number];
