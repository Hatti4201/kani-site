import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh'],
  defaultLocale: 'en',
  // 'as-needed' => "/about" for en (no prefix), "/zh/about" for zh.
  // Keeps recruiter-facing English URLs clean; zh lives under /zh.
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
