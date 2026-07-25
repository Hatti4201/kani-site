import { defineConfig, defineCollection, s } from 'velite';
import { CATEGORIES } from './src/lib/categories';

/**
 * One archive entry = one drawer item.
 *
 * Bilingual strategy (decided in planning):
 *   - `title` is REQUIRED and bilingual (en + zh) — it shows in the rail in both langs.
 *   - `body` (the MDX detail) is per-locale and OPTIONAL. A missing locale falls back
 *     to the other one at render time and shows an "EN only" / "ZH only" badge.
 *     This is what lets the site ship complete while content is half-translated.
 *
 * `icon` accepts either an emoji string ("🧥") now, or an image path ("/stickers/coat.webp")
 * later — swapping a placeholder for a real cut-out is a one-field diff, no refactor.
 */
const entries = defineCollection({
  name: 'Entry',
  pattern: 'entries/**/*.mdx',
  schema: s
    .object({
      // s.path() gives the file path relative to the collection root
      // (e.g. "software/ai-closet"); we take the last segment as the slug.
      path: s.path(),
      category: s.enum(CATEGORIES),
      icon: s.string(), // emoji today, image path tomorrow
      title: s.object({
        en: s.string(),
        zh: s.string(),
      }),
      // optional short one-liner shown under the title on the detail page
      summary: s
        .object({
          en: s.string().optional(),
          zh: s.string().optional(),
        })
        .optional(),
      // external link entries (Instagram / 小红书 / exhibition) — rail shows a ↗
      external: s.string().url().optional(),
      // not-yet-written entries render with a TBD treatment and sort last
      tbd: s.boolean().default(false),
      // manual ordering within a category (lower = earlier); default keeps file order
      order: s.number().default(0),
      // the localized MDX body; both optional so an entry can ship in one language
      metadata: s.metadata(),
    })
    .transform((data) => {
      const slug = data.path.split('/').pop()!;
      return {
        ...data,
        slug,
        permalink: `/${data.category}/${slug}`,
      };
    }),
});

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { entries },
  mdx: {
    // keep it simple for now; plugins (rehype-pretty-code etc.) can be added later
  },
});
