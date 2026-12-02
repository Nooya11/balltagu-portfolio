import type { Metadata } from 'next';
import AboutView from '@/components/about/AboutView';

export const metadata: Metadata = {
  title: 'Activities - Balltagu is Cute',
  description: 'Supporter and reporter programs Balltagu has taken part in as a creator',
};

export default function AboutPage() {
  return <AboutView lang="en" />;
}
