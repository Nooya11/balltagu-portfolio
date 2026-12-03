import type { Metadata } from 'next';
import PortfolioListView from '@/components/portfolio/PortfolioListView';

export const metadata: Metadata = {
  title: 'Portfolio - ボルタグはかわいい',
  description: 'ボルタグの4コマ漫画、スタンプ、カカオトークテーマなどの全作品',
};

export default function PortfolioPage() {
  return <PortfolioListView lang="ja" />;
}
