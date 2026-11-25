import type { Metadata } from 'next';
import { PricePage } from '@/components/PricePage';
import { PRICE_PAGE } from '@/content/pricing-page';
import { getDictionary } from '@/i18n';
import { buildPriceMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');

export const metadata: Metadata = buildPriceMetadata(PRICE_PAGE);

/** Target queries: "harga jasa pindah semarang", "biaya pindah rumah semarang". */
export default function HargaJasaPindahSemarangPage() {
  return <PricePage dict={dict} />;
}
