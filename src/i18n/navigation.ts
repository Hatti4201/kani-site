import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// Use THESE, not next/link and next/navigation, everywhere in the app.
// They keep the active pathname when the user flips EN <-> 中文, so a language
// switch on a deep page (e.g. /outside/mission-peak) stays on that page instead
// of bouncing back to the homepage.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
