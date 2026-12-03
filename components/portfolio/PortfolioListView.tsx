import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Portfolio from '@/components/sections/Portfolio';
import { Lang } from '@/lib/i18n';

// 포트폴리오 전체 화면 (/portfolio, /en/portfolio, /ja/portfolio 공용)
export default function PortfolioListView({ lang }: { lang: Lang }) {
  return (
    <div lang={lang}>
      <Header lang={lang} path="/portfolio" />
      <main>
        <Portfolio lang={lang} full />
      </main>
      <Footer />
    </div>
  );
}
