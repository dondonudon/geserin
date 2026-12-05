import type { Metadata } from 'next';
import { AreaPage } from '@/components/AreaPage';
import { AREA_CONTENT } from '@/content/areas';
import { getDictionary } from '@/i18n';
import { buildAreaMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');
const area = AREA_CONTENT.magelang;

export const metadata: Metadata = buildAreaMetadata(area);

export default function JasaPindahMagelangPage() {
  return <AreaPage dict={dict} area={area} />;
}
