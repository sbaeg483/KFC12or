import React from 'react';
import { CheckCircle2, Clock, MapPin, Sparkles, X, Phone, Bike, Store as StoreIcon, Crown } from 'lucide-react';
import { CartItem, Store, OrderDetails } from '../types';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
  orderDetails: OrderDetails;
  items: CartItem[];
  selectedStore: Store | null;
  totalAmount: number;
  freePiecesCount: number;
  earnedKernels?: number;
  earnedPoints?: number;
  updatedUserTierName?: string;
  updatedUserKernels?: number;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  onClose,
  orderNumber,
  orderDetails,
  items,
  selectedStore,
  totalAmount,
  freePiecesCount,
  earnedKernels = 0,
  earnedPoints = 0,
  updatedUserTierName,
  updatedUserKernels,
}) => {
  if (!isOpen) return null;

  const isDelivery = orderDetails.orderType === 'delivery';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-neutral-200 relative overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-700 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon & Heading */}
        <div className="text-center pt-2 pb-4">
          <div className="w-16 h-16 bg-red-50 text-[#E4002B] rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold text-[#E4002B] bg-red-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            ORDER CONFIRMED
          </span>

          <h3 className="text-2xl font-black text-neutral-900 mt-2">주문이 완료되었습니다!</h3>
          <p className="text-xs text-neutral-500 mt-1">
            주문번호: <span className="font-mono font-bold text-neutral-800">{orderNumber}</span>
          </p>
        </div>

        {/* Pickup or Delivery Detailed Info Card */}
        <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-200/80 space-y-2.5 mb-4 text-xs text-neutral-600">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200/60">
            <span className="font-bold text-neutral-800 flex items-center gap-1.5">
              {isDelivery ? (
                <>
                  <Bike className="w-4 h-4 text-[#E4002B]" />
                  <span>딜리버리 배달 주문</span>
                </>
              ) : (
                <>
                  <StoreIcon className="w-4 h-4 text-[#E4002B]" />
                  <span>매장 포장/픽업 주문</span>
                </>
              )}
            </span>
            <span className="bg-neutral-200/80 text-neutral-800 font-bold px-2 py-0.5 rounded text-[11px]">
              조리 준비 중
            </span>
          </div>

          {/* Conditional Delivery vs Pickup Information */}
          {isDelivery ? (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E4002B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-neutral-800">
                    {orderDetails.deliveryAddress?.mainAddress}
                  </span>
                  {orderDetails.deliveryAddress?.detailAddress && (
                    <span className="text-neutral-600"> ({orderDetails.deliveryAddress.detailAddress})</span>
                  )}
                </div>
              </div>

              {orderDetails.deliveryAddress?.phone && (
                <div className="flex items-center gap-1.5 text-neutral-500">
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span>연락처: {orderDetails.deliveryAddress.phone}</span>
                </div>
              )}

              {orderDetails.deliveryAddress?.riderNote && (
                <div className="flex items-center gap-1.5 text-neutral-500">
                  <Bike className="w-3.5 h-3.5 text-neutral-400" />
                  <span>요청사항: {orderDetails.deliveryAddress.riderNote}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1 text-[#E4002B] font-bold">
                <span>예상 배달 소요시간</span>
                <span>약 35 ~ 45분</span>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-neutral-500">
                  <Clock className="w-3.5 h-3.5 text-[#E4002B]" />
                  <span>픽업 희망 시간</span>
                </span>
                <span className="font-bold text-[#E4002B]">
                  {orderDetails.pickupTime || '약 15~20분 후 (즉시 조리)'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-neutral-500">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>방문 매장</span>
                </span>
                <span className="font-bold text-neutral-900 truncate max-w-[190px]">
                  {selectedStore?.name || 'KFC 강남역점'}
                </span>
              </div>
            </div>
          )}

          {orderDetails.orderNote && (
            <div className="pt-2 border-t border-neutral-200/60 text-neutral-500 text-[11px]">
              <span className="font-medium text-neutral-700">매장 요청사항: </span>
              <span>{orderDetails.orderNote}</span>
            </div>
          )}
        </div>

        {/* 1+1 Benefit Highlight if applied */}
        {freePiecesCount > 0 && (
          <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-center gap-2 mb-3 text-xs text-[#E4002B] font-bold">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>치킨나이트 1+1 혜택으로 총 {freePiecesCount}조각이 무료로 증정됩니다!</span>
          </div>
        )}

        {/* 5,000 won QR Survey Egg Tart Benefit */}
        {totalAmount >= 5000 && (
          <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl flex items-center gap-2 mb-3 text-[11px] text-amber-950">
            <span className="text-base shrink-0">🥧</span>
            <div>
              <span className="font-bold text-[#E4002B]">영수증 혜택: </span>
              <span>5,000원 이상 구매 영수증 하단 QR 설문조사 시 <strong>에그타르트 1개 무료 제공!</strong></span>
            </div>
          </div>
        )}

        {/* Earned Membership Kernels & Points */}
        {updatedUserTierName !== undefined && updatedUserKernels !== undefined && (
          <div className="bg-neutral-900 text-white p-3 rounded-xl flex items-center justify-between gap-2 mb-3 text-xs border border-neutral-800">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-300 shrink-0" />
              <div>
                <span className="font-bold text-amber-300">
                  +{earnedKernels} 커넬 · +{earnedPoints.toLocaleString()}P 적립 완료!
                </span>
                <span className="block text-[10px] text-neutral-300">
                  현재 등급: {updatedUserTierName} (총 {updatedUserKernels} 커넬 보유)
                </span>
              </div>
            </div>
            <span className="text-[11px] font-mono font-black bg-white/10 px-2 py-0.5 rounded text-amber-300">
              {updatedUserTierName}
            </span>
          </div>
        )}

        {/* Ordered Item Preview */}
        <div className="space-y-1.5 max-h-32 overflow-y-auto mb-4 text-xs text-neutral-600 divide-y divide-neutral-100">
          {items.map((cartItem) => (
            <div
              key={cartItem.cartKey || cartItem.item.id}
              className="pt-1.5 first:pt-0 flex justify-between items-center"
            >
              <span className="truncate pr-2">
                {cartItem.item.name}
                {cartItem.selectedOption ? ` (${cartItem.selectedOption})` : ''} × {cartItem.quantity}
              </span>
              <span className="font-mono font-semibold text-neutral-900 shrink-0">
                {(cartItem.item.price * cartItem.quantity).toLocaleString()}원
              </span>
            </div>
          ))}
        </div>

        {/* Coupon / Points Discounts Applied */}
        {((orderDetails.couponDiscount && orderDetails.couponDiscount > 0) ||
          (orderDetails.pointsUsed && orderDetails.pointsUsed > 0)) && (
          <div className="space-y-1 mb-3 text-xs bg-red-50/70 border border-red-100 rounded-xl p-2.5">
            {orderDetails.couponDiscount && orderDetails.couponDiscount > 0 && (
              <div className="flex justify-between text-[#E4002B] font-bold">
                <span className="truncate pr-2">
                  쿠폰 할인 ({orderDetails.appliedCouponTitle || '적용'})
                </span>
                <span className="font-mono shrink-0">
                  -{orderDetails.couponDiscount.toLocaleString()}원
                </span>
              </div>
            )}
            {orderDetails.pointsUsed && orderDetails.pointsUsed > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>KFC 포인트 사용</span>
                <span className="font-mono">
                  -{orderDetails.pointsUsed.toLocaleString()}원
                </span>
              </div>
            )}
          </div>
        )}

        {/* Grand Total */}
        <div className="flex justify-between items-center pt-3 border-t border-neutral-200 mb-5">
          <span className="text-sm font-bold text-neutral-700">총 결제 금액</span>
          <span className="text-xl font-black text-[#E4002B] font-mono tabular-nums">
            {totalAmount.toLocaleString()}원
          </span>
        </div>

        {/* Done Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white font-bold rounded-xl transition-colors text-sm cursor-pointer"
        >
          확인
        </button>
      </div>
    </div>
  );
};
