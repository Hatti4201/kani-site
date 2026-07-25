import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

// Static, non-dynamic segment. Because [category] is a sibling dynamic segment,
// Next resolves this static route first — no collision — as long as
// generateStaticParams for [category] never emits "surprise" (it can't: there's
// no category by that name).
export default async function Surprise({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main
      style={{
        minHeight: '80vh',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: 30,
      }}
    >
      <div>
        <pre style={{ fontSize: 14, lineHeight: 1.15, color: 'var(--ink)' }}>
{` /\\_/\\
( -.- )   ...
 =(_)=    achoo!  🤧
  (   )`}
        </pre>
        <p style={{ color: 'var(--dim)', fontSize: 13, margin: '18px 0' }}>
          {locale === 'zh'
            ? '这只猫让我打喷嚏。我还是爱它。'
            : 'This cat makes me sneeze. I love it anyway.'}
        </p>
        <Link
          href="/"
          style={{ fontSize: 12, borderBottom: '1px solid var(--line)' }}
        >
          {locale === 'zh' ? '← 返回' : '← back'}
        </Link>
      </div>
    </main>
  );
}
