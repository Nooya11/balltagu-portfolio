import type { Metadata } from 'next';
import AboutView from '@/components/about/AboutView';

export const metadata: Metadata = {
  title: '활동 기록 - 볼따구는 귀여워',
  description: '볼따구는 귀여워가 크리에이터로 참여한 서포터즈·기자단 활동 기록',
};

export default function AboutPage() {
  return <AboutView lang="ko" />;
}
