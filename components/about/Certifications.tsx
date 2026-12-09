import { CERTIFICATIONS } from '@/lib/constants';
import { Lang, TEXT, certificationText } from '@/lib/i18n';

// About 페이지 아래의 자격증 목록
export default function Certifications({ lang }: { lang: Lang }) {
  if (CERTIFICATIONS.length === 0) return null;
  const t = TEXT[lang].about;

  return (
    <section className="mt-16" aria-labelledby="licenses-title">
      <h2 id="licenses-title" className="text-2xl md:text-3xl mb-6 text-center">
        {t.licenses}
      </h2>
      <ul className="space-y-4">
        {CERTIFICATIONS.map((c) => {
          const { name, detail, note, date } = certificationText(c, lang);
          return (
            <li key={c.id} id={c.id} className="card p-5 md:p-6 scroll-mt-24 target:ring-2 target:ring-accent">
              <p className="text-sm text-text-muted tabular-nums">{date}</p>
              <h3 className="text-lg md:text-xl mt-1 break-keep">{name}</h3>
              {detail && <p className="text-text-secondary mt-2 break-keep">{detail}</p>}
              {note && (
                <span className="inline-block mt-3 px-2.5 py-0.5 rounded-full bg-accent-light/50 text-accent-dark text-xs font-medium">
                  ★ {note}
                </span>
              )}
              {c.images && c.images.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-4">
                  {c.images.map((src, i) => (
                    <a
                      key={src}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-28 h-36 rounded-lg overflow-hidden border border-secondary-dark bg-white hover:shadow-md transition-shadow"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`${name} ${i + 1}`} className="w-full h-full object-contain" loading="lazy" />
                    </a>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
