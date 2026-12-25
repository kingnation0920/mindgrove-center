import React from 'react';
import { Phone, Mail, ArrowUpRight } from 'lucide-react';
import { Reveal, ScrollDivider } from '@/components/Reveal';

export const metadata = {
  title: '비즈니스 컨설팅 | 사람과성장 코칭심리상담센터',
  description: '생존을 넘어, 비약적인 성장을 제안합니다. 800억 규모의 M&A를 성공시킨 실전가와 비즈니스의 새로운 판을 짜십시오.',
  alternates: {
    canonical: '/consulting',
  },
};

export default function ConsultingPage() {
  const services = [
    {
      title: 'HR 및 면접 교육',
      items: [
        '기업의 인재 선발 전문성 강화를 위한',
        '면접관 교육 및 가이드',
      ],
    },
    {
      title: '창업 및 경영전략',
      items: [
        '스타트업 비즈니스 모델 기획',
        '신사업 실행 전략 수립',
      ],
    },
    {
      title: 'AI 및 빅데이터 도입 전략',
      items: [
        '기업 맞춤형 AI 교육',
        '빅데이터 분석 서비스 개발',
      ],
    },
    {
      title: '마케팅 및 기획력 향상',
      items: [
        '데이터 기반 마케팅 전략',
        '실무 기획력 강화 프로세스',
      ],
    },
  ];

  return (
    <div className="bg-white text-[#222222]">
      {/* 1. Header Section */}
      <section className="pt-20 pb-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="mg-hero-1 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#222222]">
          비즈니스 컨설팅
        </h1>
        <p className="mg-hero-2 mt-4 text-base sm:text-lg text-[#222222] font-normal">
          Strategic Growth: 함께 이루는 거대한 숲, 조직의 성장
        </p>
      </section>

      {/* 2. Main Circular Image */}
      <section className="py-6 flex justify-center">
        <div className="mg-hero-3 w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-sm border border-gray-150 group">
          <img
            src="/images/file_1264118958.png"
            alt="비즈니스 컨설팅 대표 이미지"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </section>

      {/* 3. Core Text */}
      <section className="py-8 max-w-3xl mx-auto px-4 text-center space-y-2 text-base sm:text-lg text-[#222222] font-normal leading-relaxed">
        <Reveal>
          <p className="font-medium text-xl text-gray-900">
            생존을 넘어, 비약적인 성장을 제안합니다.
          </p>
          <p>
            사람과성장은 단순한 이론에 그치지 않고, 기업의 실질적인 성과와 지속 가능한 시스템 구축을 돕습니다.
          </p>
          <p className="font-medium text-brand-orange">
            800억 규모의 M&A를 성공시킨 실전가와 비즈니스의 새로운 판을 짜십시오.
          </p>
        </Reveal>
      </section>

      {/* Divider */}
      <ScrollDivider />

      {/* 4. Four Core Solutions (2x2 Grid) */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 100} className="h-full">
              <div
                className="mg-card bg-[#faf9f8] p-8 rounded-2xl border border-gray-150 flex flex-col justify-start hover:shadow-md h-full"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-[#222222] mb-4 pb-2 border-b border-gray-200">
                  {srv.title}
                </h3>
                <div className="space-y-1 text-sm sm:text-base text-[#333333] leading-relaxed">
                  {srv.items.map((item, i) => (
                    <p key={i}>{item}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Partner Reference Strip (Subtle B2B Proof Point) */}
        <Reveal delay={100}>
          <div className="mt-10 bg-[#faf9f8] border border-gray-200/80 rounded-2xl px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 text-center md:text-left">
              <p className="text-xs font-semibold tracking-wider text-brand-orange">
                비즈니스 · AI 실행 파트너 — 그랑알파컨설팅
              </p>
              <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed">
                대기업·공공기관 AI 교육 레퍼런스와 Work-Redesign·창업/M&amp;A 상세 사례는 파트너사 그랑알파컨설팅에서 확인하실 수 있습니다.
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-2.5 shrink-0">
              <a
                href="https://grandalphakhk.com/ai-consulting"
                target="_blank"
                rel="noopener noreferrer"
                className="mg-btn inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 hover:border-brand-orange hover:text-brand-orange"
              >
                AI 컨설팅
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://grandalphakhk.com/references"
                target="_blank"
                rel="noopener noreferrer"
                className="mg-btn inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 hover:border-brand-orange hover:text-brand-orange"
              >
                교육·레퍼런스
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://grandalphakhk.com/23"
                target="_blank"
                rel="noopener noreferrer"
                className="mg-btn inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 hover:border-brand-orange hover:text-brand-orange"
              >
                창업·M&amp;A 자문
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Divider */}
      <ScrollDivider />

      {/* 5. Details & Contact Box (#eeeae7) */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-[#eeeae7] rounded-2xl p-8 sm:p-12 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left info */}
            <div className="space-y-3 text-center md:text-left border-b md:border-b-0 md:border-r border-gray-300 pb-6 md:pb-0 md:pr-8">
              <p className="text-base sm:text-lg text-[#222222] leading-relaxed font-normal">
                조직의 규모와 해결하고자 하는 과제의 범위에 따라
              </p>
              <p className="text-base sm:text-lg text-[#222222] leading-relaxed font-semibold">
                맞춤형 솔루션이 구성됩니다.
              </p>
              <p className="text-sm sm:text-base text-gray-600 pt-2">
                비즈니스 컨설팅은 <span className="font-semibold text-brand-orange">회기당 120분</span> 진행됩니다.
              </p>
            </div>

            {/* Right contacts */}
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h4 className="text-xl font-bold text-gray-900">
                비즈니스컨설팅 문의
              </h4>
              <div className="w-8 h-[2px] bg-brand-orange"></div>
              <div className="space-y-2 text-base text-gray-800">
                <a
                  href="tel:02-566-8291"
                  className="flex items-center gap-2 hover:text-brand-orange transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  T: 02-566-8291
                </a>
                <a
                  href="mailto:sgcenter0123@gmail.com"
                  className="flex items-center gap-2 hover:text-brand-orange transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-orange" />
                  E: sgcenter0123@gmail.com
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#fcfbfa] border-t border-gray-200 text-center">
        <Reveal className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            실질적인 성장을 위한 비즈니스 파트너
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-8">
            경영진 및 조직의 핵심 과제를 진단하고 최적의 실행 전략을 제안합니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://talk.naver.com/ct/wkeai2e?frm=mnmb&frm=nmb_detail#nafullscreen"
              target="_blank"
              rel="noopener noreferrer"
              className="mg-btn px-6 py-3 bg-brand-orange text-white rounded-full font-semibold hover:bg-[#e04f1c] shadow-sm"
            >
              컨설팅 상담 신청
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
