import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageSquare, Clock, Calendar } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export const metadata = {
  title: '운영시간 & 비용안내 | 사람과성장 코칭심리상담센터',
  description: '사람과성장은 100% 예약제로 운영됩니다. 운영시간 및 심리검사, 개인상담, 부부상담, 비즈니스 컨설팅 비용 안내.',
  alternates: {
    canonical: '/pricing',
  },
};

type PricingTier = {
  label: string;
  price: string;
  subtext?: string;
};

type PricingCard = {
  title: string;
  subtitle: string;
  image: string;
  specialPrice?: {
    label: string;
    amount: string;
  };
  tiers?: PricingTier[];
  footnotes?: string[];
  inquiryHeading?: string;
  descriptions?: string[];
};

export default function PricingPage() {
  const pricingCards: PricingCard[] = [
    {
      title: '개인상담 · 코칭',
      subtitle: '1인 기준 · 회기당 50분',
      image: '/images/file_1031373744.png',
      specialPrice: {
        label: '첫 방문 특별가',
        amount: '7만원',
      },
      tiers: [
        { label: '1회 상담', price: '10만원' },
        { label: '5회 정기', price: '40만원', subtext: '회당 8만원' },
        { label: '10회 정기', price: '70만원', subtext: '회당 7만원' },
      ],
      footnotes: ['정기 상담 등록 시 심리검사 제공'],
    },
    {
      title: '부부 · 가족 · 관계상담',
      subtitle: '2인 기준 · 회기당 100분',
      image: '/images/file_489556245.png',
      specialPrice: {
        label: '첫 방문 특별가',
        amount: '14만원',
      },
      tiers: [
        { label: '1회 상담', price: '18만원' },
        { label: '5회 정기', price: '80만원', subtext: '회당 16만원' },
        { label: '10회 정기', price: '140만원', subtext: '회당 14만원' },
      ],
      footnotes: [
        '정기 상담 등록 시 심리검사 제공',
        '3인 이상 별도 문의',
      ],
    },
    {
      title: '심리검사 · 해석상담',
      subtitle: '개인별 맞춤 심리평가',
      image: '/images/file_1570191323.png',
      inquiryHeading: '비용 별도 문의',
      descriptions: [
        '성격 · 기질 · 정서 · 대인관계 등',
        '검사 종류에 따라 비용 및 소요시간이 상이합니다.',
      ],
    },
    {
      title: '비즈니스 코칭 · 컨설팅',
      subtitle: 'CEO 및 경영진 · 회기당 120분',
      image: '/images/file_2111999606.png',
      inquiryHeading: '비용 별도 문의',
      descriptions: [
        '리더십 · 조직관리 · 경영 의사결정',
        '상담 목적과 요구에 따른 맞춤형 진행',
      ],
    },
  ];

  return (
    <div className="bg-white text-[#222222]">
      {/* 1. Header Section (#f5eee8) */}
      <section className="bg-[#f5eee8] py-16 text-center border-b border-gray-150">
        <div className="max-w-4xl mx-auto px-4">
          <span className="mg-hero-1 inline-block text-sm font-semibold tracking-widest text-[#ad9f94] uppercase">
            WELCOME
          </span>
          <h1 className="mg-hero-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#222222] mt-3">
            운영시간 & 예약
          </h1>
        </div>
      </section>

      {/* 2. Operating Hours & Reservation Details */}
      <section className="py-14 max-w-3xl mx-auto px-4 text-center space-y-4">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-bold text-[#222222] underline underline-offset-8">
            사람과성장은 100% 예약제로 운영됩니다.
          </h2>

          <div className="pt-4 text-base sm:text-lg text-[#222222] leading-relaxed space-y-2">
            <p className="font-semibold text-xl text-brand-orange">
              월요일 - 토요일 : 오전 9시 ~ 오후 22시
            </p>
            <p className="text-gray-600 font-medium">
              일요일 및 공휴일 휴무
            </p>
            <p className="text-sm sm:text-base text-gray-500">
              (종합검사 및 각종 심리검사 예약제 운영)
            </p>
          </div>

          <div className="pt-6 max-w-md mx-auto bg-gray-50 p-6 rounded-2xl border border-gray-200 text-left space-y-3 mt-4">
            <div className="flex items-center gap-3 text-base text-gray-800">
              <Phone className="w-5 h-5 text-brand-orange shrink-0" />
              <span><strong>예약 문의:</strong> 02-566-8291</span>
            </div>
            <div className="flex items-center gap-3 text-base text-gray-800">
              <Mail className="w-5 h-5 text-brand-orange shrink-0" />
              <span><strong>이메일:</strong> sgcenter0123@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-base text-gray-800">
              <MessageSquare className="w-5 h-5 text-brand-orange shrink-0" />
              <span><strong>카카오톡 검색:</strong> 사람과성장 코칭심리상담센터</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Pricing Banner Section (#e4e4e4) */}
      <section className="bg-[#e4e4e4] py-10 text-center border-y border-gray-300">
        <Reveal className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight">
            비용 안내
          </h2>
        </Reveal>
      </section>

      {/* 4. Pricing Cards (2x2 Grid) */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pricingCards.map((card, idx) => (
            <Reveal key={card.title} delay={(idx % 2) * 100} className="h-full">
              <div
                className="mg-card bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-sm hover:shadow-lg h-full group"
              >
                {/* Image */}
                <div className="w-24 h-24 rounded-full overflow-hidden shadow-sm border border-gray-200 mb-5 flex-shrink-0">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#222222]">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-gray-500 mt-1.5">
                  {card.subtitle}
                </p>

                {/* Card Content */}
                <div className="w-full border-t border-gray-100 mt-5 pt-6 flex-1 flex flex-col">
                  {card.specialPrice && card.tiers ? (
                    <>
                      <div className="mb-7">
                        <p className="text-sm font-medium text-brand-orange">
                          {card.specialPrice.label}
                        </p>
                        <p className="text-3xl font-bold text-brand-orange tracking-tight mt-1.5">
                          {card.specialPrice.amount}
                        </p>
                      </div>

                      <div className="w-full space-y-4 text-left flex-1 mb-6">
                        {card.tiers.map((tier) => (
                          <div
                            key={tier.label}
                            className="flex items-start justify-between gap-4"
                          >
                            <span className="text-[15px] text-[#333333] font-medium">
                              {tier.label}
                            </span>
                            <div className="text-right">
                              <p className="text-base font-bold text-[#222222] leading-tight">
                                {tier.price}
                              </p>
                              {tier.subtext && (
                                <p className="text-xs text-gray-500 mt-0.5">
                                  {tier.subtext}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {card.footnotes && (
                        <div className="w-full border-t border-gray-100 pt-5 mt-auto min-h-[66px] flex flex-col justify-center space-y-1.5 text-sm text-gray-600">
                          {card.footnotes.map((note) => (
                            <p key={note}>{note}</p>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="w-full flex-1 flex flex-col justify-center py-4">
                      <p className="text-xl sm:text-2xl font-bold text-[#222222] mb-4">
                        {card.inquiryHeading}
                      </p>
                      <div className="space-y-1.5 text-sm sm:text-[15px] text-gray-500 leading-relaxed">
                        {card.descriptions?.map((desc) => (
                          <p key={desc}>{desc}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#fcfbfa] border-t border-gray-200 text-center">
        <Reveal className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            지금 바로 상담 및 검사를 예약하세요
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-8">
            모든 상담과 검사는 100% 사전 예약제로 철저한 비밀 보장 속에 진행됩니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:02-566-8291"
              className="mg-btn px-6 py-3 bg-white border border-gray-300 rounded-full font-semibold text-gray-800 hover:border-brand-orange hover:text-brand-orange"
            >
              전화예약 02-566-8291
            </a>
            <a
              href="https://naver.me/GSQTsIoF"
              target="_blank"
              rel="noopener noreferrer"
              className="mg-btn px-6 py-3 bg-brand-orange text-white rounded-full font-semibold hover:bg-[#e04f1c] shadow-sm flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              네이버 예약 바로가기
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
