import { LandingPage } from '@/components/LandingPage';
import { getDictionary } from '@/i18n';

export default function HomePage() {
  return <LandingPage dict={getDictionary('id')} />;
}
