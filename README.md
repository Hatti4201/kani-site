# KANI — personal archive

A geokash-inspired personal archive. Left-rail categories, a center emoji
collage, a bilingual (EN / 中文) toggle, and an explore / work dual mode.

Built with **Next.js 15 (App Router)** · **Velite** (content) · **next-intl** (i18n).

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

- English lives at the root: `/`, `/software/ai-closet`, `/surprise`
- Chinese is prefixed: `/zh`, `/zh/software/ai-closet`
- Production build: `npm run build && npm start`

> Velite runs automatically inside `next dev` / `next build` (wired in
> `next.config.mjs`). You don't run it separately. If you ever want a standalone
> content watch, `npm run velite`.

---

## Where things live

```
content/entries/<category>/<slug>.mdx   ← all your content (one file = one drawer item)
messages/en.json · zh.json              ← UI strings (nav, category names, buttons)
src/
  app/[locale]/
    page.tsx            ← homepage (server): reads Velite, hands rail data to the client shell
    ArchiveShell.tsx    ← client: rail collapse, mode toggle, language switch, surprise
    archive.module.css  ← all the archive styling
    [category]/[slug]/page.tsx  ← entry detail page (bilingual fallback + badge)
    surprise/page.tsx   ← the sneezing-cat easter egg
    layout.tsx          ← sets <html lang>, provides next-intl messages
  lib/
    categories.ts       ← the 7 categories, in order (single source of truth)
    content.ts          ← group by category, derive counts, resolve title/body
    stickers.ts         ← center-collage emoji positions (purely visual)
  i18n/                 ← next-intl routing / navigation / request config
  middleware.ts         ← locale detection + routing
velite.config.ts        ← the Zod schema for an entry
```

---

## Add or edit content

Every entry is one MDX file. Frontmatter is validated by Zod at build time —
a typo in `category` or a missing `title` fails the build loudly (that's on purpose).

```mdx
---
category: software        # must be one of the 7 in src/lib/categories.ts
icon: "🧥"                 # emoji now; a "/static/..." image path later
title:                    # REQUIRED, bilingual
  en: AI Closet
  zh: AI Closet
summary:                  # optional one-liner, either language optional
  en: A wardrobe that thinks.
  zh: 会思考的衣柜。
order: 1                  # sort within the category (lower = earlier)
# external: https://...   # for link-only items (Instagram etc.) — rail shows ↗
# tbd: true               # not-written-yet; renders greyed and sorts last
---

Your MDX body goes here (optional — an entry can ship title-only).
```

**Counts are automatic.** `Software (6)` etc. is derived from the number of
files in that category. Never hand-write a count.

**Bilingual policy.** `title` must have both `en` and `zh`. The body and
`summary` can be one language only — the site falls back to the other and shows
an `EN only` / `ZH only` badge. This is what lets you ship the site complete
while translating content gradually. Don't block on translating everything.

---

## Swap emoji → your own cut-outs (later)

The `icon` field already accepts an image path. When you have transparent
cut-out webp files:

1. Drop them in `public/static/` (or let Velite process them from content).
2. Change the frontmatter: `icon: "/static/boot.webp"` instead of `icon: "🥾"`.
3. In `ArchiveShell.tsx`, where the icon renders (`<span className={styles.ic}>{e.icon}</span>`),
   branch on whether `e.icon` starts with `/` → render `<img>` instead of text.

The center-collage stickers live in `src/lib/stickers.ts` — same idea, swap the
`art` string for an image path and render an `<img>` in the board loop.

---

## The `/work` layer

Toggle it from `Settings> → mode → work`. Right now it's three empty slots
(Selected Work / Experience / Resume). Fill them in the `WorkPanel` component at
the bottom of `ArchiveShell.tsx`. Because English is unprefixed, you can hand a
recruiter `yourdomain.com/?mode=work` once you wire the mode into the URL (it's
local state today).

---

## Notes / decisions baked in

- **Next.js pinned to 15.4.10** — the fully-patched release for CVE-2025-66478
  (RCE) plus the Dec-11 DoS / source-exposure CVEs. Don't downgrade below this.
- **Turbopack-safe Velite** — Velite's webpack plugin doesn't run under
  Turbopack, so `next.config.mjs` calls `velite.build()` directly at dev/build.
- **`localePrefix: 'as-needed'`** — English URLs stay clean for recruiters,
  Chinese lives under `/zh`.
- **Chinese font is currently Noto Sans SC**, not the planned Sarasa Mono SC.
  Sarasa gives the CJK text the same monospace "terminal" feel as the Latin
  DM Mono, but it's a huge font that needs `cn-font-split` subsetting to self-host.
  That's a deliberate later step — see the plan.

---

## Deploy

Push to GitHub, import on Vercel, done. No env vars needed — content is fixed at
build time. Add your real domain in Vercel for the `hreflang` / sitemap to be
meaningful.
