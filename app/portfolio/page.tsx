import type { Metadata } from 'next';
import PortfolioListView from '@/components/portfolio/PortfolioListView';

export const metadata: Metadata = {
  title: 'Portfolio - 볼따구는 귀여워',
  description: '볼따구는 귀여워의 네컷만화, 이모티콘, 카카오톡 테마 등 전체 작업물',
};

export default function PortfolioPage() {
  return <PortfolioListView lang="ko" />;
}
