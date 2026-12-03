import type { Metadata } from 'next';
import StoreView from '@/components/store/StoreView';

export const metadata: Metadata = {
  title: 'Store - 볼따구는 귀여워',
  description: '볼따구는 귀여워의 이모티콘을 한곳에서 구매하세요',
};

export default function StorePage() {
  return <StoreView lang="ko" />;
}
