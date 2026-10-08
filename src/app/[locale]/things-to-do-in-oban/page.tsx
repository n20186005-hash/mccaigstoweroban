import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import TopicPage, { buildTopicMetadata } from '@/components/TopicPage';

const SLUG = 'things-to-do-in-oban' as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildTopicMetadata(locale as Locale, SLUG) as Metadata;
}

export default async function ThingsToDoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <TopicPage slug={SLUG} />;
}
