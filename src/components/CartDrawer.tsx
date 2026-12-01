import React, { useState, useEffect } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Bike,
  Store as StoreIcon,
  Sparkles,
  ArrowRight,
  Clock,
  MapPin,
  Check,
  AlertCircle,
  Crown,
  Ticket,
  Coins,
  ChevronDown,
  ChevronUp,
  Tag,
} from 'lucide-react';
import { CartItem, OrderType, Store, OrderDetails, MemberUser, UserCoupon } from '../types';
import {
  PROMO_COUPON_CODES,
  isCouponEligible,
  calculateCouponDiscount,
} from '../data/membershipData';
import { DRINK_FLAVORS, DRINK_SIZES, DrinkSizeId } from '../data/menuData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartKey: string, newQuantity: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onUpdateDrinkOption?: (cartKey: string, drink: string, size: DrinkSizeId) => void;
  onClearCart: () => void;
  onCheckout: (details: OrderDetails) => void;
  selectedStore: Store | null;
  onOpenStoreModal: () => void;
  isChickenNightActive: boolean;
  currentUser: MemberUser | null;
  onOpenAuthModal: (tab: 'login' | 'signup') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateDrinkOption,
  onCheckout,
  selectedStore,
  onOpenStoreModal,
  isChickenNightActive,
  currentUser,
  onOpenAuthModal,
}) => {
  const [orderType, setOrderType] = useState<OrderType>('pickup');
  const [orderNote, setOrderNote] = useState('');

  // Pickup time states
  const [pickupPreset, setPickupPreset] = useState<'now' | '30m' | '45m' | '60m' | 'custom'>('now');
  const [customPickupTime, setCustomPickupTime] = useState('21:30');

  // Delivery address states
  const [mainAddress, setMainAddress] = useState('서울특별시 서초구 강남대로 390');
  const [detailAddress, setDetailAddress] = useState('101동 1204호');
  const [recipientPhone, setRecipientPhone] = useState('010-1234-5678');
  const [riderNote, setRiderNote] = useState('문 앞에 두고 벨 눌러주세요');
  const [addressError, setAddressError] = useState('');

  // Coupon & Point states
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);
  const [appliedPromoCoupon, setAppliedPromoCoupon] = useState<UserCoupon | null>(null);
  const [isCouponListOpen, setIsCouponListOpen] = useState(false);
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoCodeError, setPromoCodeError] = useState('');
  const [pointsToUse, setPointsToUse] = useState<number>(0);

  // Clear or validate selected coupon & points when user, orderType, or cart items change
  const subtotal = items.reduce((sum, cartItem) => sum + cartItem.item.price * cartItem.quantity, 0);
  const deliveryFee = orderType === 'delivery' ? (subtotal >= 15000 ? 0 : 3000) : 0;
  const preDiscountTotal = subtotal + deliveryFee;

  useEffect(() => {
    if (!currentUser) {
      setSelectedCouponId(null);
      setPointsToUse(0);
    }
  }, [currentUser]);

  // Resolve active coupon (either member wallet coupon or promo code coupon)
  const memberCoupons = currentUser?.coupons || [];
  const selectedMemberCoupon = selectedCouponId
    ? memberCoupons.find((c) => c.id === selectedCouponId) || null
    : null;
  const candidateCoupon = selectedMemberCoupon || appliedPromoCoupon;
  const couponEligibility = candidateCoupon
    ? isCouponEligible(candidateCoupon, orderType, subtotal)
    : { eligible: false };
  const activeCoupon = couponEligibility.eligible ? candidateCoupon : null;

  useEffect(() => {
    if (candidateCoupon && !couponEligibility.eligible) {
      if (selectedMemberCoupon) setSelectedCouponId(null);
      if (appliedPromoCoupon) setAppliedPromoCoupon(null);
    }
  }, [candidateCoupon, couponEligibility.eligible, selectedMemberCoupon, appliedPromoCoupon]);

  const couponDiscount = calculateCouponDiscount(activeCoupon, subtotal);
  const maxUsablePoints = currentUser
    ? Math.min(currentUser.points, Math.max(0, preDiscountTotal - couponDiscount))
    : 0;
  const effectivePointsUsed = Math.min(Math.max(0, pointsToUse), maxUsablePoints);

  useEffect(() => {
    if (pointsToUse > maxUsablePoints) {
      setPointsToUse(maxUsablePoints);
    }
  }, [pointsToUse, maxUsablePoints]);

  if (!isOpen) return null;

  // 1+1 free pieces calculation for eligible items
  let freePiecesTotal = 0;
  let freeValueTotal = 0;
  if (isChickenNightActive) {
    items.forEach((cartItem) => {
      if (cartItem.item.isChickenNightEligible) {
        freePiecesTotal += cartItem.quantity;
        freeValueTotal += cartItem.item.price * cartItem.quantity;
      }
    });
  }

  const grandTotal = Math.max(0, preDiscountTotal - couponDiscount - effectivePointsUsed);
  const expectedEarnedKernels = Math.floor(grandTotal / 5000);
  const expectedEarnedPoints = Math.floor(grandTotal * 0.02);

  // Compute formatted pickup time text
  const getFormattedPickupTime = () => {
    const now = new Date();
    if (pickupPreset === 'now') {
      const readyDate = new Date(now.getTime() + 20 * 60000);
      return `즉시 조리 (약 15~20분 후 픽업, ${readyDate.getHours()}시 ${String(
        readyDate.getMinutes()
      ).padStart(2, '0')}분)`;
    }
    if (pickupPreset === '30m') {
      const readyDate = new Date(now.getTime() + 30 * 60000);
      return `30분 후 (${readyDate.getHours()}시 ${String(readyDate.getMinutes()).padStart(
        2,
        '0'
      )}분)`;
    }
    if (pickupPreset === '45m') {
      const readyDate = new Date(now.getTime() + 45 * 60000);
      return `45분 후 (${readyDate.getHours()}시 ${String(readyDate.getMinutes()).padStart(
        2,
        '0'
      )}분)`;
    }
    if (pickupPreset === '60m') {
      const readyDate = new Date(now.getTime() + 60 * 60000);
      return `60분 후 (${readyDate.getHours()}시 ${String(readyDate.getMinutes()).padStart(
        2,
        '0'
      )}분)`;
    }
    return `지정 시간 (${customPickupTime} 픽업)`;
  };

  const handleApplyAddressPreset = (type: 'home' | 'work') => {
    if (type === 'home') {
      setMainAddress('서울특별시 서초구 서초대로 397 (부띠크모나코)');
      setDetailAddress('802호');
      setAddressError('');
    } else {
      setMainAddress('서울특별시 강남구 테헤란로 152 (강남파이낸스센터)');
      setDetailAddress('18층 오피스');
      setAddressError('');
    }
  };

  const handleApplyPromoCode = (codeRaw?: string) => {
    const code = (codeRaw ?? promoCodeInput).trim().toUpperCase();
    if (!code) {
      setPromoCodeError('쿠폰 코드를 입력해 주세요.');
      return;
    }
    const found = PROMO_COUPON_CODES[code];
    if (!found) {
      setPromoCodeError('유효하지 않은 코드입니다. (예: KFC2000, ORIGINAL)');
      return;
    }
    const couponObj: UserCoupon = { ...found, isUsed: false };
    const check = isCouponEligible(couponObj, orderType, subtotal);
    if (!check.eligible) {
      setPromoCodeError(check.reason || '현재 주문 조건에서 사용할 수 없는 쿠폰입니다.');
      return;
    }
    setPromoCodeError('');
    setSelectedCouponId(null);
    setAppliedPromoCoupon(couponObj);
    setPromoCodeInput(code);
  };

  const handleProceedCheckout = () => {
    if (items.length === 0) return;

    if (orderType === 'delivery') {
      if (!mainAddress.trim()) {
        setAddressError('배송받을 기본 주소를 입력해 주세요.');
        return;
      }
      setAddressError('');
    }

    const orderDetails: OrderDetails = {
      orderType,
      pickupTime: orderType === 'pickup' ? getFormattedPickupTime() : undefined,
      deliveryAddress:
        orderType === 'delivery'
          ? {
              mainAddress: mainAddress.trim(),
              detailAddress: detailAddress.trim(),
              phone: recipientPhone.trim(),
              riderNote: riderNote.trim(),
            }
          : undefined,
      orderNote: orderNote.trim(),
      appliedCouponId: activeCoupon?.id,
      appliedCouponTitle: activeCoupon?.title,
      couponDiscount: couponDiscount > 0 ? couponDiscount : undefined,
      pointsUsed: effectivePointsUsed > 0 ? effectivePointsUsed : undefined,
    };

    onCheckout(orderDetails);

    // Reset applied discounts for next order
    setSelectedCouponId(null);
    setAppliedPromoCoupon(null);
    setPointsToUse(0);
    setPromoCodeInput('');
    setPromoCodeError('');
    setIsCouponListOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/60">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E4002B]" />
            <h3 className="font-extrabold text-lg text-neutral-900">장바구니</h3>
            <span className="text-xs bg-red-100 text-[#E4002B] font-bold px-2 py-0.5 rounded-full">
              {items.reduce((acc, curr) => acc + curr.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Container */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
          {/* Store & Order Type Switcher */}
          <div className="p-4 bg-white space-y-3">
            {/* Pickup vs Delivery Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 rounded-xl">
              <button
                onClick={() => {
                  setOrderType('pickup');
                  setAddressError('');
                }}
                className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  orderType === 'pickup'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <StoreIcon className="w-3.5 h-3.5 text-[#E4002B]" />
                <span>포장/매장 픽업</span>
              </button>
              <button
                onClick={() => setOrderType('delivery')}
                className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  orderType === 'delivery'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <Bike className="w-3.5 h-3.5 text-[#E4002B]" />
                <span>딜리버리 배달</span>
              </button>
            </div>

            {/* Selected Store Banner */}
            <div className="flex items-center justify-between text-xs bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
              <div className="truncate">
                <span className="text-neutral-500">주문 매장: </span>
                <span className="font-bold text-neutral-900">
                  {selectedStore ? selectedStore.name : '매장 선택 필요'}
                </span>
              </div>
              <button
                onClick={onOpenStoreModal}
                className="text-[#E4002B] font-bold text-xs shrink-0 hover:underline cursor-pointer ml-2"
              >
                변경
              </button>
            </div>

            {/* 1+1 Chicken Night Banner */}
            {isChickenNightActive && (
              <div className="bg-red-50 border border-red-200 p-2.5 rounded-xl flex items-center gap-2 text-xs text-[#E4002B] font-semibold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>치킨나이트 1+1 진행 중! 1조각 메뉴 주문 시 1조각 무료 증정</span>
              </div>
            )}
          </div>

          {/* Conditional Input Section: 1. Pickup Time OR 2. Delivery Address */}
          {orderType === 'pickup' ? (
            /* === 포장/매장 픽업 시간 입력 섹션 === */
            <div className="p-4 bg-amber-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                  <Clock className="w-3.5 h-3.5 text-[#E4002B]" />
                  <span>픽업 희망 시간 설정</span>
                </span>
                <span className="text-[11px] text-neutral-500 font-medium">당일 주문 전용</span>
              </div>

              {/* Quick Presets */}
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPickupPreset('now')}
                  className={`py-1.5 px-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                    pickupPreset === 'now'
                      ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  ⚡ 바로 픽업
                </button>
                <button
                  type="button"
                  onClick={() => setPickupPreset('30m')}
                  className={`py-1.5 px-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                    pickupPreset === '30m'
                      ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  +30분 후
                </button>
                <button
                  type="button"
                  onClick={() => setPickupPreset('45m')}
                  className={`py-1.5 px-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                    pickupPreset === '45m'
                      ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  +45분 후
                </button>
                <button
                  type="button"
                  onClick={() => setPickupPreset('60m')}
                  className={`py-1.5 px-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                    pickupPreset === '60m'
                      ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  +60분 후
                </button>
                <button
                  type="button"
                  onClick={() => setPickupPreset('custom')}
                  className={`col-span-2 py-1.5 px-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                    pickupPreset === 'custom'
                      ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  🕒 직접 시간 지정
                </button>
              </div>

              {/* Custom Time Picker */}
              {pickupPreset === 'custom' && (
                <div className="pt-1 flex items-center gap-2">
                  <span className="text-xs text-neutral-600 font-medium">희망 시간:</span>
                  <input
                    type="time"
                    value={customPickupTime}
                    onChange={(e) => setCustomPickupTime(e.target.value)}
                    className="px-3 py-1.5 text-xs font-mono font-bold bg-white border border-neutral-200 rounded-lg focus:outline-hidden focus:border-[#E4002B]"
                  />
                  <span className="text-[11px] text-neutral-500">매장 영업시간 내 선택</span>
                </div>
              )}

              {/* Real-time Pickup Time Confirmation Badge */}
              <div className="bg-white p-2.5 rounded-xl border border-amber-200/80 text-xs text-neutral-700 flex items-center justify-between">
                <span className="text-neutral-500">예상 조리 및 픽업:</span>
                <span className="font-bold text-[#E4002B]">{getFormattedPickupTime()}</span>
              </div>
            </div>
          ) : (
            /* === 딜리버리 배달 주소 작성 섹션 === */
            <div className="p-4 bg-red-50/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                  <MapPin className="w-3.5 h-3.5 text-[#E4002B]" />
                  <span>배송받을 주소 작성</span>
                </span>
                {/* Preset Address Quick Chips */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleApplyAddressPreset('home')}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-neutral-200 hover:border-[#E4002B] text-neutral-600 hover:text-[#E4002B] transition-colors cursor-pointer"
                  >
                    우리집
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyAddressPreset('work')}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-neutral-200 hover:border-[#E4002B] text-neutral-600 hover:text-[#E4002B] transition-colors cursor-pointer"
                  >
                    회사
                  </button>
                </div>
              </div>

              {/* Main Address */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-neutral-600">기본 주소</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="도로명 또는 지번 주소 입력"
                    value={mainAddress}
                    onChange={(e) => {
                      setMainAddress(e.target.value);
                      if (e.target.value) setAddressError('');
                    }}
                    className={`w-full px-3 py-2 text-xs bg-white border rounded-xl focus:outline-hidden focus:border-[#E4002B] ${
                      addressError ? 'border-red-500 bg-red-50/50' : 'border-neutral-200'
                    }`}
                  />
                </div>
                {addressError && (
                  <p className="text-[11px] text-red-600 flex items-center gap-1 mt-0.5">
                    <AlertCircle className="w-3 h-3" />
                    <span>{addressError}</span>
                  </p>
                )}
              </div>

              {/* Detail Address & Phone Row */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-600">상세 주소 (동/호수)</label>
                  <input
                    type="text"
                    placeholder="예: 101동 1204호"
                    value={detailAddress}
                    onChange={(e) => setDetailAddress(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-600">수령자 연락처</label>
                  <input
                    type="tel"
                    placeholder="010-0000-0000"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] font-mono"
                  />
                </div>
              </div>

              {/* Rider Delivery Note */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-neutral-600">라이더 요청사항</label>
                <select
                  value={riderNote}
                  onChange={(e) => setRiderNote(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                >
                  <option value="문 앞에 두고 벨 눌러주세요">문 앞에 두고 벨 눌러주세요</option>
                  <option value="문 앞에 두고 노크해주세요">문 앞에 두고 노크해주세요</option>
                  <option value="직접 수령하겠습니다">직접 수령하겠습니다</option>
                  <option value="경비실에 맡겨주세요">경비실에 맡겨주세요</option>
                  <option value="도착 시 전화 부탁드립니다">도착 시 전화 부탁드립니다</option>
                </select>
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="p-4 space-y-3">
            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">담은 메뉴</h4>

            {items.map((cartItem) => {
              const isEligible = isChickenNightActive && cartItem.item.isChickenNightEligible;
              const rowKey = cartItem.cartKey || cartItem.item.id;
              const hasDrink = Boolean(cartItem.item.hasDrinkOptions || cartItem.selectedDrink);
              const currentDrink = cartItem.selectedDrink || '코카콜라제로';
              const currentSize: DrinkSizeId = cartItem.selectedDrinkSize || 'M';

              return (
                <div
                  key={rowKey}
                  className="bg-neutral-50/70 border border-neutral-200 rounded-2xl p-3.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {cartItem.item.imageUrl ? (
                        <div className="w-12 h-12 rounded-xl bg-amber-50 p-1 flex items-center justify-center shrink-0 border border-amber-100">
                          <img
                            src={cartItem.item.imageUrl}
                            alt={cartItem.item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0 text-xl">
                          {hasDrink ? '🥤' : '🍗'}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-neutral-900 text-sm leading-tight">{cartItem.item.name}</h4>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {cartItem.selectedOption || cartItem.item.pieces || '기본'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(rowKey)}
                      className="text-neutral-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Inline Drink Flavor & M/L Size Picker */}
                  {hasDrink && onUpdateDrinkOption && (
                    <div className="bg-white border border-neutral-200 rounded-xl p-2 flex flex-wrap items-center justify-between gap-1.5">
                      <select
                        value={currentDrink}
                        onChange={(e) => onUpdateDrinkOption(rowKey, e.target.value, currentSize)}
                        aria-label="음료 선택"
                        className="text-[11px] font-bold text-neutral-800 bg-neutral-50 border border-neutral-200 rounded-lg px-2 py-1 focus:outline-hidden focus:border-[#E4002B] cursor-pointer"
                      >
                        {DRINK_FLAVORS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1">
                        {DRINK_SIZES.map((sz) => (
                          <button
                            key={sz.id}
                            type="button"
                            onClick={() => onUpdateDrinkOption(rowKey, currentDrink, sz.id)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                              currentSize === sz.id
                                ? 'bg-[#E4002B] text-white border-[#E4002B]'
                                : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                            }`}
                          >
                            {sz.id}
                            {sz.extraPrice > 0 ? ` (+${sz.extraPrice})` : ''}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 1+1 Bonus Notice */}
                  {isEligible && (
                    <div className="bg-red-100/70 text-[#E4002B] text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>1+1 혜택으로 +{cartItem.quantity}조각 추가 무료 증정!</span>
                    </div>
                  )}

                  {/* Quantity Control & Line Total */}
                  <div className="flex items-center justify-between pt-1 border-t border-neutral-200/60 mt-1">
                    <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(rowKey, cartItem.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold font-mono">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(rowKey, cartItem.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-bold text-sm text-neutral-900 font-mono tabular-nums">
                      {(cartItem.item.price * cartItem.quantity).toLocaleString()}원
                    </span>
                  </div>
                </div>
              );
            })}

            {items.length === 0 && (
              <div className="py-12 flex flex-col items-center justify-center text-center text-neutral-400">
                <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-3 text-3xl">
                  🍗
                </div>
                <p className="font-bold text-neutral-700 text-sm">장바구니가 비어 있습니다.</p>
                <p className="text-xs text-neutral-500 mt-1 max-w-xs">
                  겉바속촉 11가지 비밀 조미료의 오리지널 치킨을 지금 담아보세요!
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-4 py-2 bg-neutral-900 text-white rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors"
                >
                  메뉴 둘러보기
                </button>
              </div>
            )}
          </div>

          {/* === 쿠폰 & 포인트 할인 적용 섹션 === */}
          {items.length > 0 && (
            <div className="p-4 bg-white space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 text-[#E4002B]" />
                  <span>쿠폰 &amp; 포인트 할인 적용</span>
                </h4>
                {(couponDiscount > 0 || effectivePointsUsed > 0) && (
                  <span className="text-[11px] font-black text-[#E4002B] bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                    총 -{(couponDiscount + effectivePointsUsed).toLocaleString()}원 할인 중
                  </span>
                )}
              </div>

              {/* 1. 쿠폰 선택 & 프로모션 코드 박스 */}
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsCouponListOpen(!isCouponListOpen)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs hover:bg-neutral-100/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Tag className="w-3.5 h-3.5 text-[#E4002B] shrink-0" />
                    {activeCoupon ? (
                      <div className="truncate text-left">
                        <span className="font-bold text-neutral-900 truncate">{activeCoupon.title}</span>
                        <span className="ml-1.5 text-[#E4002B] font-black">
                          (-{couponDiscount.toLocaleString()}원)
                        </span>
                      </div>
                    ) : (
                      <span className="font-semibold text-neutral-700">
                        {currentUser
                          ? `보유 쿠폰 선택 (사용 가능 ${
                              memberCoupons.filter((c) => isCouponEligible(c, orderType, subtotal).eligible)
                                .length
                            } / ${memberCoupons.filter((c) => !c.isUsed).length}장)`
                          : '할인 쿠폰 / 프로모션 코드 입력'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-neutral-500 shrink-0 ml-2">
                    <span>{isCouponListOpen ? '접기' : '선택'}</span>
                    {isCouponListOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isCouponListOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-neutral-200/70 bg-white space-y-2.5">
                    {currentUser ? (
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-0.5">
                        {memberCoupons.map((coupon) => {
                          const status = isCouponEligible(coupon, orderType, subtotal);
                          const isSelected = activeCoupon?.id === coupon.id;
                          const previewDiscount = calculateCouponDiscount(coupon, subtotal);

                          return (
                            <div
                              key={coupon.id}
                              onClick={() => {
                                if (!status.eligible) return;
                                setAppliedPromoCoupon(null);
                                setPromoCodeError('');
                                setSelectedCouponId(isSelected ? null : coupon.id);
                              }}
                              className={`p-2.5 rounded-xl border text-xs transition-all flex items-start justify-between gap-2 ${
                                isSelected
                                  ? 'border-[#E4002B] bg-red-50/70 ring-1 ring-[#E4002B]/30 cursor-pointer'
                                  : status.eligible
                                    ? 'border-neutral-200 bg-white hover:border-red-300 cursor-pointer'
                                    : 'border-neutral-200/70 bg-neutral-50 opacity-60 cursor-not-allowed'
                              }`}
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-neutral-900 text-white">
                                    {coupon.badge}
                                  </span>
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">
                                    {coupon.applicableOrderType === 'delivery'
                                      ? '딜리버리'
                                      : coupon.applicableOrderType === 'pickup'
                                        ? '포장/픽업'
                                        : '전채널'}
                                  </span>
                                  {coupon.isUsed && (
                                    <span className="text-[10px] font-bold text-neutral-500">
                                      (사용완료)
                                    </span>
                                  )}
                                </div>
                                <div className="font-bold text-neutral-900 leading-snug">
                                  {coupon.title}
                                </div>
                                <div className="text-[11px] text-neutral-500">
                                  {status.eligible ? coupon.description : status.reason}
                                </div>
                              </div>

                              <div className="shrink-0 text-right">
                                {status.eligible ? (
                                  <span
                                    className={`inline-flex items-center gap-1 text-[11px] font-black px-2 py-1 rounded-lg ${
                                      isSelected
                                        ? 'bg-[#E4002B] text-white'
                                        : 'bg-red-50 text-[#E4002B] border border-red-200'
                                    }`}
                                  >
                                    {isSelected && <Check className="w-3 h-3" />}
                                    {isSelected ? '적용중' : `-${previewDiscount.toLocaleString()}원`}
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-bold text-neutral-400">
                                    불가
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-2.5 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-amber-950 font-medium">
                          로그인 시 등급별 웰컴/할인 쿠폰을 바로 쓰실 수 있어요!
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenAuthModal('login');
                          }}
                          className="px-2.5 py-1 bg-[#E4002B] text-white font-bold rounded-lg shrink-0 cursor-pointer"
                        >
                          로그인
                        </button>
                      </div>
                    )}

                    {/* Promo Code Input */}
                    <div className="pt-2 border-t border-neutral-100 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-neutral-600">프로모션 코드 입력</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleApplyPromoCode('KFC2000')}
                            className="px-1.5 py-0.5 rounded bg-neutral-100 hover:bg-red-50 text-neutral-600 hover:text-[#E4002B] font-mono text-[10px] font-bold cursor-pointer"
                          >
                            KFC2000
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApplyPromoCode('ORIGINAL')}
                            className="px-1.5 py-0.5 rounded bg-neutral-100 hover:bg-red-50 text-neutral-600 hover:text-[#E4002B] font-mono text-[10px] font-bold cursor-pointer"
                          >
                            ORIGINAL
                          </button>
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          placeholder="코드 입력 (예: KFC2000)"
                          value={promoCodeInput}
                          onChange={(e) => {
                            setPromoCodeInput(e.target.value);
                            setPromoCodeError('');
                          }}
                          className="flex-1 px-2.5 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-hidden focus:border-[#E4002B] font-mono uppercase"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyPromoCode()}
                          className="px-3 py-1.5 bg-neutral-900 hover:bg-[#E4002B] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          적용
                        </button>
                      </div>
                      {promoCodeError && (
                        <p className="text-[11px] text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{promoCodeError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {activeCoupon && !isCouponListOpen && (
                  <div className="px-3.5 py-1.5 bg-red-50/70 border-t border-red-100 flex items-center justify-between text-[11px]">
                    <span className="text-[#E4002B] font-bold">
                      ✓ 쿠폰 할인 -{couponDiscount.toLocaleString()}원 적용
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCouponId(null);
                        setAppliedPromoCoupon(null);
                      }}
                      className="text-neutral-500 hover:text-red-600 font-bold underline cursor-pointer"
                    >
                      사용 취소
                    </button>
                  </div>
                )}
              </div>

              {/* 2. KFC 포인트 사용 박스 */}
              {currentUser ? (
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-neutral-800 flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-amber-500" />
                      <span>KFC 포인트 사용</span>
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      보유:{' '}
                      <strong className="font-mono text-neutral-900">
                        {currentUser.points.toLocaleString()} P
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="relative flex-1">
                      <input
                        type="number"
                        min={0}
                        max={maxUsablePoints}
                        step={100}
                        value={effectivePointsUsed === 0 ? '' : effectivePointsUsed}
                        placeholder="0"
                        onChange={(e) => {
                          const raw = Math.floor(Number(e.target.value) || 0);
                          setPointsToUse(Math.min(Math.max(0, raw), maxUsablePoints));
                        }}
                        className="w-full px-3 py-1.5 pr-7 text-xs font-mono font-bold bg-white border border-neutral-200 rounded-lg focus:outline-hidden focus:border-[#E4002B] text-right"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-neutral-400">
                        P
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPointsToUse(maxUsablePoints)}
                      disabled={maxUsablePoints === 0}
                      className="px-2.5 py-1.5 bg-neutral-900 hover:bg-[#E4002B] disabled:opacity-40 text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      전액 사용
                    </button>
                    {effectivePointsUsed > 0 && (
                      <button
                        type="button"
                        onClick={() => setPointsToUse(0)}
                        className="px-2 py-1.5 bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-600 text-[11px] font-bold rounded-lg cursor-pointer shrink-0"
                      >
                        취소
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1">
                      {[1000, 3000, 5000].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          disabled={maxUsablePoints === 0 || effectivePointsUsed >= maxUsablePoints}
                          onClick={() =>
                            setPointsToUse((prev) => Math.min(prev + amt, maxUsablePoints))
                          }
                          className="px-2 py-0.5 rounded bg-white border border-neutral-200 hover:border-[#E4002B] disabled:opacity-40 text-[10px] font-bold text-neutral-700 cursor-pointer"
                        >
                          +{(amt / 1000).toLocaleString()}천P
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] text-neutral-400">
                      1P = 1원 (최대 {maxUsablePoints.toLocaleString()}P)
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/70 px-3 py-2.5 flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-neutral-600">
                    <Coins className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>로그인하면 보유 포인트·멤버십 쿠폰 할인 가능</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAuthModal('login');
                    }}
                    className="font-bold text-[#E4002B] hover:underline shrink-0 cursor-pointer"
                  >
                    로그인 →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order Details & Summary Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-neutral-100 bg-neutral-50/90 space-y-3 shrink-0">
            {/* Store Order Note Input */}
            <input
              type="text"
              placeholder="매장 조리 요청사항 (예: 치킨 무 많이 주세요)"
              value={orderNote}
              onChange={(e) => setOrderNote(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
            />

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs text-neutral-600 pt-1">
              <div className="flex justify-between">
                <span>주문 메뉴 금액</span>
                <span className="font-mono tabular-nums text-neutral-900">
                  {subtotal.toLocaleString()}원
                </span>
              </div>

              {isChickenNightActive && freeValueTotal > 0 && (
                <div className="flex justify-between text-[#E4002B] font-semibold">
                  <span>1+1 이벤트 무료 증정 ({freePiecesTotal}조각)</span>
                  <span className="font-mono tabular-nums">
                    +{freeValueTotal.toLocaleString()}원 상당 무료
                  </span>
                </div>
              )}

              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>배달팁</span>
                  <span className="font-mono tabular-nums text-neutral-900">
                    {deliveryFee === 0 ? '무료 (1.5만원 이상 주문)' : `${deliveryFee.toLocaleString()}원`}
                  </span>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#E4002B] font-bold">
                  <span className="truncate pr-2">쿠폰 할인 ({activeCoupon?.badge})</span>
                  <span className="font-mono tabular-nums shrink-0">
                    -{couponDiscount.toLocaleString()}원
                  </span>
                </div>
              )}

              {effectivePointsUsed > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>KFC 포인트 사용</span>
                  <span className="font-mono tabular-nums">
                    -{effectivePointsUsed.toLocaleString()}원
                  </span>
                </div>
              )}

              <div className="flex justify-between text-base font-extrabold text-neutral-900 pt-2 border-t border-neutral-200">
                <span>총 결제 금액</span>
                <span className="text-[#E4002B] font-mono tabular-nums">
                  {grandTotal.toLocaleString()}원
                </span>
              </div>

              {/* Expected Kernels & Points Notice */}
              <div className="pt-1.5 flex items-center justify-between text-[11px] bg-amber-50/80 border border-amber-200/80 px-2.5 py-1.5 rounded-lg">
                {currentUser ? (
                  <>
                    <span className="text-amber-900 font-semibold flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5 text-amber-600" />
                      <span>{currentUser.name}님 적립 예정</span>
                    </span>
                    <span className="font-mono font-black text-[#E4002B]">
                      +{expectedEarnedKernels} 커넬 · +{expectedEarnedPoints.toLocaleString()}P
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-neutral-600">
                      로그인 주문 시 <strong className="text-[#E4002B]">+{expectedEarnedKernels} 커넬 · +{expectedEarnedPoints.toLocaleString()}P</strong> 적립!
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAuthModal('login');
                      }}
                      className="font-bold text-[#E4002B] hover:underline cursor-pointer"
                    >
                      로그인하기 →
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Checkout Action */}
            <button
              onClick={handleProceedCheckout}
              className="w-full bg-[#E4002B] hover:bg-[#B80022] text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <span>
                {grandTotal.toLocaleString()}원 결제 및 주문하기 (
                {orderType === 'pickup' ? '픽업' : '배달'})
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
