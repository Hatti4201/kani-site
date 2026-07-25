import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { allEntries, findEntry } from '@/lib/content';
import { CATEGORIES } from '@/lib/categories';

// Pre-render every entry for every locale. `contact` items are external-only and
// have no detail page, so they're skipped by the filter in generateStaticParams.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    allEntries
      .filter((e) => !e.external)
      .map((e) => ({
        locale,
        category: e.category,
        slug: e.slug,
      })),
  );
}

export default async function EntryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  if (!(CATEGORIES as readonly string[]).includes(category)) notFound();
  setRequestLocale(locale);

  const entry = findEntry(category, slug);
  if (!entry) notFound();

  const t = await getTranslations('entry');
  const loc = locale as Locale;

  const heading = entry.title[loc] ?? entry.title.en;
  const summary = entry.summary?.[loc] ?? entry.summary?.en;

  // Fallback badge: if the requested locale's title is missing we surface which
  // language the content is actually in. (Bodies use the same idea once wired.)
  const hasRequested = Boolean(entry.title[loc]);
  const badge = !hasRequested ? (loc === 'zh' ? t('enOnly') : t('zhOnly')) : null;

  return (
    <main
      style={{
        maxWidth: 680,
        margin: '0 auto',
        padding: '40px 30px 80px',
      }}
    >
      <Link href="/" style={{ fontSize: 12, color: 'var(--dim)' }}>
        ← {t('back')}
      </Link>

      <h1
        style={{
          fontSize: 26,
          margin: '20px 0 6px',
          display: 'flex',
          gap: 12,
          alignItems: 'baseline',
        }}
      >
        <span>{entry.icon}</span>
        <span>{heading}</span>
        {badge && (
          <span
            style={{
              fontSize: 10,
              border: '1px solid var(--hair)',
              color: 'var(--dim)',
              padding: '2px 6px',
              borderRadius: 2,
            }}
          >
            {badge}
          </span>
        )}
        {entry.tbd && (
          <span
            style={{
              fontSize: 10,
              border: '1px solid var(--hair)',
              color: 'var(--dim)',
              padding: '2px 6px',
              borderRadius: 2,
            }}
          >
            {t('tbd')}
          </span>
        )}
      </h1>

      {summary && (
        <p style={{ color: 'var(--dim)', fontSize: 13, marginBottom: 20 }}>
          {summary}
        </p>
      )}

      {entry.external && (
        <a
          href={entry.external}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 13, borderBottom: '1px solid var(--line)' }}
        >
          {t('visit')}
        </a>
      )}

      {/*
        MDX body rendering goes here once you add per-locale bodies.
        Velite gives entry.metadata (reading time etc.); the compiled MDX code
        would be rendered with an <MDXContent code={...} /> client component.
        Left as a marked slot so the skeleton builds with title-only entries.
      */}
    </main>
  );
}
