import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip all paths that should not be internationalized.
  // `/` (root) is skipped on purpose: it is handled by `app/page.tsx` which
  // issues a permanent redirect to the default locale (`/en`).
  matcher: ['/((?!api|_next|_vercel|.*\\..*).+)'],
};
