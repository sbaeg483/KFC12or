import React, { useState } from 'react';
import { Plus, Info, Sparkles, Check, Flame } from 'lucide-react';
import { MenuItem, CategoryType } from '../types';

interface MenuSectionProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  onOpenNutritionModal: (item?: MenuItem) => void;
  isChickenNightActive: boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  items,
  onAddToCart,
  onOpenNutritionModal,
  isChickenNightActive,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [onlyChickenNight, setOnlyChickenNight] = useState<boolean>(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const categories = [
    { key: 'all', label: '전체 메뉴' },
    { key: 'bone', label: '오리지널 (뼈)' },
    { key: 'boneless', label: '오리지널 통다리 (순살)' },
    { key: 'bucket', label: '버킷 & 세트' },
    { key: 'sides', label: '사이드 & 소스' },
  ];

  const filteredItems = items.filter((item) => {
    if (onlyChickenNight && !item.isChickenNightEligible) return false;
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1200);
  };

  const getItemVisual = (item: MenuItem) => {
    if (item.imageUrl) {
      return (
        <div className="w-full h-full p-1 sm:p-1.5 flex items-center justify-center">
          <img
            src={item.imageUrl}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="max-h-16 sm:max-h-24 w-full h-full object-contain mix-blend-multiply drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      );
    }
    if (item.category === 'bucket') {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🪣</span>
        </div>
      );
    }
    if (item.id.includes('thigh')) {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🍗</span>
        </div>
      );
    }
    if (item.id === 'mashed-potato') {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🥔</span>
        </div>
      );
    }
    if (item.id === 'coleslaw') {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🥗</span>
        </div>
      );
    }
    if (item.id === 'biscuit') {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🥐</span>
        </div>
      );
    }
    if (item.id.includes('sauce')) {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🌶️</span>
        </div>
      );
    }
    if (item.id.includes('coke')) {
      return (
        <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
          <span>🥤</span>
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center text-2xl sm:text-4xl group-hover:scale-105 transition-transform">
        <span>🍗</span>
      </div>
    );
  };

  return (
    <section id="menu" className="py-10 sm:py-14 bg-neutral-50/60 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-[#E4002B] font-extrabold text-[11px] sm:text-xs tracking-wider uppercase bg-red-50 border border-red-100 px-3 py-1 rounded-full">
            OUR MENU
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-2.5 tracking-tight [text-wrap:balance]">
            취향대로 즐기는 <span className="text-[#E4002B]">오리지널 라인업</span>
          </h2>
          <p className="text-neutral-600 mt-1.5 text-xs sm:text-sm">
            부위별 뼈 치킨부터 순살 통다리, 푸짐한 버킷과 추천 사이드까지 딱 맞는 구성을 선택하세요.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-5 sm:mb-6">
          {/* Category Tabs (Segmented control) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-neutral-200/80 rounded-2xl w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key as CategoryType)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Filters & Info */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
            <button
              onClick={() => setOnlyChickenNight(!onlyChickenNight)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                onlyChickenNight
                  ? 'bg-red-50 text-[#E4002B] border-red-300 shadow-xs'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E4002B]" />
              <span>1+1 대상 메뉴만 보기</span>
            </button>

            <button
              onClick={() => onOpenNutritionModal()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-neutral-500" />
              <span>영양성분/알레르기</span>
            </button>
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 shadow-xs hover:shadow-md transition-all duration-200 border border-neutral-200 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* 1+1 Banner Indicator if Chicken Night is active */}
                {item.isChickenNightEligible && isChickenNightActive && (
                  <div className="absolute top-0 right-0 z-10 bg-[#E4002B] text-white text-[9px] sm:text-[10px] font-black px-1.5 sm:px-2 py-0.5 rounded-bl-lg shadow-xs">
                    1+1 적용!
                  </div>
                )}

                <div>
                  {/* Thumbnail Container */}
                  <div className="h-20 sm:h-28 bg-amber-50/70 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-2.5 relative overflow-hidden group-hover:bg-amber-100/60 transition-colors">
                    {getItemVisual(item)}

                    {/* Metadata Badge */}
                    {item.badge && (
                      <span className="absolute top-1.5 left-1.5 bg-neutral-900/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {item.badge}
                      </span>
                    )}

                    {/* Calories metadata */}
                    {item.calories && (
                      <span className="hidden sm:inline absolute bottom-1 right-1.5 text-[10px] font-medium text-neutral-500 tabular-nums">
                        {item.calories}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-[#E4002B] transition-colors leading-snug line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-neutral-500 text-[11px] mt-0.5 line-clamp-1 leading-snug">
                    {item.description}
                  </p>

                  {/* Pieces or sub detail */}
                  {item.pieces && (
                    <div className="mt-1 text-[10px] sm:text-[11px] text-neutral-400 font-medium line-clamp-1">
                      구성: <span className="text-neutral-700">{item.pieces}</span>
                    </div>
                  )}
                </div>

                {/* Price & Action */}
                <div className="mt-2.5 sm:mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between gap-1">
                  <div className="flex flex-col">
                    {item.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through tabular-nums leading-none">
                        {item.originalPrice.toLocaleString()}원
                      </span>
                    )}
                    <span className="text-xs sm:text-sm font-black text-neutral-900 tabular-nums">
                      {item.price.toLocaleString()}원
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(item)}
                    className={`px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg font-bold transition-all flex items-center gap-0.5 sm:gap-1 cursor-pointer shrink-0 ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-100 hover:bg-[#E4002B] hover:text-white text-neutral-800'
                    }`}
                    title="장바구니에 담기"
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span className="text-[11px]">담김!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span className="text-[11px]">담기</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 mt-6">
            <p className="text-neutral-500 text-base font-medium">선택하신 조건의 메뉴가 없습니다.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setOnlyChickenNight(false);
              }}
              className="mt-3 text-[#E4002B] font-bold text-sm underline cursor-pointer"
            >
              전체 메뉴로 돌아가기
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
