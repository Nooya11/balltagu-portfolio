import { ExternalLink } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PortfolioCard from '@/components/sections/PortfolioCard';
import { STORES, storeItems } from '@/lib/store';
import { Lang, TEXT } from '@/lib/i18n';

// 스토어 화면 (/store, /en/store, /ja/store 공용): 판매처별로 구매할 수 있는 작업물을 모은다
export default function StoreView({ lang }: { lang: Lang }) {
  const t = TEXT[lang].store;
  const sections = STORES.map((store) => ({ store, items: storeItems(store) })).filter(
    (section) => section.items.length > 0
  );

  return (
    <div lang={lang}>
      <Header lang={lang} path="/store" />
      <main className="pt-24 pb-16 min-h-screen bg-secondary/30">
        <div className="section-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl mb-4">Store</h1>
            <p className="text-text-secondary text-lg break-keep">{t.lead}</p>
          </div>

          {/* 판매처 바로가기 */}
          <nav className="flex flex-wrap justify-center gap-3 mb-12">
            {sections.map(({ store, items }) => (
              <a
                key={store.key}
                href={`#${store.key}`}
                className="px-5 py-2 rounded-full font-medium bg-white text-text-secondary hover:bg-primary/10 hover:text-primary transition-all"
              >
                {store.name[lang]} <span className="text-text-muted tabular-nums">{t.count(items.length)}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-16">
            {sections.map(({ store, items }) => (
              <section key={store.key} id={store.key} className="scroll-mt-24">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl">{store.name[lang]}</h2>
                    <p className="text-text-secondary mt-1 break-keep">{store.note[lang]}</p>
                  </div>
                  {store.home && (
                    <a
                      href={store.home}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark underline underline-offset-4"
                    >
                      {t.seeAll}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((project) => (
                    <PortfolioCard key={project.id} project={project} lang={lang} showGuideLink={false} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
