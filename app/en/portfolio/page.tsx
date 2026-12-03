import type { Metadata } from 'next';
import PortfolioListView from '@/components/portfolio/PortfolioListView';

export const metadata: Metadata = {
  title: 'Portfolio - Balltagu is Cute',
  description: 'All work by Balltagu: four-panel comics, emoticons, KakaoTalk themes and more',
};

export default function PortfolioPage() {
  return <PortfolioListView lang="en" />;
}
