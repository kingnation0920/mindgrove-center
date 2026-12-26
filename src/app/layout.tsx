import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBookingBar from '@/components/MobileBookingBar';

export const metadata: Metadata = {
  title: '사람과성장 코칭심리상담센터',
  description: '서울 강남역 인근 프라이빗 심리상담센터. 심리검사, 개인 심리상담, 부부·가족상담, 시니어·애도 전문상담, 여성 창업자 멘탈 코칭, CEO 번아웃 상담, 성장코칭, 기업심리 EAP, 비즈니스 컨설팅 제공.',
  authors: [{ name: '사람과성장 코칭심리상담센터' }],
  metadataBase: new URL('https://mindgrove.kr'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/file_1967099491.png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: '사람과성장 코칭심리상담센터',
    description: '서울 강남역 인근 프라이빗 심리상담센터. 심리검사, 개인 심리상담, 부부·가족상담, 시니어·애도 전문상담, 여성 창업자 멘탈 코칭, CEO 번아웃 상담, 성장코칭, 기업심리 EAP, 비즈니스 컨설팅 제공.',
    url: 'https://mindgrove.kr',
    siteName: '사람과성장 코칭심리상담센터',
    images: [
      {
        url: '/images/file_809332737.png',
        width: 1200,
        height: 630,
        alt: '사람과성장 코칭심리상담센터',
      },
    ],
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '사람과성장 코칭심리상담센터',
    description: '서울 강남역 인근 프라이빗 코칭심리상담센터. 보건복지부 임상심리사 1급 · 보건복지부 사회복지사 1급 · 성평등가족부 청소년상담사 2급 센터장의 맞춤 상담 및 코칭 제공.',
    images: ['/images/file_809332737.png'],
  },
  verification: {
    google: 'x4ypx1lDTZrr8uYV0VfOiIeZpJZzbQYNnQwrlAZiaoo',
    other: {
      'naver-site-verification': '791f42106466b5fc217438865f12035eed00762a',
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Psychologist',
  'name': '사람과성장 코칭심리상담센터',
  'alternateName': '사람과 성장 코칭심리상담센터 강남서초본원',
  '@id': 'https://mindgrove.kr',
  'url': 'https://mindgrove.kr',
  'image': 'https://mindgrove.kr/images/file_809332737.png',
  'description': '서울 강남역 인근 프라이빗 심리상담센터. 심리검사, 개인 심리상담, 부부·가족상담, 시니어·애도 전문상담, 여성 창업자 멘탈 코칭, CEO 번아웃 상담, 성장코칭, 기업심리 EAP, 비즈니스 컨설팅 제공. 보건복지부 임상심리사 1급 · 보건복지부 사회복지사 1급 · 성평등가족부 청소년상담사 2급.',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': '강남대로 320 황화빌딩 10층 1001, 1002호',
    'addressLocality': '강남구',
    'addressRegion': '서울특별시',
    'postalCode': '06000',
    'addressCountry': 'KR'
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': '37.4979',
    'longitude': '127.0280'
  },
  'telephone': '+82-2-566-8291',
  'email': 'sgcenter0123@gmail.com',
  'openingHoursSpecification': {
    '@type': 'OpeningHoursSpecification',
    'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    'opens': '09:00',
    'closes': '22:00'
  },
  'priceRange': '₩₩₩',
  'currenciesAccepted': 'KRW',
  'paymentAccepted': '현금, 계좌이체, 카드',
  'areaServed': ['강남구', '서초구', '송파구', '역삼동', '선릉', '교대', '양재', '논현'],
  'founder': {
    '@type': 'Person',
    'name': '김민경',
    'jobTitle': '센터장 / 보건복지부 임상심리사 1급',
    'hasCredential': [
      { '@type': 'EducationalOccupationalCredential', 'name': '보건복지부 임상심리사 1급' },
      { '@type': 'EducationalOccupationalCredential', 'name': '보건복지부 사회복지사 1급' },
      { '@type': 'EducationalOccupationalCredential', 'name': '성평등가족부 청소년상담사 2급' }
    ],
    'alumniOf': [
      { '@type': 'EducationalOrganization', 'name': '명지대학교 일반대학원 코칭심리학과(코칭상담심리전공) 박사과정' },
      { '@type': 'EducationalOrganization', 'name': '명지대학교 통합치료대학원 상담심리학 석사 졸업' }
    ]
  },
  'legalName': '사람과성장 코칭심리상담센터',
  'taxID': '112-20-23060'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/* Google Analytics (GA4) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-HB14LCK34M"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
if (location.hostname === "mindgrove.kr" || location.hostname === "www.mindgrove.kr") {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-HB14LCK34M');
}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-800 antialiased selection:bg-brand-orange selection:text-white">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileBookingBar />
        <script type="text/javascript" src="//wcs.pstatic.net/wcslog.js" />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
if(!wcs_add) var wcs_add = {};
wcs_add["wa"] = "174e9dce44d5bd0";
if(window.wcs && (location.hostname === "mindgrove.kr" || location.hostname === "www.mindgrove.kr")) {
  wcs_do();
}
`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-VNHJ7FM4EC" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
if (location.hostname === "mindgrove.kr" || location.hostname === "www.mindgrove.kr") {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-VNHJ7FM4EC');
}
`,
          }}
        />
      </body>
    </html>
  );
}
