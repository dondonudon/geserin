import type { Metadata } from 'next';
import { EnMoversPage } from '@/components/EnMoversPage';
import { EN_MOVERS } from '@/content/en/movers';
import { getDictionary } from '@/i18n';
import { buildEnMoversMetadata } from '@/lib/service-metadata';

const dict = getDictionary('en');

export const metadata: Metadata = buildEnMoversMetadata(EN_MOVERS);

/**
 * Target queries: "movers semarang", "english speaking movers semarang",
 * "office relocation semarang".
 *
 * Lives inside the `(en)` group so it inherits `<html lang="en">`. The group
 * layout also sets the English default metadata, which this page overrides.
 */
export default function MoversSemarangEnPage() {
  return <EnMoversPage dict={dict} />;
}
