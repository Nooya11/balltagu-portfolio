'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PROJECTS, PORTFOLIO_FILTERS, TAGS } from '@/lib/constants';
import { PortfolioFilter, Project } from '@/types';
import { Lang, TEXT, filterLabel, langPrefix } from '@/lib/i18n';
import PortfolioCard from './PortfolioCard';

// 홈 화면에서 주제(해시태그)마다 보여 줄 개수
const PER_TAG = 2;

// 홈의 '전체': 해시태그마다 최근 작업물 PER_TAG개씩 (겹치면 한 번만), 전체 순서는 날짜순 그대로
function homePicks(): Project[] {
  const picked = new Set<string>();
  for (const tag of TAGS) {
    PROJECTS.filter((p) => p.tags.includes(tag.name) && !picked.has(p.id))
      .slice(0, PER_TAG)
      .forEach((p) => picked.add(p.id));
  }
  return PROJECTS.filter((p) => picked.has(p.id));
}

// full: 포트폴리오 전체 페이지(/portfolio). 아니면 홈 화면용 요약.
export default function Portfolio({ lang = 'ko', full = false }: { lang?: Lang; full?: boolean }) {
  const t = TEXT[lang].portfolio;
  const [selectedCategory, setSelectedCategory] = useState<PortfolioFilter>('전체');

  // 전체 페이지는 주소의 ?tag= 로 처음 고를 해시태그를 받는다 (홈의 '더보기'에서 넘어올 때)
  useEffect(() => {
    if (!full) return;
    const tag = new URLSearchParams(window.location.search).get('tag');
    if (tag && PORTFOLIO_FILTERS.includes(tag)) setSelectedCategory(tag);
  }, [full]);

  const tagged =
    selectedCategory === '전체'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(selectedCategory));
  const shown = full ? tagged : selectedCategory === '전체' ? homePicks() : tagged.slice(0, PER_TAG);
  const hasMore = !full && tagged.length > shown.length;
  const moreHref = `${langPrefix(lang)}/portfolio${
    selectedCategory === '전체' ? '' : `?tag=${encodeURIComponent(selectedCategory)}`
  }`;

  const Heading = full ? 'h1' : 'h2';

  return (
    <section id="portfolio" className={`section-padding bg-secondary/30 ${full ? 'pt-28 min-h-screen' : ''}`}>
      <div className="section-container">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <Heading className="text-3xl md:text-4xl font-bold mb-4">Portfolio</Heading>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">{t.lead}</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {PORTFOLIO_FILTERS.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {filterLabel(category, lang)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shown.map((project) => (
            <PortfolioCard key={project.id} project={project} lang={lang} />
          ))}
        </div>

        {/* Empty State */}
        {shown.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">{t.empty}</p>
          </div>
        )}

        {/* 홈: 포트폴리오 더보기 */}
        {hasMore && (
          <div className="text-center mt-12">
            <Link href={moreHref} className="btn-primary">
              {t.more} ({tagged.length})
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
