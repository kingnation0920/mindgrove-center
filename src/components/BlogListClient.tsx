'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, Search, ArrowRight, X } from 'lucide-react';

export type BlogCategoryId = 'all' | 'relationship' | 'mind' | 'work' | 'assessment';

export type BlogPostSummary = {
  id: string;
  title: string;
  date: string;
  writer: string;
  snippet: string;
  category: Exclude<BlogCategoryId, 'all'>;
};

const CATEGORIES: { id: BlogCategoryId; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'relationship', label: '부부·가족·관계' },
  { id: 'mind', label: '불안·우울·회복' },
  { id: 'work', label: '직장·리더·번아웃' },
  { id: 'assessment', label: '심리검사·아동청소년' },
];

const CATEGORY_LABEL_MAP: Record<Exclude<BlogCategoryId, 'all'>, string> = {
  relationship: '부부·가족·관계',
  mind: '불안·우울·회복',
  work: '직장·리더·번아웃',
  assessment: '심리검사·아동청소년',
};

const PAGE_SIZE = 12;

export default function BlogListClient({
  posts,
  initialQuery = '',
}: {
  posts: BlogPostSummary[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<BlogCategoryId>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryCounts = useMemo(() => {
    const counts: Record<BlogCategoryId, number> = {
      all: posts.length,
      relationship: 0,
      mind: 0,
      work: 0,
      assessment: 0,
    };
    for (const p of posts) {
      counts[p.category] += 1;
    }
    return counts;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== 'all' && post.category !== activeCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.snippet.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCategory, query]);

  const shownPosts = filteredPosts.slice(0, visibleCount);
  const remaining = filteredPosts.length - shownPosts.length;

  const handleCategoryChange = (cat: BlogCategoryId) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-6">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="관심 있는 심리 주제, 증상, 키워드를 검색해 보세요 (예: 번아웃, 부부, ADHD)"
            aria-label="심리 칼럼 검색"
            className="w-full pl-11 pr-10 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange shadow-sm"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 pointer-events-none" />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="검색어 지우기"
              className="absolute right-3 p-1 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 mb-10"
        role="tablist"
        aria-label="칼럼 주제 분류"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(cat.id)}
              className={`mg-btn px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                isActive
                  ? 'bg-brand-orange border-brand-orange text-white shadow-sm'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-brand-orange/50 hover:text-brand-orange'
              }`}
            >
              {cat.label}
              <span
                className={`ml-1.5 text-xs ${
                  isActive ? 'text-white/85' : 'text-gray-400'
                }`}
              >
                {categoryCounts[cat.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Result Summary */}
      {(query.trim() || activeCategory !== 'all') && (
        <div className="flex items-center justify-between text-xs text-gray-500 mb-5 px-1">
          <span>
            총 <strong className="text-gray-800">{filteredPosts.length}편</strong>의 칼럼
            {query.trim() ? ` ('${query.trim()}' 검색 결과)` : ''}
          </span>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className="text-brand-orange hover:underline font-medium"
          >
            필터 초기화
          </button>
        </div>
      )}

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shownPosts.map((post) => (
          <article
            key={post.id}
            className="mg-card bg-white rounded-xl border border-gray-200/80 hover:border-brand-orange/50 overflow-hidden shadow-sm hover:shadow-md flex flex-col group"
          >
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-3 gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#fdf5f0] text-brand-orange font-medium text-[11px]">
                  {CATEGORY_LABEL_MAP[post.category]}
                </span>
                <span className="flex items-center gap-1 shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-brand-orange transition-colors line-clamp-2 leading-snug mb-3 break-keep break-words">
                <Link href={`/blog/${post.id}`}>{post.title}</Link>
              </h2>

              <p className="text-xs sm:text-sm text-gray-500 line-clamp-3 leading-relaxed flex-grow mb-4 break-keep break-words">
                {post.snippet}...
              </p>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-400">{post.writer}</span>
                <Link
                  href={`/blog/${post.id}`}
                  className="font-semibold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  상세보기 <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination / Load More */}
      {remaining > 0 && (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="mg-btn px-7 py-3 bg-white border border-gray-300 hover:border-brand-orange hover:text-brand-orange text-gray-800 rounded-full text-sm font-semibold shadow-sm"
          >
            칼럼 더 보기 ({Math.min(remaining, PAGE_SIZE)}편 추가 · 남은 {remaining}편)
          </button>
          {remaining > PAGE_SIZE && (
            <button
              type="button"
              onClick={() => setVisibleCount(filteredPosts.length)}
              className="mg-btn px-5 py-3 text-gray-500 hover:text-brand-orange text-sm font-medium"
            >
              전체 {filteredPosts.length}편 보기
            </button>
          )}
        </div>
      )}

      {filteredPosts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">검색된 글이 없습니다.</p>
          <p className="text-xs text-gray-400 mt-1">다른 검색어나 주제를 선택해 보세요.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className="mg-btn mt-4 inline-block px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold"
          >
            전체 글 목록으로 돌아가기
          </button>
        </div>
      )}
    </>
  );
}
