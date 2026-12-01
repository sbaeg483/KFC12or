import React, { useState } from 'react';
import { ShieldCheck, Flame, Sparkles, ChefHat } from 'lucide-react';

export const StorySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recipe' | 'pressure' | 'meat'>('recipe');

  const storyDetails = {
    recipe: {
      title: '11가지 비밀 시즈닝의 마법',
      subtitle: '커널 샌더스가 1939년에 완성한 전설의 오리지널 양념',
      content:
        '화이트 페퍼, 블랙 페퍼, 마늘, 생강 등 11가지 허브와 향신료의 엄격한 황금 비율. 80년이 넘는 세월 동안 변함없이 지켜온 풍미로 어떤 치킨과도 비교할 수 없는 감칠맛을 냅니다.',
      tag: '11 Herbs & Spices',
      stat: '1939년 원조 레시피',
    },
    pressure: {
      title: '특수 압력 튀김 공법 (Pressure Fry)',
      subtitle: '육즙 손실을 원천 차단하는 KFC만의 조리 기술',
      content:
        '일반 튀김기와 달리 밀폐된 특수 고압 솥에서 튀겨내어, 닭고기 내부의 수분과 육즙이 밖으로 빠져나가지 못하게 가둡니다. 겉은 바삭하고 촉촉하며 속살은 극강의 부드러움을 유지합니다.',
      tag: 'High Pressure Fry',
      stat: '고온·고압 밀폐 튀김',
    },
    meat: {
      title: '100% 국내산 신선육 & 수제 조리',
      subtitle: '냉동육이 아닌 매일 아침 공급되는 신선한 원육',
      content:
        'HACCP 인증을 받은 깨끗한 환경에서 자란 100% 국내산 닭고기만을 엄선합니다. 매장에서 전문 쿡이 손으로 정성껏 양념을 입히는 핸드브레딩(Hand Breaded) 원칙을 고수합니다.',
      tag: '100% Fresh Chicken',
      stat: '국내산 냉장 신선육',
    },
  };

  const current = storyDetails[activeTab];

  return (
    <section id="about" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFF9F5] border border-orange-100 rounded-3xl p-8 lg:p-14 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Story Content */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[#E4002B] font-extrabold text-xs tracking-widest uppercase">
                  SECRET RECIPE STORY
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 leading-tight mt-2 [text-wrap:balance]">
                  전 세계가 사랑한 깊은 맛, <br />
                  <span className="text-[#E4002B]">11가지 비밀 조미료의 기적</span>
                </h2>
              </div>

              <p className="text-neutral-700 leading-relaxed text-base sm:text-lg">
                KFC 오리지널 치킨은 커널 샌더스가 완성한 <strong>11가지 비밀 양념</strong>을 그대로
                사용합니다. 고온 고압의 특수 압력 튀김기에서 정성껏 조리하여, 튀김옷은 짭조름하고
                부드러우며 치킨 속살은 육즙을 가득 머금어 차원이 다른 촉촉함을 선사합니다.
              </p>

              {/* Interactive Story Tabs */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => setActiveTab('recipe')}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'recipe'
                      ? 'bg-[#E4002B] text-white shadow-xs'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  11가지 비밀 양념
                </button>
                <button
                  onClick={() => setActiveTab('pressure')}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'pressure'
                      ? 'bg-[#E4002B] text-white shadow-xs'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  압력 튀김 공법
                </button>
                <button
                  onClick={() => setActiveTab('meat')}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'meat'
                      ? 'bg-[#E4002B] text-white shadow-xs'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  100% 국내산 신선육
                </button>
              </div>

              {/* Active Tab Explanation Box */}
              <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E4002B] bg-red-50 px-2 py-0.5 rounded">
                    {current.tag}
                  </span>
                  <span className="text-xs font-semibold text-neutral-500">{current.stat}</span>
                </div>
                <h4 className="text-base font-bold text-neutral-900">{current.title}</h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {current.content}
                </p>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-200 relative">
                <div className="aspect-video bg-gradient-to-tr from-amber-950 via-amber-900 to-red-950 rounded-2xl flex items-center justify-center text-white relative overflow-hidden group">
                  {/* Authentic KFC Original Chicken Image */}
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/DL_2177536_20260731162740237_26e4bd2b.png`}
                    alt="KFC 오리지널 치킨 비결"
                    referrerPolicy="no-referrer"
                    className="w-4/5 h-4/5 object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-300 z-10"
                  />

                  {/* Floating Secret 11 Badge */}
                  <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-amber-400/40 text-[11px] font-black text-amber-300 z-20 flex items-center gap-1.5">
                    <span>✨ SECRET 11 HERBS &amp; SPICES</span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 bg-black/75 backdrop-blur-md px-4 py-2 rounded-xl text-xs text-neutral-200 text-center border border-white/10 flex items-center justify-center gap-2 z-20">
                    <ChefHat className="w-3.5 h-3.5 text-amber-400" />
                    <span>겉은 바삭 짭조름 &amp; 속은 부드럽고 촉촉한 황금빛 육즙</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                    <div className="text-xl font-black text-[#E4002B]">11</div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">시크릿 허브 양념</div>
                  </div>
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                    <div className="text-xl font-black text-[#E4002B]">185°C</div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">고온 고압 조리</div>
                  </div>
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                    <div className="text-xl font-black text-[#E4002B]">100%</div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">국내산 신선육</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
