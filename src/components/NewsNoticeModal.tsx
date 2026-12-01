import React, { useState } from 'react';
import {
  X,
  Megaphone,
  Gift,
  Calendar,
  ChevronRight,
  ChevronDown,
  Search,
  Sparkles,
  ArrowRight,
  Tag,
  CheckCircle2,
} from 'lucide-react';
import { PromotionItem, NoticeItem } from '../types';
import { PROMOTIONS_LIST, NOTICES_LIST } from '../data/newsData';

interface NewsNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'promotions' | 'notices';
  onSelectPromotionAction?: (promoId: string) => void;
}

export const NewsNoticeModal: React.FC<NewsNoticeModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'promotions',
  onSelectPromotionAction,
}) => {
  const [activeTab, setActiveTab] = useState<'promotions' | 'notices'>(defaultTab);
  const [searchNotice, setSearchNotice] = useState('');
  const [selectedNoticeCategory, setSelectedNoticeCategory] = useState<string>('all');
  const [expandedNoticeId, setExpandedNoticeId] = useState<string | null>('notice-1');

  if (!isOpen) return null;

  const filteredNotices = NOTICES_LIST.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchNotice.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchNotice.toLowerCase());
    if (!matchesSearch) return false;
    if (selectedNoticeCategory === 'all') return true;
    return notice.category === selectedNoticeCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 text-[#E4002B] rounded-2xl flex items-center justify-center font-bold">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">프로모션 &amp; 새소식</h3>
              <p className="text-xs text-neutral-500">KFC의 최신 이벤트와 공식 공지사항을 확인하세요.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher Header */}
        <div className="p-3 bg-white border-b border-neutral-100 flex items-center justify-center shrink-0">
          <div className="p-1 bg-neutral-100 rounded-2xl flex gap-1 border border-neutral-200/80 w-full max-w-md">
            <button
              onClick={() => setActiveTab('promotions')}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'promotions'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Gift className="w-4 h-4 text-[#E4002B]" />
              <span>진행 중인 프로모션</span>
              <span className="bg-red-100 text-[#E4002B] text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {PROMOTIONS_LIST.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('notices')}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'notices'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Megaphone className="w-4 h-4 text-[#E4002B]" />
              <span>새소식 &amp; 공지사항</span>
              <span className="bg-neutral-200 text-neutral-700 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {NOTICES_LIST.length}
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable Body Container */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {activeTab === 'promotions' ? (
            /* =================== TAB 1: PROMOTIONS =================== */
            <div className="space-y-4">
              {PROMOTIONS_LIST.map((promo) => (
                <div
                  key={promo.id}
                  className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4 flex-1">
                    {/* Promotion Image Thumbnail if available */}
                    {promo.imageUrl ? (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-50 rounded-xl p-1.5 shrink-0 flex items-center justify-center border border-amber-100/70 group-hover:scale-105 transition-transform">
                        <img
                          src={promo.imageUrl}
                          alt={promo.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 text-[#E4002B] rounded-xl shrink-0 flex items-center justify-center text-3xl border border-red-100">
                        🎁
                      </div>
                    )}

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-extrabold bg-[#E4002B] text-white px-2 py-0.5 rounded">
                          {promo.badge}
                        </span>
                        <span className="text-xs text-neutral-500 font-medium flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-neutral-400" />
                          <span>{promo.period}</span>
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-neutral-900 group-hover:text-[#E4002B] transition-colors leading-snug">
                        {promo.title}
                      </h4>

                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {promo.description}
                      </p>

                      <p className="text-[11px] text-neutral-400 pt-0.5">
                        {promo.detailText}
                      </p>
                    </div>
                  </div>

                  {promo.actionText && (
                    <button
                      onClick={() => {
                        onClose();
                        if (onSelectPromotionAction) {
                          onSelectPromotionAction(promo.id);
                        } else {
                          const menuEl = document.getElementById('menu');
                          if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="shrink-0 w-full sm:w-auto px-4 py-2 bg-neutral-900 hover:bg-[#E4002B] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <span>{promo.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* =================== TAB 2: NOTICES =================== */
            <div className="space-y-4">
              {/* Search & Category Filter */}
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="공지사항 검색 (예: 신선육, 픽업, 점검, 판교)"
                    value={searchNotice}
                    onChange={(e) => setSearchNotice(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#E4002B] focus:bg-white transition-all"
                  />
                  {searchNotice && (
                    <button
                      onClick={() => setSearchNotice('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-700"
                    >
                      지우기
                    </button>
                  )}
                </div>

                {/* Category Filter Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {['all', '공지', '안내', '점검', '매장'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedNoticeCategory(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        selectedNoticeCategory === cat
                          ? 'bg-neutral-900 text-white border-neutral-900 shadow-2xs'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {cat === 'all' ? '전체 공지' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notice List Accordion */}
              <div className="space-y-2.5 pt-1">
                {filteredNotices.map((notice) => {
                  const isExpanded = expandedNoticeId === notice.id;
                  return (
                    <div
                      key={notice.id}
                      className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                        isExpanded
                          ? 'border-neutral-300 bg-neutral-50/60 shadow-2xs'
                          : 'border-neutral-200 bg-white hover:border-neutral-300'
                      }`}
                    >
                      <button
                        onClick={() =>
                          setExpandedNoticeId(isExpanded ? null : notice.id)
                        }
                        className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer focus:outline-hidden"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                notice.important
                                  ? 'bg-red-100 text-[#E4002B]'
                                  : 'bg-neutral-100 text-neutral-600'
                              }`}
                            >
                              {notice.category}
                            </span>
                            {notice.important && (
                              <span className="text-[10px] font-black text-[#E4002B]">
                                IMPORTANT
                              </span>
                            )}
                            <span className="text-xs text-neutral-400 font-mono">
                              {notice.date}
                            </span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                            {notice.title}
                          </h4>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-neutral-400 shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-neutral-800' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-1 text-xs text-neutral-700 leading-relaxed border-t border-neutral-200/70 whitespace-pre-line animate-in fade-in duration-150">
                          <div className="bg-white p-3.5 rounded-xl border border-neutral-200/60 text-neutral-600">
                            {notice.content}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {filteredNotices.length === 0 && (
                  <div className="text-center py-10 bg-neutral-50 rounded-2xl border border-neutral-200 text-neutral-500">
                    <p className="text-xs font-semibold">검색 조건에 맞는 공지사항이 없습니다.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-neutral-100 bg-neutral-50/80 flex items-center justify-between text-xs text-neutral-500">
          <span>KFC 코리아 공식 이벤트 및 공지 안내</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
