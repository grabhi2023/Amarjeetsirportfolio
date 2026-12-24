import CardSpotlightPatents from '@/components/NewCom/Petents';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('patents');

export default function Page() {
  return <CardSpotlightPatents />;
}