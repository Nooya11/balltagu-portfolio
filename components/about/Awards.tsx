import { AWARDS } from '@/lib/constants';
import { Lang, TEXT, awardText } from '@/lib/i18n';

// About 페이지의 수상 경력
export default function Awards({ lang }: { lang: Lang }) {
  if (AWARDS.length === 0) return null;
  const t = TEXT[lang].about;

  return (
    <section className="mt-16" aria-labelledby="awards-title">
      <h2 id="awards-title" className="text-2xl md:text-3xl mb-6 text-center">
        {t.awards}
      </h2>
      <ul className="card divide-y divide-secondary-dark/70">
        {AWARDS.map((a) => {
          const { name, prize, work, date } = awardText(a, lang);
          return (
            <li key={a.id} className="px-5 py-4 md:px-6 grid gap-1 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
              <p className="text-sm text-text-muted tabular-nums sm:pt-0.5">{date}</p>
              <div className="min-w-0">
                <p className="text-text-primary font-medium break-keep">
                  {name}{' '}
                  <span className="inline-block px-2 py-0.5 rounded-full bg-accent-light/50 text-accent-dark text-xs font-medium align-middle">
                    {prize}
                  </span>
                </p>
                {work && <p className="text-text-secondary text-sm mt-0.5 break-keep">{work}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
