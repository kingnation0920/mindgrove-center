import React from 'react';
import { Phone, Calendar } from 'lucide-react';

export default function MobileBookingBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      role="region"
      aria-label="빠른 상담 및 예약"
    >
      <div className="max-w-lg mx-auto flex items-center gap-2.5">
        <a
          href="tel:02-566-8291"
          className="mg-btn flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white border border-gray-300 rounded-xl text-sm font-semibold text-gray-800 hover:border-brand-orange hover:text-brand-orange"
        >
          <Phone className="w-4 h-4 text-brand-orange shrink-0" />
          <span>전화 문의</span>
        </a>
        <a
          href="https://naver.me/GSQTsIoF"
          target="_blank"
          rel="noopener noreferrer"
          className="mg-btn flex-[1.35] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-brand-orange hover:bg-[#e04f1c] text-white rounded-xl text-sm font-semibold shadow-sm"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>네이버 예약</span>
        </a>
      </div>
    </div>
  );
}
