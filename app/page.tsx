import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Portfolio from '@/components/sections/Portfolio';
import FAQ from '@/components/sections/FAQ';
import LatestPosts from '@/components/sections/LatestPosts';
import ActivityHighlights from '@/components/sections/ActivityHighlights';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <ActivityHighlights />
        <FAQ />
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
