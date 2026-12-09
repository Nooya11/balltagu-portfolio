import { Activity } from '@/types';
import { Lang, TEXT, activityPeriod, activityText } from '@/lib/i18n';
import Link from 'next/link';
import ProjectLinks from '@/components/portfolio/ProjectLinks';

// 활동 한 개: 기간, 이름, 배지, 설명, 수료증 썸네일
export default function ActivityItem({
  activity,
  lang,
  compact = false,
  href,
}: {
  activity: Activity;
  lang: Lang;
  compact?: boolean;
  href?: string; // 있으면 카드 전체를 눌러 이동 (홈 → About)
}) {
  const t = TEXT[lang].about;
  const { name, description, badges } = activityText(activity, lang);

  return (
    <article
      id={href ? undefined : activity.id}
      className={`card p-5 md:p-6 scroll-mt-24 target:ring-2 target:ring-accent ${
        href ? 'relative hover:shadow-lg hover:-translate-y-0.5 transition-all' : ''
      }`}
    >
      <p className="text-sm text-text-muted tabular-nums">{activityPeriod(activity, lang)}</p>
      <h3 className="text-lg md:text-xl mt-1 break-keep">
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:rounded-[inherit] hover:text-primary">
            {name}
          </Link>
        ) : (
          name
        )}
      </h3>

      {(activity.ongoing || badges.length > 0) && (
        <div className="flex flex-wrap gap-2 mt-2">
          {activity.ongoing && (
            <span className="px-2.5 py-0.5 rounded-full bg-primary text-white text-xs font-medium">{t.ongoing}</span>
          )}
          {badges.map((badge) => (
            <span key={badge} className="px-2.5 py-0.5 rounded-full bg-accent-light/50 text-accent-dark text-xs font-medium">
              ★ {badge}
            </span>
          ))}
        </div>
      )}

      {!compact && <p className="text-text-secondary mt-3 leading-relaxed break-keep whitespace-pre-line">{description}</p>}

      {activity.links && activity.links.length > 0 && (
        <div className="mt-3 relative z-10">
          <ProjectLinks links={activity.links} lang={lang} size="sm" />
        </div>
      )}

      {!compact && activity.certificates && activity.certificates.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-text-muted mb-2">{t.certificates}</p>
          <div className="flex flex-wrap gap-3">
            {activity.certificates.map((src, i) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-28 h-36 rounded-lg overflow-hidden border border-secondary-dark bg-white hover:shadow-md transition-shadow"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${name} ${t.certificates} ${i + 1}`} className="w-full h-full object-contain" loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
