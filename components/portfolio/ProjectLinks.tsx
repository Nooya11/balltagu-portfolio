'use client';

import { ExternalLink } from 'lucide-react';
import { ProjectLink } from '@/types';
import { Lang, formatPrice, linkLabel } from '@/lib/i18n';

// 구매처 등 바로가기 버튼 (새 탭으로 열린다)
export default function ProjectLinks({
  links,
  lang,
  size = 'md',
  showPrice = false,
}: {
  links?: ProjectLink[];
  lang: Lang;
  size?: 'sm' | 'md';
  showPrice?: boolean; // 가격은 스토어 페이지에서만 보인다
}) {
  if (!links || links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center gap-1.5 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors shadow-sm ${
            size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-5 py-2.5'
          }`}
        >
          {linkLabel(link.label, lang)}
          {showPrice && link.price != null && (
            <span className="font-normal opacity-90 tabular-nums">· {formatPrice(link.price, lang)}</span>
          )}
          <ExternalLink size={size === 'sm' ? 14 : 16} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
