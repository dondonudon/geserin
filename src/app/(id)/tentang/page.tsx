import type { Metadata } from 'next';
import { AboutPage } from '@/components/AboutPage';
import { ABOUT_PAGE } from '@/content/about-page';
import { getDictionary } from '@/i18n';
import { buildAboutMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');

export const metadata: Metadata = buildAboutMetadata(ABOUT_PAGE);

/** Target queries: "tentang geserin", "pt pindah tanpa drama". */
export default function TentangPage() {
  return <AboutPage dict={dict} />;
}
