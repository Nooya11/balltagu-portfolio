import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ActivityItem from '@/components/about/ActivityItem';
import Certifications from '@/components/about/Certifications';
import Awards from '@/components/about/Awards';
import { ACTIVITIES } from '@/lib/constants';
import { Lang, TEXT } from '@/lib/i18n';

// About 화면 (/about, /en/about, /ja/about 공용): 활동 기록 타임라인 + 수상 + 자격증
export default function AboutView({ lang }: { lang: Lang }) {
  const t = TEXT[lang].about;

  return (
    <div lang={lang}>
      <Header lang={lang} path="/about" />
      <main className="pt-24 pb-16 min-h-screen bg-secondary/30">
        <div className="section-container max-w-3xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl mb-4">{t.title}</h1>
            <p className="text-text-secondary text-lg break-keep">{t.lead}</p>
          </div>

          <ol className="relative border-l-2 border-accent-light/70 ml-2 space-y-6">
            {ACTIVITIES.map((activity) => (
              <li key={activity.id} className="relative pl-6">
                <span
                  className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-2 border-white ${
                    activity.ongoing ? 'bg-primary' : 'bg-accent'
                  }`}
                  aria-hidden="true"
                ></span>
                <ActivityItem activity={activity} lang={lang} />
              </li>
            ))}
          </ol>

          <Awards lang={lang} />

          <Certifications lang={lang} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
