import { permanentRedirect } from 'next/navigation';

// `/` is excluded from the middleware matcher so that this permanent redirect
// is served instead of a temporary one, keeping SEO signals on `/en`.
export default function RootPage() {
  permanentRedirect('/en');
}
