import './globals.css';
import type { ReactNode } from 'react';

// The real <html>/<body> live in [locale]/layout so we can set lang per locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
