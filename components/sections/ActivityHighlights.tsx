import Link from 'next/link';
import ActivityItem from '@/components/about/ActivityItem';
import { ACTIVITIES } from '@/lib/constants';
import { Lang, TEXT, langPrefix } from '@/lib/i18n';

// 홈 화면의 주요 활동 (About 페이지와 같은 순서로 앞의 4개)
export default function ActivityHighlights({ lang = 'ko' }: { lang?: Lang }) {
  if (ACTIVITIES.length === 0) return null;
  const t = TEXT[lang].about;

  return (
    <section id="activities" className="section-padding">
      <div className="section-container max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl mb-4">{t.highlights}</h2>
          <p className="text-text-secondary text-lg break-keep">{t.lead}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {ACTIVITIES.slice(0, 4).map((activity) => (
            <ActivityItem key={activity.id} activity={activity} lang={lang} compact />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href={`${langPrefix(lang)}/about`} className="btn-secondary">
            {t.more}
          </Link>
        </div>
      </div>
    </section>
  );
}
