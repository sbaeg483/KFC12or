import React, { useState, useEffect } from 'react';
import {
  X,
  Crown,
  Sparkles,
  Gift,
  Cake,
  Calculator,
  ChevronDown,
  ChevronUp,
  Award,
  Ticket,
  Store,
  Bike,
  Smartphone,
  Info,
  LogIn,
  UserPlus,
  LogOut,
  History,
  ShieldCheck,
  Receipt,
  ArrowRight,
  Coins,
} from 'lucide-react';
import { MembershipTierId, MemberUser } from '../types';
import {
  MEMBERSHIP_TIERS,
  MEMBERSHIP_POLICIES,
  getTierByKernels,
  getNextTier,
} from '../data/membershipData';

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string, subMessage?: string) => void;
  initialTier?: MembershipTierId;
  currentUser: MemberUser | null;
  onOpenAuthModal: (tab: 'login' | 'signup') => void;
  onOpenOrderHistoryModal: () => void;
  onOpenCart: () => void;
  onLogout: () => void;
}

export const MembershipModal: React.FC<MembershipModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
  initialTier = 'general',
  currentUser,
  onOpenAuthModal,
  onOpenOrderHistoryModal,
  onOpenCart,
  onLogout,
}) => {
  const userTier = currentUser ? getTierByKernels(currentUser.kernels) : null;
  const userNextTier = userTier ? getNextTier(userTier.id) : null;

  const [activeTierId, setActiveTierId] = useState<MembershipTierId>(
    userTier ? userTier.id : initialTier
  );
  const [calcAmount, setCalcAmount] = useState<number>(50000);
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser) {
      setActiveTierId(getTierByKernels(currentUser.kernels).id);
    } else if (isOpen && !currentUser) {
      setActiveTierId(initialTier);
    }
  }, [isOpen, currentUser, initialTier]);

  if (!isOpen) return null;

  const currentTier = MEMBERSHIP_TIERS.find((t) => t.id === activeTierId) || MEMBERSHIP_TIERS[0];

  // Calculator computations: 5,000 KRW = 1 kernel
  const calculatedKernels = Math.floor(calcAmount / 5000);
  const predictedTier = getTierByKernels(calculatedKernels);
  const nextTier = getNextTier(predictedTier.id);
  const kernelsToNextTier = nextTier ? nextTier.requiredKernels - calculatedKernels : 0;

  // Logged-in user progress computation
  const userProgressPercent = currentUser
    ? userNextTier
      ? Math.min(
          100,
          Math.max(
            4,
            Math.round(
              ((currentUser.kernels - (userTier?.requiredKernels || 0)) /
                (userNextTier.requiredKernels - (userTier?.requiredKernels || 0))) *
                100
            )
          )
        )
      : 100
    : 0;

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case '매장방문 전용':
        return <Store className="w-3.5 h-3.5 text-neutral-600" />;
      case '딜리버리 전용':
        return <Bike className="w-3.5 h-3.5 text-[#E4002B]" />;
      case '징거벨 오더 전용':
        return <Smartphone className="w-3.5 h-3.5 text-amber-600" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-red-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-900 text-white relative overflow-hidden">
          {/* Subtle background red accent */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#E4002B]/20 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-3.5 relative z-10">
            <div className="bg-white p-1 rounded-xl shadow-xs shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/albamon_logo_new_8796d30d.png`}
                alt="KFC"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded bg-[#E4002B] text-white tracking-wide">
                  KFC MEMBERSHIP
                </span>
                <span className="text-xs text-amber-300 font-bold flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5" /> 5천원 결제당 1커넬 적립
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white mt-1 tracking-tight">
                KFC 멤버십만의 특별한 혜택!
              </h2>
              <p className="text-xs text-neutral-300 hidden sm:block mt-0.5">
                구매 시 적립되는 커넬이 늘어날수록 만날 수 있는 특별한 혜택도 놓치지 마세요!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors cursor-pointer relative z-10"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1 bg-neutral-50/60">
          {/* === MY MEMBERSHIP STATUS DASHBOARD (Logged In vs Logged Out) === */}
          {currentUser && userTier ? (
            <div className="bg-gradient-to-br from-neutral-900 via-[#1a1a1a] to-[#2c0910] text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-neutral-800 relative overflow-hidden">
              <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#E4002B]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Top Row: Member Identity + Tier Badge + Logout */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black shadow-lg shrink-0 ${
                        userTier.id === 'general'
                          ? 'bg-neutral-700 text-white'
                          : userTier.id === 'silver'
                            ? 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900'
                            : userTier.id === 'gold'
                              ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950'
                              : 'bg-gradient-to-br from-amber-300 via-yellow-400 to-red-500 text-neutral-950 ring-2 ring-amber-300/60'
                      }`}
                    >
                      <Crown className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-lg sm:text-xl font-black text-white">
                          {currentUser.name}님
                        </span>
                        <span
                          className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                            userTier.id === 'general'
                              ? 'bg-neutral-700 text-neutral-200'
                              : userTier.id === 'silver'
                                ? 'bg-slate-200 text-slate-900'
                                : userTier.id === 'gold'
                                  ? 'bg-amber-400 text-neutral-950'
                                  : 'bg-[#E4002B] text-amber-300 ring-1 ring-amber-300/60'
                          }`}
                        >
                          {userTier.name} 등급
                        </span>
                        {currentUser.isVerified && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-400/30">
                            <ShieldCheck className="w-3 h-3" />
                            본인인증 완료
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-400 mt-1">
                        {currentUser.email} · 가입일 {currentUser.joinedAt}
                      </p>
                    </div>
                  </div>

                  {/* Current Kernel & Points Boxes + Logout */}
                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
                    <div className="bg-black/40 border border-white/10 rounded-2xl px-3.5 py-2 text-left sm:text-right">
                      <div className="text-[10px] text-neutral-400 font-medium">보유 커넬</div>
                      <div className="text-xl font-black text-amber-300 font-mono leading-tight">
                        {currentUser.kernels} <span className="text-xs font-bold">커넬</span>
                      </div>
                    </div>

                    <div className="bg-black/40 border border-white/10 rounded-2xl px-3.5 py-2 text-left sm:text-right">
                      <div className="text-[10px] text-neutral-400 font-medium flex items-center sm:justify-end gap-1">
                        <Coins className="w-3 h-3 text-emerald-400" />
                        <span>KFC 포인트</span>
                      </div>
                      <div className="text-xl font-black text-emerald-300 font-mono leading-tight">
                        {(currentUser.points || 0).toLocaleString()} <span className="text-xs font-bold">P</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onLogout();
                        onShowToast('로그아웃되었습니다.', '언제든 다시 로그인해 커넬을 확인하세요.');
                      }}
                      className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white rounded-xl text-xs font-bold border border-neutral-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>로그아웃</span>
                    </button>
                  </div>
                </div>

                {/* Progress Bar to Next Tier */}
                <div className="bg-black/30 rounded-2xl p-4 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-neutral-200">
                      {userNextTier ? (
                        <>
                          다음 <strong className="text-amber-300">{userNextTier.name} 등급</strong> 승급까지{' '}
                          <strong className="text-white font-mono">
                            {userNextTier.requiredKernels - currentUser.kernels} 커넬
                          </strong>{' '}
                          남음
                        </>
                      ) : (
                        <span className="text-amber-300 font-black">
                          👑 최고 등급 VIP 달성! 모든 최상위 혜택을 이용 중입니다.
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-bold text-neutral-400">
                      {currentUser.kernels} / {userNextTier ? userNextTier.requiredKernels : 70} 커넬
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#E4002B] via-red-500 to-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${userProgressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-0.5">
                    <span>적립 커넬은 적립일로부터 6개월(180일)간 유효합니다.</span>
                    <button
                      onClick={() => setIsHistoryOpen(!isHistoryOpen)}
                      className="text-amber-300 hover:text-amber-200 font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <History className="w-3.5 h-3.5" />
                      <span>{isHistoryOpen ? '커넬 적립 내역 닫기' : `커넬 적립 내역 (${currentUser.kernelHistory.length}건)`}</span>
                    </button>
                  </div>
                </div>

                {/* My Coupon Wallet Summary */}
                <div className="bg-black/35 rounded-2xl p-4 border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-black text-white">
                      <Ticket className="w-4 h-4 text-amber-300" />
                      <span>
                        나의 쿠폰함 (사용 가능{' '}
                        <strong className="text-amber-300">
                          {(currentUser.coupons || []).filter((c) => !c.isUsed).length}장
                        </strong>
                        )
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenCart();
                      }}
                      className="text-[11px] font-bold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>장바구니에서 바로 사용</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {(currentUser.coupons || []).length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(currentUser.coupons || []).map((cp) => (
                        <div
                          key={cp.id}
                          className={`px-3 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                            cp.isUsed
                              ? 'bg-white/5 border-white/5 opacity-50'
                              : 'bg-white/10 border-white/15'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#E4002B] text-white">
                                {cp.badge}
                              </span>
                              <span className="text-[10px] text-neutral-300">
                                {cp.applicableOrderType === 'delivery'
                                  ? '딜리버리'
                                  : cp.applicableOrderType === 'pickup'
                                    ? '포장/픽업'
                                    : '전채널'}
                              </span>
                            </div>
                            <div className="font-bold text-white truncate">{cp.title}</div>
                            <div className="text-[10px] text-neutral-400 truncate">
                              {cp.minOrderAmount.toLocaleString()}원 이상 · ~{cp.expiryDate}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-black px-2 py-1 rounded-lg shrink-0 ${
                              cp.isUsed
                                ? 'bg-neutral-700 text-neutral-400'
                                : 'bg-amber-400 text-neutral-950'
                            }`}
                          >
                            {cp.isUsed ? '사용완료' : '사용가능'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-neutral-400 py-1">보유 중인 쿠폰이 없습니다.</div>
                  )}
                </div>

                {/* Visible Recent Order History Block (주문내역) */}
                <div className="bg-black/35 rounded-2xl p-4 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-black text-white">
                      <Receipt className="w-4 h-4 text-amber-300" />
                      <span>나의 최근 주문내역 ({(currentUser.orderHistory || []).length}건)</span>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenOrderHistoryModal();
                      }}
                      className="text-[11px] font-bold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>전체 주문내역 보기</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {(currentUser.orderHistory || []).length > 0 ? (
                    <div className="space-y-2">
                      {(currentUser.orderHistory || []).slice(0, 2).map((order) => {
                        const firstItem = order.items[0]?.name || '주문 메뉴';
                        const summary =
                          order.items.length > 1
                            ? `${firstItem} 외 ${order.items.length - 1}건`
                            : `${firstItem} × ${order.items[0]?.quantity || 1}`;
                        return (
                          <div
                            key={order.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/5 hover:bg-white/10 transition-colors px-3.5 py-2.5 rounded-xl border border-white/10 text-xs"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#E4002B] text-white">
                                  {order.orderType === 'delivery' ? '배달' : '픽업'}
                                </span>
                                <span className="font-mono text-[11px] text-neutral-300 font-bold">
                                  {order.orderNumber}
                                </span>
                                <span className="text-[10px] text-neutral-400">
                                  {order.orderedAt} · {order.storeName}
                                </span>
                              </div>
                              <div className="font-bold text-white truncate">{summary}</div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                                {order.status}
                              </span>
                              <div className="text-right">
                                <div className="font-mono font-black text-white">
                                  {order.totalAmount.toLocaleString()}원
                                </div>
                                <div className="text-[10px] font-mono font-bold text-amber-300">
                                  +{order.earnedKernels} 커넬
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-xs text-neutral-400 py-2 text-center">
                      아직 주문내역이 없습니다. 첫 주문을 진행하시면 주문내역과 커넬이 자동 기록됩니다!
                    </div>
                  )}
                </div>

                {/* Expandable Kernel History */}
                {isHistoryOpen && (
                  <div className="bg-black/40 rounded-2xl p-3.5 border border-white/10 space-y-2 animate-in fade-in duration-150">
                    <div className="text-xs font-bold text-neutral-300 mb-1">커넬 적립 상세 내역</div>
                    {currentUser.kernelHistory.length > 0 ? (
                      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {currentUser.kernelHistory.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between text-xs bg-white/5 px-3 py-2 rounded-xl border border-white/5"
                          >
                            <div className="min-w-0 pr-2">
                              <div className="font-semibold text-white truncate">{item.description}</div>
                              <div className="text-[10px] text-neutral-400">
                                {item.date} · 결제금액 {item.amount.toLocaleString()}원
                              </div>
                            </div>
                            <span className="font-mono font-black text-amber-300 shrink-0">
                              +{item.kernelsEarned} 커넬
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-xs text-neutral-400 py-2 text-center">
                        아직 커넬 적립 내역이 없습니다. 5,000원 이상 첫 주문 시 커넬이 즉시 적립됩니다!
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Logged Out Sign-Up / Login Invitation Card */
            <div className="bg-white rounded-3xl p-5 border-2 border-dashed border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#E4002B] flex items-center justify-center shrink-0 border border-red-100">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-neutral-900">
                    로그인하고 나의 <span className="text-[#E4002B]">멤버십 등급 &amp; 커넬 양</span>을 확인하세요!
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    가입 즉시 징거 1천원 쿠폰 · 딜리버리 5천원 할인 · 버터 비스켓 무료 쿠폰 증정
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onOpenAuthModal('login')}
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>로그인</span>
                </button>
                <button
                  onClick={() => onOpenAuthModal('signup')}
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-[#E4002B] hover:bg-[#B80022] text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>멤버십 가입</span>
                </button>
              </div>
            </div>
          )}

          {/* Tier Selector Navigation Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                멤버십 등급 선택 (4 Tiers)
              </span>
              <span className="text-xs text-neutral-500">
                현재 등급: <strong className="text-neutral-900">{currentTier.displayName}</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MEMBERSHIP_TIERS.map((tier) => {
                const isSelected = tier.id === activeTierId;
                return (
                  <button
                    key={tier.id}
                    onClick={() => setActiveTierId(tier.id)}
                    className={`relative p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#E4002B] shadow-md ring-2 ring-[#E4002B]/20 -translate-y-0.5'
                        : 'bg-white/80 border-neutral-200 hover:bg-white hover:border-neutral-300'
                    }`}
                  >
                    {/* Top Tier Label */}
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span
                        className={`text-[11px] font-black px-2 py-0.5 rounded-md ${
                          tier.id === 'general'
                            ? 'bg-neutral-800 text-white'
                            : tier.id === 'silver'
                              ? 'bg-slate-200 text-slate-800'
                              : tier.id === 'gold'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-neutral-900 text-amber-300'
                        }`}
                      >
                        {tier.name}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#E4002B] animate-pulse" />
                      )}
                    </div>

                    <div>
                      <div className="text-base font-black text-neutral-900">
                        {tier.id === 'general' ? '가입즉시' : `${tier.requiredKernels} 커넬`}
                      </div>
                      <div className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                        {tier.id === 'general' ? '전 고객 대상' : `${tier.name} 승급 혜택`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tier Spotlight Card */}
          <div className="bg-white rounded-3xl border border-neutral-200 p-5 sm:p-6 shadow-xs space-y-6">
            {/* Tier Summary Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm ${
                    currentTier.id === 'general'
                      ? 'bg-neutral-800 text-white'
                      : currentTier.id === 'silver'
                        ? 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900 border border-slate-300'
                        : currentTier.id === 'gold'
                          ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 border border-amber-400'
                          : 'bg-gradient-to-br from-neutral-900 to-red-950 text-amber-300 border border-amber-500/40 ring-2 ring-amber-400/30'
                  }`}
                >
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-neutral-900">
                      {currentTier.displayName}
                    </h3>
                    <span className="text-xs bg-red-50 text-[#E4002B] font-bold px-2 py-0.5 rounded-full border border-red-200">
                      {currentTier.id === 'general' ? '가입 즉시 100% 증정' : `${currentTier.requiredKernels} 커넬 달성`}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    {currentTier.conditionDescription}
                  </p>
                </div>
              </div>

              {/* Maintenance Rule Pill */}
              <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl px-3.5 py-2 text-xs text-neutral-600 sm:text-right">
                <div className="text-[10px] text-neutral-400 font-bold uppercase">등급 유지 조건</div>
                <div className="font-semibold text-neutral-800 mt-0.5">
                  {currentTier.retentionDescription}
                </div>
              </div>
            </div>

            {/* Section 1: Welcome or Upgrade Coupons (가입혜택 / 승급혜택) */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-lg bg-red-100 text-[#E4002B]">
                  <Gift className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-black text-neutral-900">
                  [{currentTier.welcomeOrUpgradeTitle}]
                </h4>
                <span className="text-[11px] text-neutral-400">
                  {currentTier.id === 'general' ? '가입 즉시 쿠폰함 지급' : '승급일 기준 최초 1회 즉시 지급'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {currentTier.welcomeOrUpgradeCoupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    className={`relative rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                      coupon.highlight
                        ? 'bg-gradient-to-br from-red-50/90 to-amber-50/60 border-red-200 ring-1 ring-red-200/60'
                        : 'bg-white border-neutral-200'
                    }`}
                  >
                    <div>
                      {/* Badge / Channel */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded-md">
                          {getChannelIcon(coupon.channel)}
                          <span>{coupon.channel}</span>
                        </span>
                        <span className="text-xs font-black text-[#E4002B] bg-red-100/80 px-2 py-0.5 rounded-md">
                          {coupon.discount}
                        </span>
                      </div>

                      <h5 className="font-black text-sm text-neutral-900 leading-snug">
                        {coupon.title}
                      </h5>
                      <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                        {coupon.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400 font-medium">
                      <span>KFC APP 쿠폰함 자동 발급</span>
                      <Ticket className="w-3.5 h-3.5 text-neutral-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Regular Tier Benefits (등급 혜택 & 생일 축하 쿠폰) */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-black text-neutral-900">[등급혜택]</h4>
                <span className="text-[11px] text-neutral-400">정기 할인 및 생일 축하 특전</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentTier.tierBenefits.map((benefit) => {
                  const isBirthday = benefit.category === '생일쿠폰';
                  return (
                    <div
                      key={benefit.id}
                      className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                        isBirthday
                          ? 'bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 border-rose-200'
                          : 'bg-neutral-50/80 border-neutral-200'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isBirthday
                            ? 'bg-rose-500 text-white shadow-xs'
                            : 'bg-neutral-200 text-neutral-700'
                        }`}
                      >
                        {isBirthday ? <Cake className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                              isBirthday
                                ? 'bg-rose-200 text-rose-900'
                                : 'bg-neutral-200 text-neutral-700'
                            }`}
                          >
                            {isBirthday ? 'BIRTHDAY' : 'REGULAR'}
                          </span>
                          <span className="text-xs font-bold text-neutral-500">
                            {benefit.channel}
                          </span>
                        </div>
                        <h5 className="font-black text-sm text-neutral-900 mt-1">
                          {benefit.title}
                        </h5>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Kernel & Tier Simulator (커넬 적립 & 예상 등급 계산기) */}
          <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 text-white rounded-3xl p-5 sm:p-6 shadow-md border border-neutral-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-400 text-neutral-900 rounded-xl font-bold">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">
                    나의 커넬 &amp; 멤버십 등급 모의 계산기
                  </h4>
                  <p className="text-xs text-neutral-300">
                    5,000원 결제당 1커넬 자동 적립! 결제 금액별 달성 가능한 등급을 확인해보세요.
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block text-xs font-mono text-amber-300 font-bold bg-neutral-800 px-3 py-1 rounded-full border border-neutral-700">
                5,000원 = 1커넬
              </span>
            </div>

            {/* Quick Amount Selector & Custom Input */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {[10000, 30000, 50000, 100000, 200000, 350000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setCalcAmount(amt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      calcAmount === amt
                        ? 'bg-[#E4002B] text-white shadow-xs'
                        : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    }`}
                  >
                    {(amt / 10000).toLocaleString()}만원
                  </button>
                ))}
              </div>

              {/* Slider & Display */}
              <div className="bg-neutral-950/60 p-4 rounded-2xl border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex justify-between text-xs text-neutral-400">
                    <span>결제 예정 금액</span>
                    <span className="text-white font-mono font-bold text-sm">
                      {calcAmount.toLocaleString()}원
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="500000"
                    step="5000"
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(Number(e.target.value))}
                    className="w-full accent-[#E4002B] cursor-pointer"
                  />
                </div>

                {/* Calculation Result Box */}
                <div className="flex items-center gap-4 bg-neutral-800/90 px-4 py-2.5 rounded-xl border border-neutral-700 shrink-0">
                  <div className="text-right">
                    <div className="text-[11px] text-neutral-400">적립 커넬</div>
                    <div className="text-xl font-black text-amber-300 font-mono">
                      {calculatedKernels} 커넬
                    </div>
                  </div>
                  <div className="w-px h-8 bg-neutral-700" />
                  <div>
                    <div className="text-[11px] text-neutral-400">달성 예상 등급</div>
                    <div className="text-base font-black text-white flex items-center gap-1">
                      <span>{predictedTier.name}</span>
                      <Crown className="w-4 h-4 text-amber-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Prediction Feedback & Next Tier Progress */}
              <div className="text-xs bg-neutral-800/50 p-3 rounded-xl border border-neutral-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-neutral-300">
                  {predictedTier.id === 'vip' ? (
                    <span className="text-amber-300 font-bold">
                      👑 축하합니다! 최고 등급인 VIP 등급으로 승급되며 딜리버리 50% 할인 쿠폰과 스페셜팩 100원 쿠폰이 제공됩니다!
                    </span>
                  ) : (
                    <span>
                      {calcAmount.toLocaleString()}원 구매 시 <strong>{predictedTier.name} 등급</strong> 달성!
                      {nextTier && (
                        <span className="ml-1 text-neutral-400">
                          (다음 {nextTier.name} 등급까지 <strong>{kernelsToNextTier} 커넬</strong> 필요)
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setActiveTierId(predictedTier.id)}
                  className="text-xs font-bold text-amber-300 hover:text-amber-200 underline text-left shrink-0 cursor-pointer"
                >
                  {predictedTier.name} 혜택 상세 보기 →
                </button>
              </div>
            </div>
          </div>

          {/* Official Operating Policies (* 멤버십 운영 안내) */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-xs">
            <button
              onClick={() => setIsPoliciesOpen(!isPoliciesOpen)}
              className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-neutral-50 transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-neutral-100 text-neutral-700">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-neutral-900">
                    * 멤버십 운영 안내 (필독 유의사항)
                  </h4>
                  <p className="text-xs text-neutral-500">
                    커넬 적립 기준, 유효기간, 승급 및 쿠폰 사용 규칙 총 14가지 원칙
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-500">
                <span>{isPoliciesOpen ? '접기' : '전체보기'}</span>
                {isPoliciesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            {isPoliciesOpen && (
              <div className="p-5 pt-0 border-t border-neutral-100 bg-neutral-50/50 space-y-3 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-neutral-600 mt-4">
                  {MEMBERSHIP_POLICIES.map((policy, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-xl border border-neutral-200/80 flex items-start gap-2.5 shadow-2xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-red-100 text-[#E4002B] font-bold text-[11px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-neutral-900 text-xs">{policy.title}</div>
                        <div className="text-neutral-500 text-[11px] mt-0.5 leading-relaxed">
                          {policy.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-red-50/70 border border-red-200 rounded-xl text-[11px] text-red-900 space-y-1">
                  <p className="font-bold">⚠️ 멤버십 쿠폰 및 교환권 이용 제한 안내</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-neutral-700">
                    <li>생일축하 쿠폰은 발급일로부터 30일간 매장방문 전용으로만 사용 가능합니다.</li>
                    <li>제품교환권은 타 쿠폰과 중복 사용이 불가하며, 야구장/공항/휴게소 등 일부 특수 매장에서는 사용이 불가합니다.</li>
                    <li>승급 쿠폰은 최초 승급 시 1회 본인인증 완료 회원에 한하여 즉시 지급됩니다.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer (Action CTA) */}
        <div className="p-4 sm:p-5 border-t border-neutral-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-neutral-500 text-center sm:text-left">
            {currentUser && userTier ? (
              <span>
                <strong className="text-neutral-900">{currentUser.name}님</strong>은 현재{' '}
                <strong className="text-[#E4002B]">{userTier.name} 등급</strong> ({currentUser.kernels} 커넬 보유)입니다.
              </span>
            ) : (
              <span>
                <span className="font-bold text-neutral-800">지금 회원가입 시</span> 징거 단품 1천원 쿠폰 + 5천원 할인 쿠폰 즉시 증정!
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {!currentUser ? (
              <button
                onClick={() => onOpenAuthModal('signup')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs"
              >
                <UserPlus className="w-4 h-4 text-amber-300" />
                <span>회원가입 &amp; 쿠폰 받기</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  const menuEl = document.getElementById('menu');
                  if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs"
              >
                <Crown className="w-4 h-4 text-amber-300" />
                <span>주문하고 커넬 적립하기</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-[#E4002B] hover:bg-[#B80022] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>확인 완료</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
