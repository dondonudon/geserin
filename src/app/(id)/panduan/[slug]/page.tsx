import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuidePage } from '@/components/GuidePage';
import { GUIDE_SLUG, GUIDE_ORDER, type GuideId } from '@/config/guides';
import { GUIDE_CONTENT } from '@/content/guides';
import { getDictionary } from '@/i18n';
import { buildGuideMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');

export const dynamicParams = false;

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GUIDE_ORDER.map((id) => ({ slug: GUIDE_SLUG[id] }));
}

function findGuide(slug: string) {
  const id = (Object.keys(GUIDE_SLUG) as GuideId[]).find((key) => GUIDE_SLUG[key] === slug);

  return id ? GUIDE_CONTENT[id] : undefined;
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);

  return guide ? buildGuideMetadata(guide) : {};
}

export default async function PanduanGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = findGuide(slug);

  if (!guide) notFound();

  return <GuidePage dict={dict} guide={guide} />;
}
