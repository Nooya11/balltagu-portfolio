import type { Metadata } from 'next';
import AboutView from '@/components/about/AboutView';

export const metadata: Metadata = {
  title: '活動記録 - ボルタグはかわいい',
  description: 'ボルタグがクリエイターとして参加したサポーターズ・記者団の活動記録',
};

export default function AboutPage() {
  return <AboutView lang="ja" />;
}
