import React, { useState } from 'react';
import {
  X,
  Receipt,
  Store as StoreIcon,
  Bike,
  Clock,
  MapPin,
  Crown,
  RotateCcw,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { MemberUser, OrderHistoryItem } from '../types';
import { getTierByKernels } from '../data/membershipData';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: MemberUser | null;
  onReorder: (order: OrderHistoryItem) => void;
  onOpenAuthModal: (tab: 'login' | 'signup') => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onReorder,
  onOpenAuthModal,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'pickup' | 'delivery'>('all');

  if (!isOpen) return null;

  const orders = currentUser?.orderHistory || [];
  const filteredOrders = orders.filter((order) =>
    filterType === 'all' ? true : order.orderType === filterType
  );
  const userTier = currentUser ? getTierByKernels(currentUser.kernels) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#E4002B] text-white rounded-2xl flex items-center justify-center font-bold shadow-sm">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white">나의 주문내역</h3>
                {currentUser && userTier && (
                  <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-amber-400 text-neutral-950">
                    {userTier.name} · {currentUser.kernels}커넬
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-300 mt-0.5">
                {currentUser
                  ? `${currentUser.name}님의 픽업·딜리버리 주문 및 커넬 적립 내역입니다.`
                  : '로그인하시면 주문내역을 확인하실 수 있습니다.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {!currentUser ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 bg-red-50 text-[#E4002B] rounded-full flex items-center justify-center mx-auto">
              <Receipt className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base font-black text-neutral-900">로그인이 필요한 서비스입니다</h4>
              <p className="text-xs text-neutral-500 mt-1">
                KFC 멤버십 로그인 후 주문내역 조회 및 간편 재주문 기능을 이용해 보세요.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenAuthModal('login');
                }}
                className="px-5 py-2.5 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                로그인하기
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuthModal('signup');
                }}
                className="px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs rounded-xl cursor-pointer"
              >
                회원가입
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Filter Tabs & Quick Summary */}
            <div className="px-5 py-3.5 bg-neutral-50 border-b border-neutral-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'all', label: `전체 (${orders.length})` },
                  {
                    id: 'pickup',
                    label: `매장 픽업 (${orders.filter((o) => o.orderType === 'pickup').length})`,
                  },
                  {
                    id: 'delivery',
                    label: `딜리버리 (${orders.filter((o) => o.orderType === 'delivery').length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilterType(tab.id as 'all' | 'pickup' | 'delivery')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      filterType === tab.id
                        ? 'bg-neutral-900 text-white shadow-2xs'
                        : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-neutral-500 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  누적 주문 <strong className="text-neutral-900">{orders.length}건</strong>
                </span>
              </div>
            </div>

            {/* Order List */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-4 flex-1 bg-neutral-50/50">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const isDelivery = order.orderType === 'delivery';
                  return (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5 shadow-2xs space-y-3.5"
                    >
                      {/* Top Row: Order Meta & Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md ${
                              isDelivery
                                ? 'bg-red-50 text-[#E4002B] border border-red-200'
                                : 'bg-amber-50 text-amber-900 border border-amber-200'
                            }`}
                          >
                            {isDelivery ? (
                              <Bike className="w-3 h-3" />
                            ) : (
                              <StoreIcon className="w-3 h-3" />
                            )}
                            <span>{isDelivery ? '딜리버리 배달' : '포장/픽업'}</span>
                          </span>
                          <span className="font-mono text-xs font-bold text-neutral-800">
                            {order.orderNumber}
                          </span>
                          <span className="text-[11px] text-neutral-400">{order.orderedAt}</span>
                        </div>

                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                            order.status === '조리 준비 중'
                              ? 'bg-red-100 text-[#E4002B] animate-pulse'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      {/* Store & Pickup/Delivery Detail */}
                      <div className="text-xs text-neutral-600 space-y-1 bg-neutral-50/80 p-3 rounded-xl border border-neutral-100">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{order.storeName}</span>
                          {order.pickupTime && (
                            <span className="flex items-center gap-1 text-[11px] text-neutral-500">
                              <Clock className="w-3 h-3 text-[#E4002B]" />
                              {order.pickupTime}
                            </span>
                          )}
                        </div>
                        {order.deliveryAddress && (
                          <div className="flex items-start gap-1 text-[11px] text-neutral-500">
                            <MapPin className="w-3 h-3 text-[#E4002B] shrink-0 mt-0.5" />
                            <span>{order.deliveryAddress}</span>
                          </div>
                        )}
                      </div>

                      {/* Ordered Items List */}
                      <div className="space-y-1.5 text-xs">
                        {order.items.map((item, idx) => (
                          <div
                            key={`${order.id}-${idx}`}
                            className="flex items-center justify-between text-neutral-700"
                          >
                            <span>
                              {item.name} <strong className="text-neutral-900">× {item.quantity}</strong>
                            </span>
                            <span className="font-mono text-neutral-600">
                              {(item.price * item.quantity).toLocaleString()}원
                            </span>
                          </div>
                        ))}
                      </div>

                      {order.freePiecesCount && order.freePiecesCount > 0 ? (
                        <div className="bg-red-50 text-[#E4002B] text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>치킨나이트 1+1 무료 {order.freePiecesCount}조각 증정 적용</span>
                        </div>
                      ) : null}

                      {/* Coupon & Point Discount Details */}
                      {((order.couponDiscount && order.couponDiscount > 0) ||
                        (order.pointsUsed && order.pointsUsed > 0)) && (
                        <div className="bg-red-50/60 border border-red-100 rounded-xl px-3 py-2 space-y-1 text-[11px]">
                          {order.couponDiscount && order.couponDiscount > 0 ? (
                            <div className="flex items-center justify-between text-[#E4002B] font-bold">
                              <span className="truncate pr-2">
                                쿠폰 할인 ({order.couponTitle || '할인 쿠폰'})
                              </span>
                              <span className="font-mono shrink-0">
                                -{order.couponDiscount.toLocaleString()}원
                              </span>
                            </div>
                          ) : null}
                          {order.pointsUsed && order.pointsUsed > 0 ? (
                            <div className="flex items-center justify-between text-emerald-700 font-bold">
                              <span>KFC 포인트 사용</span>
                              <span className="font-mono">-{order.pointsUsed.toLocaleString()}P</span>
                            </div>
                          ) : null}
                        </div>
                      )}

                      {/* Bottom Row: Total, Earned Kernels/Points, Reorder Action */}
                      <div className="pt-3 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="text-[11px] text-neutral-400 block">총 결제 금액</span>
                            <span className="text-base font-black text-neutral-900 font-mono">
                              {order.totalAmount.toLocaleString()}원
                            </span>
                          </div>
                          <div className="h-6 w-px bg-neutral-200" />
                          <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                            <span className="text-[11px] font-black text-amber-900 font-mono">
                              +{order.earnedKernels} 커넬
                              {order.earnedPoints ? ` · +${order.earnedPoints.toLocaleString()}P` : ''}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onReorder(order)}
                          className="px-4 py-2 bg-neutral-900 hover:bg-[#E4002B] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>같은 메뉴 다시 담기</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center space-y-3 bg-white rounded-2xl border border-neutral-200">
                  <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-neutral-800">아직 주문내역이 없습니다.</p>
                    <p className="text-xs text-neutral-500 mt-1">
                      겉바속촉 오리지널 치킨을 주문하고 커넬 적립 혜택을 받아보세요!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      const menuEl = document.getElementById('menu');
                      if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 bg-[#E4002B] text-white text-xs font-bold rounded-xl hover:bg-[#B80022] transition-colors cursor-pointer"
                  >
                    메뉴 보러가기
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* Footer */}
        <div className="p-4 border-t border-neutral-100 bg-white flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
