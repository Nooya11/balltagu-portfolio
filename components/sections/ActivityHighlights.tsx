import Link from 'next/link';
import ActivityItem from '@/components/about/ActivityItem';
import { HOME_ACTIVITIES, HOME_CERTIFICATIONS } from '@/lib/constants';
import { Lang, TEXT, certificationText, langPrefix } from '@/lib/i18n';

// 홈 화면의 주요 활동 4개 + 자격증 몇 개
export default function ActivityHighlights({ lang = 'ko' }: { lang?: Lang }) {
  if (HOME_ACTIVITIES.length === 0 && HOME_CERTIFICATIONS.length === 0) return null;
  const t = TEXT[lang].about;

  return (
    <section id="activities" className="section-padding">
      <div className="section-container max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl mb-4">{t.highlights}</h2>
          <p className="text-text-secondary text-lg break-keep">{t.lead}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {HOME_ACTIVITIES.map((activity) => (
            <ActivityItem
              key={activity.id}
              activity={activity}
              lang={lang}
              compact
              href={`${langPrefix(lang)}/about#${activity.id}`}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href={`${langPrefix(lang)}/about`} className="btn-secondary">
            {t.more}
          </Link>
        </div>

        {HOME_CERTIFICATIONS.length > 0 && (
          <div className="mt-14">
            <h3 className="text-2xl md:text-3xl mb-6 text-center">{t.licenses}</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {HOME_CERTIFICATIONS.map((c) => {
                const { name, note, date } = certificationText(c, lang);
                return (
                  <li key={c.id} className="card p-4 md:p-5 flex flex-col relative hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    <p className="text-xs md:text-sm text-text-muted tabular-nums">{date}</p>
                    <Link
                      href={`${langPrefix(lang)}/about#${c.id}`}
                      className="font-medium text-text-primary mt-1 break-keep leading-snug hover:text-primary after:absolute after:inset-0 after:rounded-[inherit]"
                    >
                      {name}
                    </Link>
                    {note && (
                      <span className="self-start mt-2 px-2 py-0.5 rounded-full bg-accent-light/50 text-accent-dark text-xs font-medium break-keep">
                        ★ {note}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="text-center mt-8">
              <Link href={`${langPrefix(lang)}/about#licenses-title`} className="btn-secondary">
                {t.licensesMore}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
