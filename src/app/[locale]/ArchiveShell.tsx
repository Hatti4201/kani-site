'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import type { Category } from '@/lib/content';
import { STICKERS } from '@/lib/stickers';
import styles from './archive.module.css';

// Shape passed down from the server component (already localized-safe).
export type RailEntry = {
  icon: string;
  titleEn: string;
  titleZh: string;
  href: string;
  external?: string;
  tbd: boolean;
};
export type RailGroup = { category: Category; count: number; items: RailEntry[] };

export default function ArchiveShell({
  groups,
  locale,
}: {
  groups: RailGroup[];
  locale: Locale;
}) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  const [mode, setMode] = useState<'explore' | 'work'>('explore');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [openCats, setOpenCats] = useState<Set<string>>(
    () => new Set(groups.map((g) => g.category)),
  );

  const toggleCat = (c: string) =>
    setOpenCats((prev) => {
      const next = new Set(prev);
      next.has(c) ? next.delete(c) : next.add(c);
      return next;
    });

  const setAll = (open: boolean) =>
    setOpenCats(open ? new Set(groups.map((g) => g.category)) : new Set());

  const switchLang = () => {
    const target: Locale = locale === 'en' ? 'zh' : 'en';
    // Preserve the current path; next-intl swaps the locale prefix for us.
    router.replace(pathname, { locale: target });
  };

  const surprise = () => {
    const all = groups.flatMap((g) => g.items);
    const pick = all[Math.floor(Math.random() * all.length)];
    const el = document.querySelector<HTMLElement>(`[data-href="${pick.href}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('sticker-hover');
      setTimeout(() => el.classList.remove('sticker-hover'), 1000);
    }
  };

  const label = (e: RailEntry) => (locale === 'zh' ? e.titleZh : e.titleEn);

  return (
    <>
      <div className={styles.mark} aria-label="KANI">
        {'KANI'.split('').map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>

      <div className={styles.shell}>
        {/* ---- left rail ---- */}
        <aside className={styles.rail}>
          {groups.map((g) => {
            const open = openCats.has(g.category);
            return (
              <section
                key={g.category}
                className={`${styles.cat} ${open ? '' : styles.catClosed}`}
              >
                <div
                  className={styles.catHead}
                  role="button"
                  tabIndex={0}
                  aria-expanded={open}
                  onClick={() => toggleCat(g.category)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCat(g.category);
                    }
                  }}
                >
                  <span className={styles.chev}>▾</span>
                  <span>{t(`categories.${g.category}`)}</span>
                  <span className={styles.fill} />
                  <span className={styles.count}>({g.count})</span>
                </div>
                <ol className={styles.list}>
                  {g.items.map((e) => {
                    const inner = (
                      <>
                        <span className={styles.ic}>{e.icon}</span>
                        <span
                          className={`${styles.title} ${e.tbd ? styles.tbd : ''}`}
                        >
                          {label(e)}
                          {e.external && <span className={styles.ext}>↗</span>}
                        </span>
                      </>
                    );
                    return (
                      <li key={e.href}>
                        {e.external ? (
                          <a
                            className={`${styles.row} sticker-hover-target`}
                            href={e.external}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-href={e.href}
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            className={`${styles.row} sticker-hover-target`}
                            href={e.href}
                            data-href={e.href}
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </aside>

        {/* ---- center ---- */}
        <div>
          {mode === 'explore' ? (
            <div className={styles.board}>
              {STICKERS.map((s, i) => (
                <span
                  key={i}
                  className={styles.stickerObj}
                  aria-hidden="true"
                  style={{
                    left: `${s.left}%`,
                    top: `${s.top}%`,
                    fontSize: `${s.size}px`,
                    transform: `rotate(${s.rot}deg)`,
                    animationDelay: `${(i * 0.6).toFixed(1)}s`,
                  }}
                >
                  {s.art}
                </span>
              ))}
              <div className={styles.mid}>
                <div className={styles.catArt} aria-hidden="true">
                  {'  /\\_/\\\n / \u25d4   \u25d4 \\\n( >  \u25bc  < )\n \\   \u25e0   /\n  =\u25b7 \u25cb \u25c1=\n /       \\'}
                </div>
                <Link href="/surprise" className={styles.surprise}>
                  {t('site.surprise')}
                </Link>
              </div>
            </div>
          ) : (
            <WorkPanel />
          )}
        </div>
      </div>

      <p className={styles.blurb}>{t('site.blurb')}</p>

      {settingsOpen && (
        <div className={styles.settings}>
          <div className={styles.panel}>
            <span className={styles.lbl}>{t('settings.language')}</span>
            <button className={styles.menuBtn} onClick={switchLang}>
              EN / 中文
            </button>
            <span className={styles.lbl}>{t('settings.mode')}</span>
            <button
              className={`${styles.menuBtn} ${mode === 'work' ? styles.pressed : ''}`}
              aria-pressed={mode === 'work'}
              onClick={() => setMode(mode === 'work' ? 'explore' : 'work')}
            >
              {t('settings.work')}
            </button>
            <span className={styles.lbl}>{t('settings.drawers')}</span>
            <button className={styles.menuBtn} onClick={() => setAll(true)}>
              {t('settings.allOpen')}
            </button>
            <button className={styles.menuBtn} onClick={() => setAll(false)}>
              {t('settings.collapsed')}
            </button>
          </div>
        </div>
      )}

      <nav className={styles.menu}>
        <span className="mono">KANI.com</span>
        <button
          className={styles.menuBtn}
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((v) => !v)}
        >
          {t('menu.settings')}
        </button>
        <span className={styles.sp} />
        <span>{t('menu.menu')}</span>
        <span className={styles.transport} aria-hidden="true">
          ⏯︎⏮︎⏭︎
        </span>
        <button className={styles.menuBtn} onClick={surprise} title="surprise">
          🎲
        </button>
      </nav>

      <p className={styles.copyright}>{t('site.copyright')}</p>
    </>
  );
}

function WorkPanel() {
  const t = useTranslations('work');
  return (
    <div style={{ padding: '20px 0' }}>
      {(['selectedWork', 'experience', 'resume'] as const).map((k) => (
        <div key={k}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: '0.18em',
              margin: '16px 0 8px',
              fontWeight: 500,
            }}
          >
            {t(k)}
          </div>
          <div
            style={{
              border: '1.5px dashed var(--line)',
              padding: 18,
              color: 'var(--dim)',
              fontSize: 12,
              background: 'var(--paper-tint)',
            }}
          >
            {t('placeholder')}
          </div>
        </div>
      ))}
    </div>
  );
}
