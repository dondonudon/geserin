import type { Metadata } from 'next';
import { ServicePage } from '@/components/ServicePage';
import { SERVICE_CONTENT } from '@/content/services';
import { getDictionary } from '@/i18n';
import { buildServiceMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');
const service = SERVICE_CONTENT.murah;

export const metadata: Metadata = buildServiceMetadata(service);

/** Target query: "jasa pindah murah semarang". */
export default function JasaPindahMurahSemarangPage() {
  return <ServicePage dict={dict} service={service} />;
}
