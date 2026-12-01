import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Menu, X, Sparkles, Clock, Crown, User, LogIn, Receipt } from 'lucide-react';
import { Store, MemberUser } from '../types';
import { getTierByKernels } from '../data/membershipData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStoreModal: () => void;
  onOpenNewsModal: (tab: 'promotions' | 'notices') => void;
  onOpenMembershipModal: () => void;
  onOpenAuthModal: (tab: 'login' | 'signup') => void;
  onOpenOrderHistoryModal: () => void;
  currentUser: MemberUser | null;
  selectedStore: Store | null;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenStoreModal,
  onOpenNewsModal,
  onOpenMembershipModal,
  onOpenAuthModal,
  onOpenOrderHistoryModal,
  currentUser,
  selectedStore,
}) => {
  const userTier = currentUser ? getTierByKernels(currentUser.kernels) : null;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeUntilNight, setTimeUntilNight] = useState('');
  const [isChickenNightNow, setIsChickenNightNow] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentSecond = now.getSeconds();

      if (currentHour === 21) {
        setIsChickenNightNow(true);
        const minsLeft = 59 - currentMinute;
        const secsLeft = 59 - currentSecond;
        setTimeUntilNight(
          `치킨나이트 진행 중! 남은 시간 ${String(minsLeft).padStart(2, '0')}:${String(secsLeft).padStart(2, '0')}`
        );
      } else {
        setIsChickenNightNow(false);
        let targetHours = 21 - currentHour;
        if (targetHours <= 0) {
          targetHours += 24;
        }
        let targetMins = 0 - currentMinute;
        let targetSecs = 0 - currentSecond;
        if (targetSecs < 0) {
          targetSecs += 60;
          targetMins -= 1;
        }
        if (targetMins < 0) {
          targetMins += 60;
          targetHours -= 1;
        }
        setTimeUntilNight(
          `오늘 치킨나이트(21:00)까지 ${String(targetHours).padStart(2, '0')}시간 ${String(targetMins).padStart(2, '0')}분`
        );
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Main Sticky Header (Clean Official KFC White Top Bar) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top-right slim utility bar (desktop) */}
          <div className="hidden md:flex items-center justify-end gap-3 pt-2 pb-1 text-[11px] text-neutral-500">
            {currentUser && userTier ? (
              <button
                onClick={onOpenMembershipModal}
                className="hover:text-[#E4002B] font-bold text-neutral-800 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Crown className="w-3 h-3 text-amber-500" />
                <span>
                  {currentUser.name}님 ({userTier.name} · {currentUser.kernels}커넬)
                </span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuthModal('login')}
                  className="hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  로그인
                </button>
                <span aria-hidden="true" className="text-neutral-300">|</span>
                <button
                  onClick={() => onOpenAuthModal('signup')}
                  className="hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  회원가입
                </button>
              </>
            )}

            <span aria-hidden="true" className="text-neutral-300">|</span>
            <button
              onClick={onOpenOrderHistoryModal}
              className="hover:text-neutral-900 transition-colors cursor-pointer"
            >
              주문내역조회
            </button>
            <span aria-hidden="true" className="text-neutral-300">|</span>
            <a href="#qna" className="hover:text-neutral-900 transition-colors">
              고객센터
            </a>
            <span aria-hidden="true" className="text-neutral-300">|</span>
            <button
              onClick={onOpenStoreModal}
              className="hover:text-neutral-900 transition-colors cursor-pointer flex items-center gap-1"
              title="매장 변경"
            >
              <span>{selectedStore ? selectedStore.name : '매장찾기'}</span>
            </button>

            {/* Bucket Icon Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="ml-1 inline-flex items-center justify-center bg-neutral-900 hover:bg-[#E4002B] text-white font-black text-[11px] w-6 h-6 rounded-b-lg rounded-t-xs transition-colors cursor-pointer tabular-nums"
              aria-label="장바구니 보기"
              title="장바구니 열기"
            >
              {cartCount}
            </button>
          </div>

          {/* Main Navigation Row */}
          <div className="h-14 sm:h-16 flex items-center justify-between gap-6">
            {/* Zone 1: Brand Logo + Official Sub-mark */}
            <div className="flex items-center gap-3 shrink-0">
              <a href="#" className="flex items-center group shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/albamon_logo_new_8796d30d.png`}
                  alt="KFC"
                  className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </a>
              <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-neutral-300" />
              <a
                href="#menu"
                className="hidden sm:inline-block text-xs sm:text-sm font-extrabold text-[#E4002B] hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                오리지널 공식 주문
              </a>
            </div>

            {/* Zone 2: Official KFC Horizontal Nav Links */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-black tracking-tight text-neutral-900">
              <a
                href="#menu"
                className="hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0"
              >
                DELIVERY
              </a>
              <button
                onClick={onOpenStoreModal}
                className="hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                STORE
              </button>
              <button
                onClick={() => onOpenNewsModal('promotions')}
                className="hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                NEWS
              </button>
              <button
                onClick={onOpenMembershipModal}
                className="hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                MEMBERSHIP
              </button>
              <a
                href="#qna"
                className="hover:text-[#E4002B] transition-colors whitespace-nowrap shrink-0"
              >
                CUSTOMER
              </a>
            </nav>

            {/* Zone 3: Quick Status / Order CTA + Mobile Bucket/Menu */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className={`hidden lg:flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md ${
                  isChickenNightNow
                    ? 'bg-red-50 text-[#E4002B]'
                    : 'text-neutral-500'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-[#E4002B]" />
                <span className="whitespace-nowrap">{timeUntilNight}</span>
              </div>

              <button
                onClick={onOpenCart}
                className="hidden md:inline-flex items-center gap-1.5 bg-[#E4002B] hover:bg-[#B80022] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>주문하기</span>
              </button>

              {/* Mobile Cart + Hamburger */}
              <button
                onClick={onOpenCart}
                className="md:hidden relative p-2 text-neutral-800 hover:text-[#E4002B] rounded-lg"
                aria-label="장바구니 보기"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#E4002B] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-neutral-800 hover:text-[#E4002B] focus:outline-hidden"
                aria-label="모바일 메뉴 열기"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-neutral-200 px-4 pt-3 pb-6 space-y-3">
            {/* Mobile Member Card or Login/Signup Bar */}
            {currentUser && userTier ? (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onOpenMembershipModal();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-3 bg-neutral-900 text-white rounded-xl text-xs font-bold"
                >
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-amber-300" />
                    <span>{currentUser.name}님</span>
                    <span className="bg-amber-400 text-neutral-950 px-1.5 py-0.5 rounded text-[10px] font-black">
                      {userTier.name}
                    </span>
                  </div>
                  <span className="font-mono font-black text-amber-300">{currentUser.kernels} 커넬 →</span>
                </button>
                <button
                  onClick={() => {
                    onOpenOrderHistoryModal();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2.5 bg-amber-50 border border-amber-200 text-amber-950 rounded-xl text-xs font-bold"
                >
                  <span className="flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-[#E4002B]" />
                    <span>나의 주문내역 보기</span>
                  </span>
                  <span className="text-[#E4002B] font-mono">
                    {(currentUser.orderHistory || []).length}건 →
                  </span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onOpenAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 bg-neutral-100 text-neutral-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#E4002B]" />
                  <span>로그인</span>
                </button>
                <button
                  onClick={() => {
                    onOpenAuthModal('signup');
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 bg-[#E4002B] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>멤버십 가입</span>
                </button>
              </div>
            )}

            <button
              onClick={() => {
                onOpenStoreModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between text-left p-2.5 bg-neutral-50 rounded-lg text-sm text-neutral-800 font-medium"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E4002B]" />
                <span>{selectedStore ? selectedStore.name : '매장 선택하기'}</span>
              </div>
              <span className="text-xs text-[#E4002B] font-bold">변경</span>
            </button>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-800 font-medium hover:text-[#E4002B]"
            >
              오리지널 치킨 소개
            </a>
            <a
              href="#benefits"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-800 font-medium hover:text-[#E4002B]"
            >
              특별 혜택 (1+1 안내)
            </a>
            <button
              onClick={() => {
                onOpenMembershipModal();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 text-amber-700 font-bold flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-amber-500" />
                <span>KFC 멤버십 (커넬 적립 혜택)</span>
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-extrabold">
                VIP 최대 50%
              </span>
            </button>
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-800 font-medium hover:text-[#E4002B]"
            >
              메뉴 라인업
            </a>
            <a
              href="#combo"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-800 font-medium hover:text-[#E4002B]"
            >
              추천 꿀조합 SET
            </a>
            <button
              onClick={() => {
                onOpenNewsModal('promotions');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 text-[#E4002B] font-bold flex items-center justify-between"
            >
              <span>프로모션 &amp; 새소식 공지</span>
              <span className="text-[10px] bg-red-100 text-[#E4002B] px-2 py-0.5 rounded font-extrabold">
                NEW
              </span>
            </button>
            <a
              href="#qna"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-800 font-medium hover:text-[#E4002B]"
            >
              자주 묻는 질문 (Q&amp;A)
            </a>
          </div>
        )}
      </header>
    </>
  );
};
