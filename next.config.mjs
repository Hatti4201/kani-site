import createNextIntlPlugin from 'next-intl/plugin';

// --- Velite: run at dev/build without a webpack plugin (Turbopack-safe) ---
// Next 15 defaults to Turbopack, where VeliteWebpackPlugin does not run.
// The supported pattern is to kick off Velite's programmatic build here.
const isDev = process.argv.includes('dev');
const isBuild = process.argv.includes('build');
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = '1';
  const { build } = await import('velite');
  await build({ watch: isDev, clean: !isDev });
}

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Velite emits typed data to .velite and we import it via the "#site/content" alias
  // (declared in tsconfig paths). Nothing else needed here.
};

export default withNextIntl(nextConfig);
