import type { Metadata } from 'next';
import StoreView from '@/components/store/StoreView';

export const metadata: Metadata = {
  title: 'Store - Balltagu is Cute',
  description: 'Buy Balltagu emoticons and KakaoTalk themes in one place',
};

export default function StorePage() {
  return <StoreView lang="en" />;
}
