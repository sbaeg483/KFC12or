import React from 'react';
import {
  Clock,
  Calendar,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Zap,
  Crown,
  Gift,
  ArrowRight,
  UserPlus,
  LogIn,
  Receipt,
} from 'lucide-react';
import { MemberUser } from '../types';
import { getTierByKernels, getNextTier } from '../data/membershipData';

interface PromotionSectionProps {
  onFilterEligible: () => void;
  isChickenNightActive: boolean;
  onToggleChickenNightTest: () => void;
  onOpenMembershipModal?: () => void;
  onOpenAuthModal?: (tab: 'login' | 'signup') => void;
  onOpenOrderHistoryModal?: () => void;
  currentUser?: MemberUser | null;
}

export const PromotionSection: React.FC<PromotionSectionProps> = ({
  onFilterEligible,
  isChickenNightActive,
  onToggleChickenNightTest,
  onOpenMembershipModal,
  onOpenAuthModal,
  onOpenOrderHistoryModal,
  currentUser,
}) => {
  const userTier = currentUser ? getTierByKernels(currentUser.kernels) : null;
  const userNextTier = userTier ? getNextTier(userTier.id) : null;
  // Calculate next 11th of month
  const today = new Date();
  const currentDay = today.getDate();
  const next11th = new Date(today.getFullYear(), today.getMonth() + (currentDay > 11 ? 1 : 0), 11);
  const diffDays = Math.ceil((next11th.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <section id="benefits" className="py-20 bg-neutral-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#E4002B] font-bold text-xs tracking-wider uppercase bg-red-100 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SPECIAL PROMOTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight [text-wrap:balance]">
            KFC를 가장 스마트하게 즐기는{' '}
            <span className="text-[#E4002B]">1+1 혜택</span>
          </h2>
          <p className="text-neutral-600 mt-3 text-base sm:text-lg">
            놓치면 손해! 매일 밤과 매월 11일에 찾아오는 치킨 원플러스원 찬스를 누리세요.
          </p>

          {/* Quick promotion simulation toggle for testing experience */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              onClick={onToggleChickenNightTest}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                isChickenNightActive
                  ? 'bg-red-600 text-white border-red-700 shadow-xs'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {isChickenNightActive
                  ? '🔥 1+1 치킨나이트 모드 적용 중 (클릭 시 일반 모드로 전환)'
                  : '✨ 1+1 치킨나이트 체험 모드 켜기 (21~22시 가상 적용)'}
              </span>
            </button>
          </div>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card 1: 매일 밤 치킨나이트 */}
          <div className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm hover:shadow-lg transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-red-50 text-[#E4002B] rounded-2xl flex items-center justify-center text-2xl font-bold border border-red-100">
                  🌙
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-neutral-900 text-white">
                  <span>매일 1시간 한정</span>
                </div>
              </div>

              <h3 className="text-2xl font-black text-neutral-900 group-hover:text-[#E4002B] transition-colors">
                매일 밤 9시 ~ 10시 <br />
                <span className="text-[#E4002B]">[치킨나이트]</span>
              </h3>

              <p className="text-neutral-600 mt-3 text-sm sm:text-base leading-relaxed">
                하루를 마무리하는 야식 타임! 밤 9시부터 10시까지 치킨 1조각 구매 시{' '}
                <strong className="text-neutral-900 font-bold">1조각을 더(1+1)</strong> 무료로 증정합니다.
              </p>

              <div className="mt-5 space-y-2 bg-neutral-50 p-4 rounded-xl border border-neutral-100 text-xs sm:text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>오리지널 치킨 1조각 구매 시 1조각 무료</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>오리지널 통다리(순살) 1조각 구매 시 1조각 무료</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium text-xs sm:text-sm text-neutral-700">
                <Clock className="w-4 h-4 text-[#E4002B]" />
                <span>21:00 ~ 22:00</span>
              </span>

              <button
                onClick={onFilterEligible}
                className="font-bold text-xs sm:text-sm text-[#E4002B] hover:text-[#B80022] group-hover:translate-x-1 transition-all inline-flex items-center gap-1 cursor-pointer"
              >
                <span>1+1 대상 메뉴 보기</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: 매월 11일 올데이 올치킨나이트 */}
          <div className="bg-gradient-to-br from-[#E4002B] via-[#C80025] to-[#99001D] text-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl font-bold">
                  🗓️
                </div>
                <span className="bg-amber-300 text-neutral-950 text-xs font-black px-3 py-1 rounded-full uppercase">
                  SUPER DAY
                </span>
              </div>

              <h3 className="text-2xl font-black text-white">
                매월 11일 단 하루 <br />
                <span className="text-amber-200">[올데이 올치킨나이트]</span>
              </h3>

              <p className="text-white/90 mt-3 text-sm sm:text-base leading-relaxed">
                밤까지 기다릴 필요 없이! 11일에는{' '}
                <strong className="text-white font-bold">오픈 시간부터 마감까지 하루 종일 1+1</strong> 혜택이 적용됩니다.
              </p>

              <div className="mt-5 bg-black/20 backdrop-blur-xs p-4 rounded-xl border border-white/15 text-xs sm:text-sm text-white/90 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span>다음 올데이 치킨나이트</span>
                  <span className="font-black text-amber-300">
                    {next11th.getMonth() + 1}월 11일 (D-{diffDays})
                  </span>
                </div>
                <div className="text-white/70 text-xs">
                  매장 방문 및 KFC 공식 앱/웹 주문 시 자동 1+1 적용
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/90">
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>매월 11일 (All Day)</span>
              </span>

              <a
                href="#menu"
                className="font-bold text-xs sm:text-sm text-amber-300 hover:text-white group-hover:translate-x-1 transition-all inline-flex items-center gap-1"
              >
                <span>메뉴 둘러보기</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* KFC Membership Feature Highlight Banner */}
        {onOpenMembershipModal && (
          <div className="mt-10 max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-700 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-16 -left-16 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[#E4002B]/20 rounded-full blur-2xl pointer-events-none" />

              {currentUser && userTier ? (
                <>
                  <div className="space-y-2 relative z-10 text-center md:text-left">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black border border-amber-400/30">
                      <Crown className="w-3.5 h-3.5" />
                      <span>MY KFC MEMBERSHIP · {currentUser.name}님</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                      <span>현재 등급:</span>
                      <span className="text-amber-300">{userTier.name}</span>
                      <span className="text-sm font-mono bg-white/10 px-3 py-1 rounded-xl border border-white/15">
                        보유 {currentUser.kernels} 커넬
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                      {userNextTier ? (
                        <>
                          다음 <strong className="text-amber-300">{userNextTier.name} 등급</strong>까지{' '}
                          <strong className="text-white">{userNextTier.requiredKernels - currentUser.kernels} 커넬</strong> 남았습니다. (5,000원 결제당 1커넬 자동 적립)
                        </>
                      ) : (
                        <>
                          최고 등급 <strong className="text-amber-300">VIP 혜택</strong>을 이용 중입니다! 딜리버리 50% 할인 및 치즈징거통다리박스 생일 특전을 누려보세요.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="shrink-0 relative z-10 w-full md:w-auto flex flex-col sm:flex-row gap-2.5">
                    {onOpenOrderHistoryModal && (
                      <button
                        onClick={onOpenOrderHistoryModal}
                        className="px-5 py-3.5 bg-neutral-700 hover:bg-neutral-600 text-white rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Receipt className="w-4 h-4 text-amber-300" />
                        <span>주문내역 ({(currentUser.orderHistory || []).length})</span>
                      </button>
                    )}
                    <button
                      onClick={onOpenMembershipModal}
                      className="px-6 py-3.5 bg-[#E4002B] hover:bg-[#B80022] text-white rounded-2xl font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <Crown className="w-4 h-4 text-amber-300" />
                      <span>내 멤버십 카드 &amp; 혜택 보기</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2 relative z-10 text-center md:text-left">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black border border-amber-400/30">
                      <Crown className="w-3.5 h-3.5" />
                      <span>KFC MEMBERSHIP &amp; 커넬 적립</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      KFC 멤버십만의 특별한 혜택!
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                      구매 시 적립되는 커넬이 늘어날수록 만날 수 있는 특별한 혜택도 놓치지 마세요!
                      가입 즉시 <strong className="text-white">징거 1천원 구매 쿠폰</strong> &amp; 
                      <strong className="text-white"> 딜리버리 5천원 할인</strong> &amp; 
                      <strong className="text-white"> 버터 비스켓 무료</strong> 증정!
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-[11px] text-amber-200">
                      <span className="bg-neutral-800 px-2.5 py-1 rounded-md border border-neutral-700">5천원당 1커넬 적립</span>
                      <span className="bg-neutral-800 px-2.5 py-1 rounded-md border border-neutral-700">SILVER · GOLD · VIP 최대 50% 할인</span>
                      <span className="bg-neutral-800 px-2.5 py-1 rounded-md border border-neutral-700">생일 축하 무료 교환권</span>
                    </div>
                  </div>

                  <div className="shrink-0 relative z-10 w-full md:w-auto flex flex-col sm:flex-row gap-2.5">
                    {onOpenAuthModal && (
                      <>
                        <button
                          onClick={() => onOpenAuthModal('login')}
                          className="px-4 py-3.5 bg-neutral-700 hover:bg-neutral-600 text-white rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <LogIn className="w-4 h-4 text-amber-300" />
                          <span>로그인</span>
                        </button>
                        <button
                          onClick={() => onOpenAuthModal('signup')}
                          className="px-5 py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 rounded-2xl font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <UserPlus className="w-4 h-4" />
                          <span>멤버십 가입</span>
                        </button>
                      </>
                    )}
                    <button
                      onClick={onOpenMembershipModal}
                      className="px-5 py-3.5 bg-[#E4002B] hover:bg-[#B80022] text-white rounded-2xl font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <Gift className="w-4 h-4 text-amber-300" />
                      <span>등급 혜택 보기</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
