import type { Metadata } from 'next';
import StoreView from '@/components/store/StoreView';

export const metadata: Metadata = {
  title: 'Store - ボルタグはかわいい',
  description: 'ボルタグのスタンプとカカオトークテーマをまとめて購入できます',
};

export default function StorePage() {
  return <StoreView lang="ja" />;
}
