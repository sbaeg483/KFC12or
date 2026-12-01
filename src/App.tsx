import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PromotionSection } from './components/PromotionSection';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { ComboSection } from './components/ComboSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { StoreFinderModal } from './components/StoreFinderModal';
import { NutritionModal } from './components/NutritionModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { QnaSection } from './components/QnaSection';
import { NewsNoticeModal } from './components/NewsNoticeModal';
import { MembershipModal } from './components/MembershipModal';
import { AuthModal } from './components/AuthModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { DrinkOptionModal } from './components/DrinkOptionModal';
import { Toast } from './components/Toast';

import { MenuItem, CartItem, Store, OrderDetails, MemberUser, OrderHistoryItem } from './types';
import { MENU_ITEMS, DRINK_SIZES, DrinkSizeId } from './data/menuData';
import { STORES } from './data/storeData';
import {
  DEMO_MEMBERS,
  getTierByKernels,
  getStarterCouponsForTier,
  getDefaultPointsForTier,
} from './data/membershipData';

export default function App() {
  // State
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Initial friendly sample cart item for immediate interactivity
    const defaultItem = MENU_ITEMS.find((i) => i.id === 'original-3pc') || MENU_ITEMS[0];
    return [{ item: defaultItem, quantity: 1 }];
  });

  const [selectedStore, setSelectedStore] = useState<Store>(STORES[0]); // KFC 강남역점
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [isNutritionModalOpen, setIsNutritionModalOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOrderHistoryModalOpen, setIsOrderHistoryModalOpen] = useState(false);
  const [drinkModalItem, setDrinkModalItem] = useState<MenuItem | null>(null);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');
  const [newsModalTab, setNewsModalTab] = useState<'promotions' | 'notices'>('promotions');

  // Membership Users & Current Logged-in User (persisted in localStorage)
  const [members, setMembers] = useState<MemberUser[]>(() => {
    try {
      const saved = localStorage.getItem('kfc_members_db');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((m: MemberUser) => {
            const demoMatch = DEMO_MEMBERS.find((d) => d.id === m.id);
            const tierId = getTierByKernels(m.kernels || 0).id;
            return {
              ...m,
              points:
                typeof m.points === 'number'
                  ? m.points
                  : demoMatch?.points ?? getDefaultPointsForTier(tierId),
              coupons:
                Array.isArray(m.coupons) && m.coupons.length > 0
                  ? m.coupons
                  : demoMatch?.coupons || getStarterCouponsForTier(tierId),
              orderHistory:
                Array.isArray(m.orderHistory) && m.orderHistory.length > 0
                  ? m.orderHistory
                  : demoMatch?.orderHistory || [],
            };
          });
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEMO_MEMBERS;
  });

  const [currentMemberId, setCurrentMemberId] = useState<string | null>(() => {
    try {
      return localStorage.getItem('kfc_current_member_id');
    } catch {
      return null;
    }
  });

  const currentUser = members.find((m) => m.id === currentMemberId) || null;

  useEffect(() => {
    try {
      localStorage.setItem('kfc_members_db', JSON.stringify(members));
    } catch {
      // ignore storage errors
    }
  }, [members]);

  useEffect(() => {
    try {
      if (currentMemberId) {
        localStorage.setItem('kfc_current_member_id', currentMemberId);
      } else {
        localStorage.removeItem('kfc_current_member_id');
      }
    } catch {
      // ignore storage errors
    }
  }, [currentMemberId]);

  // 1+1 Chicken Night mode state (can be auto-detected or manually toggled for demo)
  const [isSimulatedChickenNight, setIsSimulatedChickenNight] = useState(false);
  const [isTimeBasedChickenNight, setIsTimeBasedChickenNight] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{ message: string; subMessage?: string } | null>(null);

  // Completed order state
  const [lastOrder, setLastOrder] = useState<{
    orderNumber: string;
    orderDetails: OrderDetails;
    items: CartItem[];
    store: Store | null;
    totalAmount: number;
    freePiecesCount: number;
    earnedKernels?: number;
    earnedPoints?: number;
    updatedUserTierName?: string;
    updatedUserKernels?: number;
  } | null>(null);

  // Check actual time for Chicken Night (21:00 - 22:00)
  useEffect(() => {
    const checkHour = () => {
      const now = new Date();
      setIsTimeBasedChickenNight(now.getHours() === 21);
    };
    checkHour();
    const interval = setInterval(checkHour, 60000);
    return () => clearInterval(interval);
  }, []);

  const isChickenNightActive = isTimeBasedChickenNight || isSimulatedChickenNight;

  const showToast = (message: string, subMessage?: string) => {
    setToast({ message, subMessage });
    setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  // Cart operations
  const handleAddToCart = (
    item: MenuItem,
    option?: string,
    selectedDrink?: string,
    selectedDrinkSize?: DrinkSizeId
  ) => {
    const cartKey = `${item.id}::${option || ''}`;
    setCart((prev) => {
      const existing = prev.find((i) => (i.cartKey || i.item.id) === cartKey);
      if (existing) {
        return prev.map((i) =>
          (i.cartKey || i.item.id) === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          item,
          quantity: 1,
          selectedOption: option,
          cartKey,
          selectedDrink,
          selectedDrinkSize,
        },
      ];
    });

    const is1plus1 = isChickenNightActive && item.isChickenNightEligible;
    showToast(
      `'${item.name}${option ? ` (${option})` : ''}'이(가) 장바구니에 담겼습니다!`,
      is1plus1 ? '🔥 치킨나이트 1+1 혜택으로 1조각 더 증정!' : undefined
    );
  };

  const handleRequestAddToCart = (item: MenuItem) => {
    if (item.hasDrinkOptions) {
      setDrinkModalItem(item);
      return;
    }
    handleAddToCart(item);
  };

  const handleConfirmDrinkOption = (
    item: MenuItem,
    drinkName: string,
    size: DrinkSizeId
  ) => {
    const sizeInfo = DRINK_SIZES.find((s) => s.id === size) || DRINK_SIZES[0];
    const adjustedItem: MenuItem = {
      ...item,
      price: item.price + sizeInfo.extraPrice,
    };
    const optionStr = `${drinkName} · ${sizeInfo.label} (${sizeInfo.volume})`;
    handleAddToCart(adjustedItem, optionStr, drinkName, size);
    setDrinkModalItem(null);
  };

  const handleUpdateQuantity = (cartKey: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(cartKey);
      return;
    }
    setCart((prev) =>
      prev.map((i) => ((i.cartKey || i.item.id) === cartKey ? { ...i, quantity: newQuantity } : i))
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((i) => (i.cartKey || i.item.id) !== cartKey));
    showToast('메뉴가 장바구니에서 삭제되었습니다.');
  };

  const handleUpdateDrinkOption = (
    oldCartKey: string,
    newDrink: string,
    newSize: DrinkSizeId
  ) => {
    const sizeInfo = DRINK_SIZES.find((s) => s.id === newSize) || DRINK_SIZES[0];
    const newOptionStr = `${newDrink} · ${sizeInfo.label} (${sizeInfo.volume})`;

    setCart((prev) => {
      const target = prev.find((i) => (i.cartKey || i.item.id) === oldCartKey);
      if (!target) return prev;

      const baseMenu = MENU_ITEMS.find((m) => m.id === target.item.id) || target.item;
      const newUnitPrice = baseMenu.price + sizeInfo.extraPrice;
      const newCartKey = `${target.item.id}::${newOptionStr}`;

      if (newCartKey === oldCartKey) return prev;

      const duplicate = prev.find((i) => (i.cartKey || i.item.id) === newCartKey);
      if (duplicate) {
        return prev
          .filter((i) => (i.cartKey || i.item.id) !== oldCartKey)
          .map((i) =>
            (i.cartKey || i.item.id) === newCartKey
              ? { ...i, quantity: i.quantity + target.quantity }
              : i
          );
      }

      return prev.map((i) =>
        (i.cartKey || i.item.id) === oldCartKey
          ? {
              ...i,
              item: { ...i.item, price: newUnitPrice },
              selectedOption: newOptionStr,
              cartKey: newCartKey,
              selectedDrink: newDrink,
              selectedDrinkSize: newSize,
            }
          : i
      );
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCheckout = (details: OrderDetails) => {
    const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
    const deliveryFee = details.orderType === 'delivery' ? (subtotal >= 15000 ? 0 : 3000) : 0;
    const preDiscountTotal = subtotal + deliveryFee;
    const couponDiscount = Math.min(preDiscountTotal, details.couponDiscount || 0);
    const pointsUsed = currentUser
      ? Math.min(
          currentUser.points || 0,
          Math.max(0, preDiscountTotal - couponDiscount),
          details.pointsUsed || 0
        )
      : 0;
    const grandTotal = Math.max(0, preDiscountTotal - couponDiscount - pointsUsed);

    let freePieces = 0;
    if (isChickenNightActive) {
      cart.forEach((i) => {
        if (i.item.isChickenNightEligible) freePieces += i.quantity;
      });
    }

    const orderNumber = `#KFC-${Math.floor(100000 + Math.random() * 900000)}`;

    // Calculate & credit kernels (5,000 KRW = 1 kernel) + 2% KFC points
    const earnedKernels = Math.floor(grandTotal / 5000);
    const earnedPoints = Math.floor(grandTotal * 0.02);
    let updatedUserTierName: string | undefined;
    let updatedUserKernels: number | undefined;

    if (currentUser) {
      const prevTier = getTierByKernels(currentUser.kernels);
      const nextKernels = currentUser.kernels + earnedKernels;
      const nextTier = getTierByKernels(nextKernels);
      const nextPoints = Math.max(0, (currentUser.points || 0) - pointsUsed) + earnedPoints;

      updatedUserTierName = nextTier.name;
      updatedUserKernels = nextKernels;

      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const firstItemName = cart[0]?.item.name || '메뉴';
      const itemSummary =
        cart.length > 1 ? `${firstItemName} 외 ${cart.length - 1}건` : firstItemName;

      const newOrderRecord: OrderHistoryItem = {
        id: `ord-${Date.now()}`,
        orderNumber,
        orderedAt: `${todayStr} ${timeStr}`,
        storeName: selectedStore?.name || 'KFC 강남역점',
        orderType: details.orderType,
        pickupTime: details.pickupTime,
        deliveryAddress: details.deliveryAddress
          ? `${details.deliveryAddress.mainAddress} ${details.deliveryAddress.detailAddress}`.trim()
          : undefined,
        items: cart.map((c) => ({
          itemId: c.item.id,
          name: c.selectedOption ? `${c.item.name} (${c.selectedOption})` : c.item.name,
          quantity: c.quantity,
          price: c.item.price,
        })),
        subtotalAmount: subtotal,
        deliveryFee,
        couponTitle: couponDiscount > 0 ? details.appliedCouponTitle : undefined,
        couponDiscount: couponDiscount > 0 ? couponDiscount : undefined,
        pointsUsed: pointsUsed > 0 ? pointsUsed : undefined,
        earnedPoints,
        totalAmount: grandTotal,
        freePiecesCount: freePieces,
        earnedKernels,
        status: '조리 준비 중',
      };

      setMembers((prev) =>
        prev.map((m) => {
          if (m.id !== currentUser.id) return m;

          const updatedWalletCoupons = (m.coupons || []).map((c) =>
            details.appliedCouponId && c.id === details.appliedCouponId
              ? { ...c, isUsed: true }
              : c
          );

          // If tier upgraded, grant newly unlocked tier coupons (deduped by id)
          let finalCoupons = updatedWalletCoupons;
          if (nextTier.id !== prevTier.id) {
            const existingIds = new Set(updatedWalletCoupons.map((c) => c.id));
            const newTierCoupons = getStarterCouponsForTier(nextTier.id).filter(
              (c) => !existingIds.has(c.id)
            );
            finalCoupons = [...newTierCoupons, ...updatedWalletCoupons];
          }

          return {
            ...m,
            kernels: nextKernels,
            points: nextPoints,
            coupons: finalCoupons,
            orderHistory: [newOrderRecord, ...(m.orderHistory || [])],
            kernelHistory:
              earnedKernels > 0
                ? [
                    {
                      id: `kh-${Date.now()}`,
                      date: todayStr,
                      description: `${selectedStore?.name || 'KFC'} (${itemSummary})`,
                      amount: grandTotal,
                      kernelsEarned: earnedKernels,
                    },
                    ...m.kernelHistory,
                  ]
                : m.kernelHistory,
          };
        })
      );

      if (nextTier.id !== prevTier.id) {
        showToast(
          `👑 축하합니다! ${nextTier.name} 등급으로 승급되셨습니다!`,
          `+${earnedKernels} 커넬 · +${earnedPoints.toLocaleString()}P 적립 · 승급 쿠폰이 즉시 지급되었습니다!`
        );
      } else if (earnedKernels > 0 || earnedPoints > 0) {
        showToast(
          `+${earnedKernels} 커넬 · +${earnedPoints.toLocaleString()}P 적립 완료!`,
          `${currentUser.name}님 (${nextTier.name} 등급 · 보유 ${nextPoints.toLocaleString()}P)`
        );
      }
    }

    setLastOrder({
      orderNumber,
      orderDetails: {
        ...details,
        couponDiscount: couponDiscount > 0 ? couponDiscount : undefined,
        pointsUsed: pointsUsed > 0 ? pointsUsed : undefined,
      },
      items: [...cart],
      store: selectedStore,
      totalAmount: grandTotal,
      freePiecesCount: freePieces,
      earnedKernels,
      earnedPoints,
      updatedUserTierName,
      updatedUserKernels,
    });

    setIsCartOpen(false);
    setIsOrderSuccessOpen(true);
    setCart([]);
  };

  const handleOpenAuthModal = (tab: 'login' | 'signup' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: MemberUser) => {
    setCurrentMemberId(user.id);
    setIsAuthModalOpen(false);
    setIsMembershipModalOpen(true);
    const tier = getTierByKernels(user.kernels);
    showToast(
      `환영합니다, ${user.name}님!`,
      `현재 등급: ${tier.name} · 보유 커넬: ${user.kernels} 커넬`
    );
  };

  const handleSignupSuccess = (newUser: MemberUser) => {
    setMembers((prev) => [...prev, newUser]);
    setCurrentMemberId(newUser.id);
    setIsAuthModalOpen(false);
    setIsMembershipModalOpen(true);
    showToast(
      `🎉 ${newUser.name}님, KFC 멤버십 가입을 축하합니다!`,
      '웰컴 쿠폰 3종 & 2,000P가 즉시 지급되었습니다!'
    );
  };

  const handleLogout = () => {
    setCurrentMemberId(null);
  };

  const handleReorder = (order: OrderHistoryItem) => {
    const newCartItems: CartItem[] = [];
    order.items.forEach((ordItem) => {
      const menuMatch =
        MENU_ITEMS.find((m) => m.id === ordItem.itemId) ||
        MENU_ITEMS.find((m) => m.name === ordItem.name);
      if (menuMatch) {
        const defaultOpt = menuMatch.hasDrinkOptions ? '코카콜라제로 · M사이즈 (420ml)' : undefined;
        newCartItems.push({
          item: menuMatch,
          quantity: ordItem.quantity,
          cartKey: `${menuMatch.id}::${defaultOpt || ''}`,
          selectedOption: defaultOpt,
          selectedDrink: menuMatch.hasDrinkOptions ? '코카콜라제로' : undefined,
          selectedDrinkSize: menuMatch.hasDrinkOptions ? 'M' : undefined,
        });
      }
    });

    if (newCartItems.length === 0) {
      showToast('메뉴 정보를 찾을 수 없습니다.');
      return;
    }

    setCart((prev) => {
      const updated = [...prev];
      newCartItems.forEach((newItem) => {
        const newKey = newItem.cartKey || newItem.item.id;
        const idx = updated.findIndex((i) => (i.cartKey || i.item.id) === newKey);
        if (idx >= 0) {
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + newItem.quantity,
          };
        } else {
          updated.push(newItem);
        }
      });
      return updated;
    });

    setIsOrderHistoryModalOpen(false);
    setIsCartOpen(true);
    showToast(
      `주문번호 ${order.orderNumber} 메뉴를 장바구니에 담았습니다!`,
      '결제 수단 및 픽업/배달 정보를 확인해 주세요.'
    );
  };

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
    showToast(`주문 매장이 '${store.name}'(으)로 변경되었습니다.`);
  };

  const handleToggleChickenNightTest = () => {
    const nextState = !isSimulatedChickenNight;
    setIsSimulatedChickenNight(nextState);
    if (nextState) {
      showToast('🌙 치킨나이트 1+1 모드가 활성화되었습니다!', '1조각 메뉴 주문 시 1조각 자동 무료 증정');
    } else {
      showToast('일반 주문 모드로 복귀했습니다.');
    }
  };

  const handleFilterEligible = () => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenNewsModal = (tab: 'promotions' | 'notices' = 'promotions') => {
    setNewsModalTab(tab);
    setIsNewsModalOpen(true);
  };

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const comboItem = MENU_ITEMS.find((i) => i.id === 'original-combo-set') || MENU_ITEMS[5];

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-[#E4002B] selection:text-white">
      {/* 1. Header with Top Announcement Bar */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStoreModal={() => setIsStoreModalOpen(true)}
        onOpenNewsModal={handleOpenNewsModal}
        onOpenMembershipModal={() => setIsMembershipModalOpen(true)}
        onOpenAuthModal={handleOpenAuthModal}
        onOpenOrderHistoryModal={() => setIsOrderHistoryModalOpen(true)}
        currentUser={currentUser}
        selectedStore={selectedStore}
      />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero
          onOpenStoreModal={() => setIsStoreModalOpen(true)}
          onQuickAdd={handleRequestAddToCart}
          popularItem={comboItem}
          onOpenMembershipModal={() => setIsMembershipModalOpen(true)}
        />

        {/* 3. Special 1+1 Benefits Section */}
        <PromotionSection
          onFilterEligible={handleFilterEligible}
          isChickenNightActive={isChickenNightActive}
          onToggleChickenNightTest={handleToggleChickenNightTest}
          onOpenMembershipModal={() => setIsMembershipModalOpen(true)}
          onOpenAuthModal={handleOpenAuthModal}
          onOpenOrderHistoryModal={() => setIsOrderHistoryModalOpen(true)}
          currentUser={currentUser}
        />

        {/* 4. Brand Story Section (11 비밀 레시피 & 압력 튀김) */}
        <StorySection />

        {/* 5. Menu Section (Lineup & Cart actions) */}
        <MenuSection
          items={MENU_ITEMS}
          onAddToCart={handleRequestAddToCart}
          onOpenNutritionModal={() => setIsNutritionModalOpen(true)}
          isChickenNightActive={isChickenNightActive}
        />

        {/* 6. Recommended Combo Section */}
        <ComboSection onOrderCombo={handleAddToCart} comboItem={comboItem} />

        {/* 7. Q&A Section (FAQ & 1:1 Inquiries) */}
        <QnaSection onShowToast={showToast} />
      </main>

      {/* 7. Footer */}
      <Footer
        onOpenNewsModal={handleOpenNewsModal}
        onOpenMembershipModal={() => setIsMembershipModalOpen(true)}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onUpdateDrinkOption={handleUpdateDrinkOption}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
        selectedStore={selectedStore}
        onOpenStoreModal={() => {
          setIsCartOpen(false);
          setIsStoreModalOpen(true);
        }}
        isChickenNightActive={isChickenNightActive}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
      />

      {/* Drink Flavor & M/L Size Picker Modal */}
      <DrinkOptionModal
        item={drinkModalItem}
        onClose={() => setDrinkModalItem(null)}
        onConfirm={handleConfirmDrinkOption}
      />

      {/* Store Finder Modal */}
      <StoreFinderModal
        isOpen={isStoreModalOpen}
        onClose={() => setIsStoreModalOpen(false)}
        selectedStore={selectedStore}
        onSelectStore={handleSelectStore}
      />

      {/* Nutrition & Allergen Modal */}
      <NutritionModal
        isOpen={isNutritionModalOpen}
        onClose={() => setIsNutritionModalOpen(false)}
      />

      {/* News & Promotions Notice Modal */}
      <NewsNoticeModal
        isOpen={isNewsModalOpen}
        onClose={() => setIsNewsModalOpen(false)}
        defaultTab={newsModalTab}
        onSelectPromotionAction={(promoId) => {
          setIsNewsModalOpen(false);
          if (promoId === 'promo-membership-kernel') {
            setIsMembershipModalOpen(true);
          } else {
            handleFilterEligible();
          }
        }}
      />

      {/* KFC Membership Benefits & My Card Modal */}
      <MembershipModal
        isOpen={isMembershipModalOpen}
        onClose={() => setIsMembershipModalOpen(false)}
        onShowToast={showToast}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onOpenOrderHistoryModal={() => setIsOrderHistoryModalOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onLogout={handleLogout}
      />

      {/* Login & Membership Sign-up Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultTab={authModalTab}
        members={members}
        onLoginSuccess={handleLoginSuccess}
        onSignupSuccess={handleSignupSuccess}
      />

      {/* Order History Modal (Shown for Logged-in Members) */}
      <OrderHistoryModal
        isOpen={isOrderHistoryModalOpen}
        onClose={() => setIsOrderHistoryModalOpen(false)}
        currentUser={currentUser}
        onReorder={handleReorder}
        onOpenAuthModal={handleOpenAuthModal}
      />

      {/* Order Confirmation Modal */}
      {lastOrder && (
        <OrderSuccessModal
          isOpen={isOrderSuccessOpen}
          onClose={() => setIsOrderSuccessOpen(false)}
          orderNumber={lastOrder.orderNumber}
          orderDetails={lastOrder.orderDetails}
          items={lastOrder.items}
          selectedStore={lastOrder.store}
          totalAmount={lastOrder.totalAmount}
          freePiecesCount={lastOrder.freePiecesCount}
          earnedKernels={lastOrder.earnedKernels}
          earnedPoints={lastOrder.earnedPoints}
          updatedUserTierName={lastOrder.updatedUserTierName}
          updatedUserKernels={lastOrder.updatedUserKernels}
        />
      )}

      {/* Toast Notification */}
      <Toast message={toast?.message || null} subMessage={toast?.subMessage} />
    </div>
  );
}
