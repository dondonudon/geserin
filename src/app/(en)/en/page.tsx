import { LandingPage } from '@/components/LandingPage';
import { getDictionary } from '@/i18n';

export default function HomePageEn() {
  return <LandingPage dict={getDictionary('en')} />;
}
