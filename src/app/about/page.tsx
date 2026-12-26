'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  ClipboardCheck,
  HeartHandshake,
  Sprout,
  Building2,
  TrendingUp,
} from 'lucide-react';
import { Reveal, ScrollDivider } from '@/components/Reveal';

export default function AboutPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  const spaces = [
    {
      title: '카운터',
      desc: '예약 및 수납(제로페이, 애플페이, 카카오페이, 네이버페이)을 안내받는 프라이빗 안내 카운터입니다.',
      image: '/images/space-01-counter.jpg',
    },
    {
      title: '대기실',
      desc: '잔잔한 고전음악과 따뜻한 채광 속에서 상담 전 마음을 가다듬는 아늑한 대기실입니다.',
      image: '/images/space-02-lounge.jpg',
    },
    {
      title: '개인·부부 상담실',
      desc: '편안한 소파에 마주 앉아 서로의 마음을 깊이 이해하며 회복을 시작하는 상담실입니다.',
      image: '/images/space-03-counseling-sofa.jpg',
    },
    {
      title: '가족·단체 상담실',
      desc: '가족 상담과 소그룹 코칭·프로그램을 프라이빗하게 진행할 수 있는 확장형 공간입니다.',
      image: '/images/space-04-family-room.jpg',
    },
    {
      title: '놀이치료실',
      desc: '아이들이 마음껏 표현하고 움직이며 건강한 정서와 마음 근육을 키우는 전용 놀이치료실입니다.',
      image: '/images/space-05-playroom.jpg',
    },
    {
      title: '모래놀이 치료 공간',
      desc: '언어로 다 표현하기 어려운 내면의 이야기를 안전하게 풀어내는 모래놀이 치료 공간입니다.',
      image: '/images/space-06-sandplay.jpg',
    },
    {
      title: '놀이치료 교구·피규어',
      desc: '아동·청소년의 정서 탐색과 상징 표현을 돕는 다양한 전문 놀이·모래놀이 교구를 갖추고 있습니다.',
      image: '/images/space-07-play-figures.jpg',
    },
    {
      title: '대기실에서 본 도심 전경',
      desc: '10층 창밖으로 탁 트인 강남 도심 전경이 펼쳐져 잠시 숨을 고르기 좋은 시야를 선사합니다.',
      image: '/images/space-08-city-view.jpg',
    },
    {
      title: '창가 힐링 코너',
      desc: '따뜻한 햇살과 작은 소품들이 어우러진 창가에서 잠시 마음을 쉬어갈 수 있습니다.',
      image: '/images/space-09-window-corner.jpg',
    },
    {
      title: '심리검사·코칭실',
      desc: '집중도 높은 환경에서 정밀 심리검사와 1:1 성장코칭·컨설팅을 진행하는 독립 공간입니다.',
      image: '/images/space-10-assessment-room.jpg',
    },
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % spaces.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + spaces.length) % spaces.length);
  };

  return (
    <div className="bg-white text-[#222222]">
      {/* 1. Header Section */}
      <section className="pt-20 pb-12 max-w-5xl mx-auto px-4 text-center">
        <h1 className="mg-hero-1 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#222222]">
          사람과성장은
        </h1>
        <div className="mg-hero-2 mt-8 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed text-[#222222] font-normal space-y-2">
          <p>
            치유와 더불어 실질적 변화를 만드는, 최고 수준의 성장 파트너가 함께합니다.
          </p>
          <p>
            사람과성장은 보건복지부와 성평등가족부 공인 1급 자격을 보유한 심리 전문가와,
          </p>
          <p>
            수백억 규모의 기업 매각 성과를 일궈낸 비즈니스 AI 컨설팅 전문가가 협업하는
          </p>
          <p>
            독보적인 통합 케어 시스템을 지향합니다.
          </p>
        </div>
      </section>

      {/* 2. Individual Support & Corporate Support (2 Columns) */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
          {/* 개인지원 */}
          <Reveal className="flex flex-col items-center group">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-sm border border-gray-150 mb-6 flex-shrink-0">
              <img
                src="/images/file_1707950921.png"
                alt="개인지원"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-[#222222]">개인지원</h2>
            <div className="text-[15px] leading-relaxed text-[#222222] space-y-1">
              <p>정교한 심리검사를 통한 객관적 진단,</p>
              <p>내면의 회복을 돕는 심리상담,</p>
              <p>잠재력을 실현하는 성장코칭을 통해</p>
              <p>주도적인 삶을 지원합니다.</p>
            </div>
          </Reveal>

          {/* 기업지원 */}
          <Reveal delay={100} className="flex flex-col items-center group">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-sm border border-gray-150 mb-6 flex-shrink-0">
              <img
                src="/images/file_1166133418.png"
                alt="기업지원"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-[#222222]">기업지원</h2>
            <div className="text-[15px] leading-relaxed text-[#444444] space-y-1">
              <p>개인의 안녕이 조직의 생산성이 되는</p>
              <p>기업 심리(EAP), 조직의 정체성을 만들고</p>
              <p>체질을 개선하여 발전하는 비즈니스 컨설팅을 수행합니다.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Divider */}
      <ScrollDivider />

      {/* 3. Program Introduction */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-normal text-center mb-16 text-[#222222]">
            프로그램 소개
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-stretch">
          {/* 1. 심리검사 */}
          <Reveal delay={0} className="h-full">
            <Link href="/assessment" className="flex flex-col items-center text-center group h-full">
              <div className="w-16 h-16 mb-5 rounded-2xl bg-[#fdf5f0] border border-[#f5dfd2] text-brand-orange flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ClipboardCheck className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1d] mb-4 group-hover:text-brand-orange transition-colors">심리검사</h3>
              <div className="mg-card text-[13px] text-[#222222] leading-relaxed text-left space-y-1.5 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100 group-hover:border-brand-orange/40 group-hover:shadow-md min-h-[240px] flex-1 flex flex-col">
                <p className="font-semibold text-brand-orange">100% 예약제 실시</p>
                <p>국내 종합병원과 동일한 검사 구성</p>
                <p>전문 임상심리사의 정밀한 검사</p>
                <p>임상적 통찰과 신속한 결과분석</p>
                <p>상담, 코칭, 컨설팅 맞춤형 연계 심층 해석상담 제공</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange group-hover:translate-x-0.5 transition-transform">
                  자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* 2. 심리상담 */}
          <Reveal delay={70} className="h-full">
            <Link href="/counseling" className="flex flex-col items-center text-center group h-full">
              <div className="w-16 h-16 mb-5 rounded-2xl bg-[#fdf5f0] border border-[#f5dfd2] text-brand-orange flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <HeartHandshake className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1d] mb-4 group-hover:text-brand-orange transition-colors">심리상담</h3>
              <div className="mg-card text-[13px] text-[#222222] leading-relaxed text-left space-y-1.5 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100 group-hover:border-brand-orange/40 group-hover:shadow-md min-h-[240px] flex-1 flex flex-col">
                <p className="font-semibold text-brand-orange">[1:1 맞춤 진행]</p>
                <p>사전검사를 통한 최적의 상담계획 수립</p>
                <p>진실된 상담관계 기반한 이해와 공감</p>
                <p>숙련된 전문 임상심리사 배치</p>
                <p>주기적인 상태 체크 지속적인 변화 피드백</p>
                <p>심층적 분석을 통한 온전한 회복 지원</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange group-hover:translate-x-0.5 transition-transform">
                  자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* 3. 성장코칭 */}
          <Reveal delay={140} className="h-full">
            <Link href="/coaching" className="flex flex-col items-center text-center group h-full">
              <div className="w-16 h-16 mb-5 rounded-2xl bg-[#fdf5f0] border border-[#f5dfd2] text-brand-orange flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Sprout className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1d] mb-4 group-hover:text-brand-orange transition-colors">성장코칭</h3>
              <div className="mg-card text-[13px] text-[#222222] leading-relaxed text-left space-y-1.5 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100 group-hover:border-brand-orange/40 group-hover:shadow-md min-h-[240px] flex-1 flex flex-col">
                <p className="font-semibold text-brand-orange">[1:1 맞춤 진행]</p>
                <p>사전 진단을 통한 개별화된 성장 로드맵</p>
                <p>잠재력을 깨우고 성취를 돕는 맞춤 코칭</p>
                <p>내면의 확신을 실질적인 삶의 성과로 연결</p>
                <p>주기적인 목표 달성 체크 및 전문적 피드백</p>
                <p>필요시 심리상담 및 기업솔루션 즉각 연계</p>
                <p>지속적 변화 관리 지원</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange group-hover:translate-x-0.5 transition-transform">
                  자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* 4. 기업심리(EAP) */}
          <Reveal delay={210} className="h-full">
            <Link href="/eap" className="flex flex-col items-center text-center group h-full">
              <div className="w-16 h-16 mb-5 rounded-2xl bg-[#fdf5f0] border border-[#f5dfd2] text-brand-orange flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Building2 className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1d] mb-4 group-hover:text-brand-orange transition-colors">기업심리(EAP)</h3>
              <div className="mg-card text-[13px] text-[#222222] leading-relaxed text-left space-y-1.5 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100 group-hover:border-brand-orange/40 group-hover:shadow-md min-h-[240px] flex-1 flex flex-col">
                <p className="font-semibold text-brand-orange">[1:1 / 소그룹 진행]</p>
                <p>직급에 맞는 솔루션 제공 전문 임상심리사를 통한 전문 분석</p>
                <p>대면/비대면 맞춤 진행</p>
                <p>예방부터 사후관리 단계별 지원</p>
                <p>지속적 관리 및 교육</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange group-hover:translate-x-0.5 transition-transform">
                  자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* 5. 비즈니스 컨설팅 */}
          <Reveal delay={280} className="h-full">
            <Link href="/consulting" className="flex flex-col items-center text-center group h-full">
              <div className="w-16 h-16 mb-5 rounded-2xl bg-[#fdf5f0] border border-[#f5dfd2] text-brand-orange flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <TrendingUp className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1d] mb-4 group-hover:text-brand-orange transition-colors">비즈니스 컨설팅</h3>
              <div className="mg-card text-[13px] text-[#222222] leading-relaxed text-left space-y-1.5 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100 group-hover:border-brand-orange/40 group-hover:shadow-md min-h-[240px] flex-1 flex flex-col">
                <p className="font-semibold text-brand-orange">[경영진 맞춤]</p>
                <p>AI 및 빅데이터 도입 전략</p>
                <p>창업 및 경영전략</p>
                <p>마케팅 및 기획력 향상</p>
                <p>HR 및 면접 교육</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange group-hover:translate-x-0.5 transition-transform">
                  자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Divider */}
      <ScrollDivider />

      {/* 4. MEMBERS Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold text-center mb-8 text-[#222222] tracking-wider">
            MEMBERS
          </h2>

          {/* Philosophy Callout Box */}
          <div className="bg-[#e4ebe3] py-14 px-6 sm:px-12 rounded-2xl text-center mb-16 shadow-sm">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#404040] leading-snug font-medium mb-6">
              "우리는 가장 깊은 곳에서 마음을 연구하고<br />
              가장 치열한 현장에서 성장을 증명해 왔습니다."
            </h3>
            <p className="text-sm sm:text-base text-[#222222] leading-relaxed max-w-3xl mx-auto">
              단순히 마음의 위로에 그치지 않고, 심리학적 통찰과 비즈니스 코칭을 결합하여<br className="hidden sm:inline" />
              개인의 삶과 조직의 성장에 가장 효율적이고 실천적인 해답을 제시하는 동반자가 되겠습니다.
            </p>
          </div>
        </Reveal>

        {/* Members Profiles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 1. 김민경 센터장 */}
          <Reveal delay={0} className="h-full">
            <div className="mg-card bg-white border border-gray-150 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg flex flex-col items-center text-center h-full group">
              <div className="w-52 h-64 sm:w-56 sm:h-72 rounded-xl overflow-hidden shadow-sm mb-6 border border-gray-100 flex-shrink-0">
                <img
                  src="/images/file_116062032.png"
                  alt="김민경 센터장"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-h-[60px] flex flex-col items-center justify-center mb-4">
                <h3 className="text-2xl font-bold text-[#333333]">김민경 센터장</h3>
              </div>
              <ul className="text-[13.5px] text-[#222222] space-y-2 text-left leading-relaxed w-full">
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>명지대학교 일반대학원 코칭심리학과(코칭상담심리전공) 박사과정</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>명지대학교 통합치료대학원 상담심리학 석사 졸업</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>성신여자대학교 음악대학 작곡과 졸업</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">보건복지부 임상심리사 1급</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">보건복지부 사회복지사 1급</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">성평등가족부 청소년상담사 2급</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>강동교육복지센터 객원상담사 (아동·청소년·부모 심리상담 및 학교 파견 &apos;마인드업&apos; 위촉상담)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>그랑알파컨설팅 위촉강사 (직무·경영 실무교육 및 심리검사 연계 프로그램)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>기업 EAP 및 각종 법인 종합심리검사·심리상담</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>서울천동초등학교 위클래스 연계 아동 심리상담</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>서초1인가구지원센터 전문멘토·상담사 (심리검사 해석 및 정서코칭)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>고양시학교밖청소년지원센터(고양시청소년재단) 학업중단숙려제 전문상담 강사</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>명지대학교 통합치료연구센터 인턴치료사 (심리검사·개인 및 부모상담)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>라이프앤바이오(주) 전략기획부 부장 (인사·채용·마케팅 및 조직관리 총괄)</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* 2. 이은주 상담사 */}
          <Reveal delay={100} className="h-full">
            <div className="mg-card bg-white border border-gray-150 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg flex flex-col items-center text-center h-full group">
              <div className="w-52 h-64 sm:w-56 sm:h-72 rounded-xl overflow-hidden shadow-sm mb-6 border border-gray-100 flex-shrink-0">
                <img
                  src="/images/member-lee-eunju.jpg"
                  alt="이은주 상담사"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-h-[60px] flex flex-col items-center justify-center mb-4">
                <h3 className="text-2xl font-bold text-[#333333]">이은주 상담사</h3>
                <p className="text-sm font-medium text-brand-orange mt-1">시니어·애도 전문상담사</p>
              </div>
              <ul className="text-[13.5px] text-[#222222] space-y-2 text-left leading-relaxed w-full">
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>한림대학교 일반대학원 생명교육융합학과 생사학 전공 박사 수료</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>명지대학교 통합치료대학원 상담심리학과 석사 졸업</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">보건복지부 임상심리사 1급</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">성평등가족부 청소년상담사 2급 (자격연수 예정)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>열린학교상담아카데미 상담원 (성인·청소년 개인상담 및 심리검사)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>생사학 실천마을 「삶과 죽음의 인문학」 과정 수료</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>비상교육 유아·아동 정서 기반 교육 및 상호작용 지도</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>노인상담 전문(상실·애도, 황혼기 부부상담, 노노(老老)돌봄 심리지원)</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* 3. 김기현 센터장 */}
          <Reveal delay={200} className="h-full">
            <div className="mg-card bg-white border border-gray-150 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg flex flex-col items-center text-center h-full group">
              <div className="w-52 h-64 sm:w-56 sm:h-72 rounded-xl overflow-hidden shadow-sm mb-6 border border-gray-100 flex-shrink-0">
                <img
                  src="/images/file_641093135.png"
                  alt="김기현 센터장"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-h-[60px] flex flex-col items-center justify-center mb-4">
                <h3 className="text-2xl font-bold text-[#333333]">김기현 센터장</h3>
              </div>
              <ul className="text-[13.5px] text-[#222222] space-y-2 text-left leading-relaxed w-full">
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>한양대학교 경영대학 비즈니스인포메틱스학과(빅데이터) 박사 수료</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>한양대학교 경영전문대학원(MBA) 금융투자 석사 졸업</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>서울대학교 생활과학대학 시니어산업 최고위 과정 이수</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>
                    <a
                      href="https://grandalphakhk.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-semibold text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-brand-orange hover:decoration-brand-orange transition-colors"
                    >
                      그랑알파컨설팅 대표
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>{' '}
                    (기업 AI 리터러시 교육·디지털 전환(DT) 자문 및 전략 컨설팅)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">라이프앤바이오(주) 공동창업자 (모건스탠리PE 800억 매각 성과)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span className="font-semibold text-gray-900">창업진흥원 · 포스트 팁스(Post-TIPS) · 한국핀테크지원센터 · KEPCO · IITP 등 정부·공공 평가위원</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>서울시의회 · 경기콘텐츠진흥원 · 특허청(대한민국 세계여성발명대회) 심사위원</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>전) 한양대학교 일반대학원 고령산업융합학과 IAB 자문교수 · 창업지원단 멘토</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-orange shrink-0">•</span>
                  <span>한남대학교 창업지원단 멘토 · 서울테크노파크 송파ICT 전문위원</span>
                </li>
              </ul>
              <div className="mt-auto pt-4 border-t border-gray-100 w-full text-center">
                <a
                  href="https://grandalphakhk.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-brand-orange transition-colors"
                >
                  그랑알파컨설팅 공식 사이트 · 레퍼런스 보기
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Divider */}
      <ScrollDivider />

      {/* 5. Center Space Gallery Section */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-normal text-center mb-10 text-[#222222]">
            사람과성장 공간소개
          </h2>

          {/* Carousel Display (Smooth Cross-fade + Keyboard Navigation) */}
          <div
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="사람과성장 공간소개 갤러리"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') prevSlide();
              if (e.key === 'ArrowRight') nextSlide();
            }}
            className="relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 shadow-md focus:outline-none focus:ring-2 focus:ring-brand-orange/60"
          >
            <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden relative bg-gray-900">
              {spaces.map((sp, idx) => (
                <img
                  key={sp.image}
                  src={sp.image}
                  alt={sp.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                    idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white pointer-events-none">
                <span className="text-xs uppercase tracking-widest text-brand-orange font-bold mb-1">
                  SPACE {activeSlide + 1} / {spaces.length}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  {spaces[activeSlide].title}
                </h3>
                <p className="text-sm sm:text-base text-gray-200 max-w-2xl leading-relaxed">
                  {spaces[activeSlide].desc}
                </p>
              </div>
            </div>

            {/* Nav Controls */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="이전 공간 보기"
              className="mg-btn absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/85 hover:bg-white text-gray-800 flex items-center justify-center shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="다음 공간 보기"
              className="mg-btn absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/85 hover:bg-white text-gray-800 flex items-center justify-center shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mt-4">
            {spaces.map((sp, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`${sp.title} 보기`}
                aria-current={activeSlide === idx ? 'true' : undefined}
                className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  activeSlide === idx ? 'border-brand-orange scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={sp.image} alt={sp.title} loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA Footer Section */}
      <section className="py-16 bg-[#fcfbfa] border-t border-gray-200 mt-12 text-center">
        <Reveal className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            함께 성장할 준비가 되셨나요?
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-8">
            사람과성장은 100% 사전 예약제로 프라이빗하고 편안한 상담 환경을 제공합니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:02-566-8291"
              className="mg-btn px-6 py-3 bg-white border border-gray-300 rounded-full font-semibold text-gray-800 hover:border-brand-orange hover:text-brand-orange"
            >
              문의전화 02-566-8291
            </a>
            <a
              href="https://naver.me/GSQTsIoF"
              target="_blank"
              rel="noopener noreferrer"
              className="mg-btn px-6 py-3 bg-brand-orange text-white rounded-full font-semibold hover:bg-[#e04f1c] shadow-sm"
            >
              네이버 예약 바로가기
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
