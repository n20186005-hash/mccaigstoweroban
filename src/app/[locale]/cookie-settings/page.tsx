import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import CookieSettingsClient from './CookieSettingsClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const zhUrl = `${SITE_URL}/zh/cookie-settings`;
  const enUrl = `${SITE_URL}/en/cookie-settings`;

  return {
    metadataBase: new URL(SITE_URL),
    // No search value — keep out of the index.
    robots: { index: false, follow: true },
    alternates: {
      canonical: enUrl,
      languages: {
        zh: zhUrl,
        en: enUrl,
        'x-default': enUrl,
      },
    },
  };
}

export default async function CookiePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CookieSettingsClient />;
}
