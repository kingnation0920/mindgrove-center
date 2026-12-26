import React from 'react';
import postsData from '@/data/posts.json';
import BlogListClient, { type BlogCategoryId, type BlogPostSummary } from '@/components/BlogListClient';

export const metadata = {
  title: '심리 칼럼 및 소식 | 사람과성장 코칭심리상담센터',
  description: '임상 심리 연구와 실제 상담 사례를 바탕으로 작성된 사람과성장 코칭심리상담센터의 전문 심리 칼럼 모음입니다.',
  alternates: {
    canonical: '/blog',
  },
};

function classifyPost(title: string): Exclude<BlogCategoryId, 'all'> {
  if (/(부부|가족|결혼|이혼|고부|육아|예비부부|섹스리스|거리두기|인간관계|관계\s|가정|딸의|엄마의)/.test(title)) {
    return 'relationship';
  }
  if (/(검사|테스트|MBTI|TCI|웩슬러|에니어그램|ADHD|아동|청소년|초등|심리평가|비대면|상담실)/.test(title)) {
    return 'assessment';
  }
  if (/(번아웃|직장|상사|이직|팀장|임원|중간관리자|창업|대표|사장님|승계|폐업|복직|프리랜서|성장코칭|리더|일과)/.test(title)) {
    return 'work';
  }
  return 'mind';
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const initialQuery = (resolvedSearchParams.q || '').trim();

  const summaries: BlogPostSummary[] = postsData.map((post) => ({
    id: String(post.id),
    title: post.title,
    date: post.date,
    writer: post.writer,
    snippet: post.contentHtml
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 140),
    category: classifyPost(post.title),
  }));

  return (
    <div className="bg-gray-50/50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="mg-hero-1 inline-block text-xs font-bold text-brand-orange uppercase tracking-wider">
            INSIGHTS &amp; COLUMNS
          </span>
          <h1 className="mg-hero-2 text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            사람과성장 심리 칼럼
          </h1>
          <p className="mg-hero-3 text-gray-500 text-sm sm:text-base mt-3">
            국내외 심리학 연구와 풍부한 임상 경험을 토대로 전하는 마음의 회복과 성장의 이야기입니다.
          </p>
        </div>

        <BlogListClient posts={summaries} initialQuery={initialQuery} />
      </div>
    </div>
  );
}
