import type { Metadata } from 'next';
import { RoutePage } from '@/components/RoutePage';
import { ROUTE_CONTENT } from '@/content/routes';
import { getDictionary } from '@/i18n';
import { buildRouteMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');
const route = ROUTE_CONTENT.surabaya;

export const metadata: Metadata = buildRouteMetadata(route);

/** Target query: "jasa pindah semarang surabaya". */
export default function JasaPindahSemarangSurabayaPage() {
  return <RoutePage dict={dict} route={route} />;
}
