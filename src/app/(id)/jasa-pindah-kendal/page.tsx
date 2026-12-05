import type { Metadata } from 'next';
import { AreaPage } from '@/components/AreaPage';
import { AREA_CONTENT } from '@/content/areas';
import { getDictionary } from '@/i18n';
import { buildAreaMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');
const area = AREA_CONTENT.kendal;

export const metadata: Metadata = buildAreaMetadata(area);

export default function JasaPindahKendalPage() {
  return <AreaPage dict={dict} area={area} />;
}
