import { entries as rawEntries } from '#site/content';
import { CATEGORIES, type Category } from './categories';
import type { Locale } from '@/i18n/routing';

export type { Category };

// Explicit shape mirroring the Velite schema. We define it here rather than
// inferring from `#site/content`, because the generated .velite/index.d.ts
// re-imports velite.config.ts (whose own relative imports don't resolve from
// inside .velite/), which would otherwise collapse the type to `any`.
export type Entry = {
  path: string;
  slug: string;
  permalink: string;
  category: Category;
  icon: string;
  title: { en: string; zh: string };
  summary?: { en?: string; zh?: string };
  external?: string;
  tbd: boolean;
  order: number;
  metadata: { readingTime: number; wordCount: number };
};

const entries = rawEntries as Entry[];

/** All entries, typed. Use this instead of importing from '#site/content'. */
export const allEntries: Entry[] = entries;

/** Stable sort inside a category: real entries before TBD, then by `order`, then title. */
function sortEntries(a: Entry, b: Entry) {
  if (a.tbd !== b.tbd) return a.tbd ? 1 : -1;
  if (a.order !== b.order) return a.order - b.order;
  return a.title.en.localeCompare(b.title.en);
}

/** All entries in one category, sorted. */
export function entriesByCategory(cat: Category): Entry[] {
  return entries.filter((e) => e.category === cat).sort(sortEntries);
}

export type ArchiveGroup = { category: Category; count: number; items: Entry[] };

/** Categories in fixed order, each with its entries and a derived count. */
export function groupedArchive(): ArchiveGroup[] {
  return CATEGORIES.map((cat): ArchiveGroup => {
    const items = entriesByCategory(cat);
    return { category: cat, count: items.length, items };
  });
}

/** Find one entry by category + slug. */
export function findEntry(cat: string, slug: string): Entry | undefined {
  return entries.find((e) => e.category === cat && e.slug === slug);
}

/** Pick the localized title, always present (title is required bilingual). */
export function title(e: Entry, locale: Locale): string {
  return e.title[locale] ?? e.title.en;
}
