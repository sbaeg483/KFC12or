export type CategoryType = 'all' | 'bone' | 'boneless' | 'bucket' | 'sides';

export interface MenuItem {
  id: string;
  name: string;
  category: 'bone' | 'boneless' | 'bucket' | 'sides';
  price: number;
  originalPrice?: number;
  description: string;
  pieces?: string;
  badge?: string;
  isChickenNightEligible?: boolean;
  calories?: string;
  allergens?: string[];
  spiceLevel?: 0 | 1 | 2;
  isSignature?: boolean;
  imageUrl?: string;
  hasDrinkOptions?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  freePiecesCount?: number; // 1+1 promotional free pieces
  selectedOption?: string;
  cartKey?: string;
  selectedDrink?: string;
  selectedDrinkSize?: 'M' | 'L';
}

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  isChickenNightActive: boolean;
  is24Hours: boolean;
  hasParking: boolean;
  hasDelivery: boolean;
  hasPickup: boolean;
  distanceKm?: number;
}

export type OrderType = 'pickup' | 'delivery';

export interface OrderDetails {
  orderType: OrderType;
  pickupTime?: string;
  deliveryAddress?: {
    mainAddress: string;
    detailAddress: string;
    phone: string;
    riderNote?: string;
  };
  orderNote?: string;
  appliedCouponId?: string;
  appliedCouponTitle?: string;
  couponDiscount?: number;
  pointsUsed?: number;
}

export interface QnaItem {
  id: string;
  category: 'promo' | 'order' | 'menu' | 'store';
  question: string;
  answer: string;
  popular?: boolean;
}

export interface CustomerInquiry {
  id: string;
  category: string;
  title: string;
  content: string;
  authorName: string;
  email: string;
  createdAt: string;
  status: 'pending' | 'answered';
  answer?: string;
}

export interface PromotionItem {
  id: string;
  badge: string;
  title: string;
  period: string;
  description: string;
  imageUrl?: string;
  detailText: string;
  tag: string;
  isActive: boolean;
  actionText?: string;
}

export interface NoticeItem {
  id: string;
  category: '공지' | '안내' | '점검' | '매장';
  title: string;
  date: string;
  important?: boolean;
  content: string;
}

export type MembershipTierId = 'general' | 'silver' | 'gold' | 'vip';

export interface MembershipCoupon {
  id: string;
  title: string;
  category: '가입혜택' | '승급혜택' | '등급혜택' | '생일쿠폰';
  channel: '매장방문 전용' | '딜리버리 전용' | '징거벨 오더 전용' | '공통';
  discount: string;
  description: string;
  highlight?: boolean;
}

export interface UserCoupon {
  id: string;
  title: string;
  badge: '가입혜택' | '승급혜택' | '등급혜택' | '생일쿠폰' | '프로모션';
  applicableOrderType: 'all' | 'pickup' | 'delivery';
  discountType: 'fixed' | 'percent';
  discountValue: number;
  maxDiscount?: number;
  minOrderAmount: number;
  description: string;
  expiryDate: string;
  isUsed: boolean;
}

export interface MembershipTier {
  id: MembershipTierId;
  name: string;
  displayName: string;
  requiredKernels: number;
  conditionDescription: string;
  retentionDescription: string;
  badgeColor: string;
  accentBg: string;
  borderColor: string;
  welcomeOrUpgradeTitle: string; // '가입혜택' or '승급혜택'
  welcomeOrUpgradeCoupons: MembershipCoupon[];
  tierBenefits: MembershipCoupon[];
  birthdayBenefit: {
    productName: string;
    description: string;
  };
}

export interface KernelHistoryItem {
  id: string;
  date: string;
  description: string;
  amount: number;
  kernelsEarned: number;
}

export interface OrderHistoryOrderedItem {
  itemId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderHistoryItem {
  id: string;
  orderNumber: string;
  orderedAt: string;
  storeName: string;
  orderType: OrderType;
  pickupTime?: string;
  deliveryAddress?: string;
  items: OrderHistoryOrderedItem[];
  subtotalAmount?: number;
  deliveryFee?: number;
  couponTitle?: string;
  couponDiscount?: number;
  pointsUsed?: number;
  earnedPoints?: number;
  totalAmount: number;
  freePiecesCount?: number;
  earnedKernels: number;
  status: '조리 준비 중' | '픽업 완료' | '배달 완료';
}

export interface MemberUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  birthday?: string;
  isVerified: boolean;
  kernels: number;
  points: number;
  coupons: UserCoupon[];
  joinedAt: string;
  kernelHistory: KernelHistoryItem[];
  orderHistory: OrderHistoryItem[];
}
