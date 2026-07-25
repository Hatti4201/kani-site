import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { groupedArchive, type Entry } from '@/lib/content';
import ArchiveShell, { type RailGroup, type RailEntry } from './ArchiveShell';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // Flatten Velite entries into rail-ready rows on the server.
  const groups: RailGroup[] = groupedArchive().map((g): RailGroup => ({
    category: g.category,
    count: g.count,
    items: g.items.map((e: Entry): RailEntry => ({
      icon: e.icon,
      titleEn: e.title.en,
      titleZh: e.title.zh,
      href: e.permalink,
      external: e.external,
      tbd: e.tbd,
    })),
  }));

  return <ArchiveShell groups={groups} locale={locale as Locale} />;
}
