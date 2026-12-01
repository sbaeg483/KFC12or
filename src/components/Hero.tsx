import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import {
  MENU_ITEMS,
  ORIGINAL_CHICKEN_IMG,
  MASHED_POTATO_IMG,
  SALSA_SAUCE_IMG,
  EGG_TART_IMG,
} from '../data/menuData';

interface HeroProps {
  onOpenStoreModal: () => void;
  onQuickAdd: (item: MenuItem) => void;
  popularItem: MenuItem;
  onOpenMembershipModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onQuickAdd,
  popularItem,
  onOpenMembershipModal,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [bestStartIdx, setBestStartIdx] = useState(0);

  const totalSlides = 3;

  // Featured items for the BEST MENU horizontal strip
  const bestMenus = MENU_ITEMS.filter((item) => Boolean(item.imageUrl)).slice(0, 8);
  const visibleCount = 4;
  const maxStartIdx = Math.max(0, bestMenus.length - visibleCount);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const handlePrevBest = () => {
    setBestStartIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNextBest = () => {
    setBestStartIdx((prev) => (prev >= maxStartIdx ? 0 : prev + 1));
  };

  const visibleBestMenus = bestMenus.slice(bestStartIdx, bestStartIdx + visibleCount);

  return (
    <section className="bg-white border-b border-neutral-100">
      {/* === 1. Full-Width Official KFC Style Carousel Banner === */}
      <div
        className="relative w-full bg-[#FCFBF9] border-b border-neutral-100 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[360px] flex items-center">
          {/* Slide 1: 매일 밤 9시-10시 & 매월 11일 하루종일 1+1 */}
          {activeSlide === 0 && (
            <div className="w-full py-5 sm:py-7 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 lg:gap-2 animate-in fade-in duration-300">
              {/* Left & Center Bold Korean Marker Typography */}
              <div className="lg:col-span-6 text-center lg:text-left space-y-1 sm:space-y-2 z-10">
                <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-1 text-lg sm:text-2xl lg:text-[1.9rem] font-black text-neutral-900 tracking-tight">
                  <span>1조각만 시켜도</span>
                  <span className="relative inline-block px-3 py-0.5 text-neutral-900">
                    <span>1조각 더!</span>
                    {/* Hand-drawn red oval loop */}
                    <svg
                      className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] text-[#E4002B] pointer-events-none"
                      viewBox="0 0 220 56"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <ellipse
                        cx="110"
                        cy="28"
                        rx="104"
                        ry="22"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        transform="rotate(-2 110 28)"
                      />
                    </svg>
                  </span>
                </div>

                <div className="relative inline-block">
                  <div className="text-4xl sm:text-6xl lg:text-[4.2rem] font-black tracking-tighter text-neutral-900 leading-none flex items-center justify-center lg:justify-start gap-1">
                    <span>매일 밤</span>
                    {/* Hand-drawn red star */}
                    <svg
                      className="w-6 h-6 sm:w-8 sm:h-8 text-[#E4002B] -mt-6 sm:-mt-9 shrink-0"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        d="M16 3 L19 12 L29 12 L21 18 L24 28 L16 22 L8 28 L11 18 L3 12 L13 12 Z"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>9시-10시</span>
                  </div>
                  {/* Sweeping red brush underline */}
                  <svg
                    className="w-4/5 sm:w-[72%] h-4 text-[#E4002B] mx-auto lg:ml-auto lg:mr-0 mt-0.5"
                    viewBox="0 0 300 18"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 12 C 80 6, 210 4, 296 10"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Center-Right: Giant 1+1 + Original Chicken Photography */}
              <div className="lg:col-span-3 relative flex items-center justify-center">
                <span className="absolute -top-3 sm:-top-5 left-4 sm:left-2 text-6xl sm:text-7xl lg:text-8xl font-black text-[#E4002B] tracking-tighter -rotate-6 select-none z-0">
                  1+1
                </span>
                <img
                  src={ORIGINAL_CHICKEN_IMG}
                  alt="KFC 오리지널 치킨 1+1"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-52 sm:w-80 lg:w-[360px] h-36 sm:h-56 lg:h-64 object-contain translate-y-2 saturate-[1.15] contrast-[1.06] drop-shadow-[0_20px_24px_rgba(0,0,0,0.22)]"
                />
              </div>

              {/* Far Right: 매월 11일 하루종일 */}
              <div className="lg:col-span-3 text-center lg:text-left space-y-0.5 z-10">
                <div className="relative inline-block">
                  {/* Crown mark over 11 */}
                  <svg
                    className="w-8 h-6 text-[#E4002B] mx-auto lg:ml-16 -mb-1"
                    viewBox="0 0 40 24"
                    fill="none"
                  >
                    <path
                      d="M4 20 L8 6 L16 14 L22 4 L28 14 L36 8 L34 20"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tighter text-neutral-900 leading-none">
                    매월 11일
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tighter text-neutral-900 leading-tight">
                  하루종일
                </div>
                <svg
                  className="w-40 sm:w-44 h-3.5 text-[#E4002B] mx-auto lg:mx-0"
                  viewBox="0 0 200 16"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 11 C 60 5, 140 4, 196 10"
                    stroke="currentColor"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          )}

          {/* Slide 2: 오리지널 통다리 꿀조합 광고 배너 */}
          {activeSlide === 1 && (
            <div className="w-full py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 animate-in fade-in duration-300">
              <div className="lg:col-span-6 text-center lg:text-left space-y-3 z-10">
                <p className="text-xs sm:text-sm font-extrabold text-[#E4002B] tracking-wide">
                  KFC 추천 시그니처 꿀조합
                </p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-neutral-900 leading-[1.02]">
                  오리지널
                  <span className="block text-[#E4002B]">통다리 꿀조합</span>
                </h2>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                  {popularItem.originalPrice && (
                    <span className="text-lg font-bold text-neutral-400 line-through tabular-nums">
                      {popularItem.originalPrice.toLocaleString()}원
                    </span>
                  )}
                  <span className="bg-[#E4002B] text-white px-4 py-1.5 text-2xl sm:text-3xl font-black tabular-nums">
                    {popularItem.price.toLocaleString()}원
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(popularItem)}
                    className="bg-neutral-900 hover:bg-[#E4002B] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>바로 담기</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative flex items-end justify-center w-[310px] sm:w-[480px] lg:w-[530px] h-52 sm:h-72 lg:h-80">
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[82%] h-7 bg-black/15 blur-xl rounded-full pointer-events-none" />
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/image_2ef4f377.png`}
                    alt="오리지널 통다리 버킷"
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-64 sm:w-[370px] lg:w-[420px] h-full object-contain -translate-x-4 sm:-translate-x-6 scale-105 mix-blend-multiply saturate-[1.1] contrast-[1.04] drop-shadow-[0_16px_22px_rgba(0,0,0,0.2)]"
                  />
                  <img
                    src={MASHED_POTATO_IMG}
                    alt="매쉬포테이토 & 그레이비"
                    referrerPolicy="no-referrer"
                    className="absolute right-[21%] sm:right-[19%] bottom-1 sm:bottom-2 z-20 w-36 sm:w-52 lg:w-60 object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.24)]"
                  />
                  <img
                    src={SALSA_SAUCE_IMG}
                    alt="스파이시 살사 소스"
                    referrerPolicy="no-referrer"
                    className="absolute right-[4%] sm:right-[3%] -bottom-2 sm:-bottom-1 z-30 w-36 sm:w-52 lg:w-60 object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Slide 3: 5,000원 이상 구매 영수증 QR 설문 & 멤버십 혜택 */}
          {activeSlide === 2 && (
            <div className="w-full py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 animate-in fade-in duration-300">
              <div className="lg:col-span-7 text-center lg:text-left space-y-3 z-10">
                <p className="text-xs sm:text-sm font-extrabold text-[#E4002B]">
                  KFC MEMBERSHIP &amp; RECEIPT EVENT
                </p>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tighter text-neutral-900 leading-[1.08] [text-wrap:balance]">
                  5,000원 이상 구매 시
                  <span className="block text-[#E4002B] mt-1">
                    영수증 QR 설문 에그타르트 증정
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 font-medium">
                  5천원 결제당 1커넬 적립 · VIP 딜리버리 최대 50% 할인 혜택까지!
                </p>
                <div className="pt-1 flex justify-center lg:justify-start">
                  <button
                    type="button"
                    onClick={() => onOpenMembershipModal?.()}
                    className="bg-[#E4002B] hover:bg-[#B80022] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    멤버십 혜택 확인하기 →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center gap-4">
                <img
                  src={EGG_TART_IMG}
                  alt="KFC 에그타르트"
                  referrerPolicy="no-referrer"
                  className="w-60 sm:w-96 lg:w-[420px] h-40 sm:h-64 lg:h-72 object-contain mix-blend-multiply saturate-[1.08] drop-shadow-[0_16px_22px_rgba(0,0,0,0.16)]"
                />
              </div>
            </div>
          )}

          {/* Left Carousel Arrow */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="이전 배너"
            className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Carousel Arrow */}
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="다음 배너"
            className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom-Center Pagination Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`배너 ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx
                    ? 'w-2 bg-neutral-800'
                    : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* === 2. Official KFC Style BEST MENU Horizontal Row === */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-xl sm:text-2xl font-black italic tracking-tight text-neutral-900 uppercase">
            BEST MENU
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevBest}
              disabled={bestStartIdx === 0}
              aria-label="이전 인기 메뉴"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded border border-neutral-200 flex items-center justify-center text-neutral-600 hover:border-[#E4002B] hover:text-[#E4002B] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextBest}
              aria-label="다음 인기 메뉴"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded border border-neutral-200 flex items-center justify-center text-neutral-600 hover:border-[#E4002B] hover:text-[#E4002B] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {visibleBestMenus.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-neutral-100 hover:border-red-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-2xs hover:shadow-md group"
            >
              <div className="h-16 sm:h-24 flex items-center justify-center mb-1.5 sm:mb-2.5 overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="max-h-16 sm:max-h-24 w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <span className="text-2xl sm:text-3xl">🍗</span>
                )}
              </div>
              <div className="space-y-1 sm:space-y-1.5">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-neutral-900 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 line-clamp-1">
                    {item.pieces || '오리지널 시그니처'}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-1.5 sm:pt-2 border-t border-neutral-100 gap-1">
                  <span className="font-black text-xs sm:text-sm text-neutral-900 font-mono tabular-nums">
                    {item.price.toLocaleString()}원
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="px-2 sm:px-2.5 py-1 bg-neutral-900 hover:bg-[#E4002B] text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3 h-3" />
                    <span>담기</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
