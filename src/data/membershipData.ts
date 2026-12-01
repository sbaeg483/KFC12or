import { MembershipTier, MembershipTierId, MemberUser, UserCoupon, OrderType } from '../types';

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'general',
    name: '일반',
    displayName: '일반 (BASIC)',
    requiredKernels: 0,
    conditionDescription: 'KFC 회원가입 즉시 부여',
    retentionDescription: '가입 즉시 평생 유지',
    badgeColor: 'bg-neutral-800 text-white',
    accentBg: 'bg-neutral-50 border-neutral-200',
    borderColor: 'border-neutral-300',
    welcomeOrUpgradeTitle: '가입혜택',
    welcomeOrUpgradeCoupons: [
      {
        id: 'gen-welcome-1',
        title: '징거 단품 1천원 구매 쿠폰',
        category: '가입혜택',
        channel: '매장방문 전용',
        discount: '1,000원 구매',
        description: '매장 방문 시 시그니처 징거버거를 1,000원에 구매할 수 있는 특권 쿠폰',
        highlight: true,
      },
      {
        id: 'gen-welcome-2',
        title: '5천원 할인 쿠폰',
        category: '가입혜택',
        channel: '딜리버리 전용',
        discount: '5,000원 할인',
        description: 'KFC 딜리버리 배달 주문 시 즉시 사용 가능한 5천원 할인 혜택',
      },
      {
        id: 'gen-welcome-3',
        title: '버터 비스켓 무료 교환 쿠폰',
        category: '가입혜택',
        channel: '징거벨 오더 전용',
        discount: '무료 교환',
        description: '징거벨오더(포장 픽업) 주문 시 겉바속촉 버터 비스켓(딸기잼 포함) 무료 증정',
      },
    ],
    tierBenefits: [
      {
        id: 'gen-tier-1',
        title: '매장방문 / 딜리버리 할인 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '정기 할인',
        description: '온·오프라인 주문 시 사용 가능한 정기 할인 쿠폰 지급',
      },
      {
        id: 'gen-tier-2',
        title: '생일 축하 쿠폰 (에그타르트 제품 교환권)',
        category: '생일쿠폰',
        channel: '매장방문 전용',
        discount: '무료 증정',
        description: '고객님의 생일을 축하하며 바삭하고 달콤한 정통 에그타르트 무료 교환권 증정',
        highlight: true,
      },
    ],
    birthdayBenefit: {
      productName: '에그타르트 제품 교환권',
      description: '부드러운 커스터드 크림 가득한 에그타르트 1개 무료',
    },
  },
  {
    id: 'silver',
    name: 'SILVER',
    displayName: 'SILVER (실버)',
    requiredKernels: 10,
    conditionDescription: '10 커넬 적립 시 실버 등급으로 즉시 승급',
    retentionDescription: '승급일 기준 6개월 시점 10커넬 이상 유지 시 자동 연장',
    badgeColor: 'bg-gradient-to-r from-slate-400 to-zinc-500 text-white',
    accentBg: 'bg-slate-50/80 border-slate-200',
    borderColor: 'border-slate-300',
    welcomeOrUpgradeTitle: '승급혜택 (최초 승급 1회)',
    welcomeOrUpgradeCoupons: [
      {
        id: 'silver-upgrade-1',
        title: '7천원 이상 스페셜팩 100원 쿠폰',
        category: '승급혜택',
        channel: '공통',
        discount: '100원 구매',
        description: '7천원 이상 구매 시 알찬 스페셜팩을 단돈 100원에 구매 가능한 초특급 승급 쿠폰',
        highlight: true,
      },
      {
        id: 'silver-upgrade-2',
        title: '딜리버리 7천원 할인 쿠폰',
        category: '승급혜택',
        channel: '딜리버리 전용',
        discount: '7,000원 할인',
        description: '집에서도 풍성하게 즐기는 딜리버리 7천원 파격 할인 혜택',
      },
    ],
    tierBenefits: [
      {
        id: 'silver-tier-1',
        title: '매월 달라지는 실버 등급 전용 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '매월 갱신',
        description: '매월 1일 실버 고객님만을 위해 발행되는 전용 시크릿 할인팩',
      },
      {
        id: 'silver-tier-2',
        title: '매장방문 / 딜리버리 할인 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '정기 지급',
        description: '매장 및 배달 모두 유연하게 쓸 수 있는 실속 할인 쿠폰팩',
      },
      {
        id: 'silver-tier-3',
        title: '생일 축하 쿠폰 (징거 제품 교환권)',
        category: '생일쿠폰',
        channel: '매장방문 전용',
        discount: '무료 증정',
        description: '생일 달에 제공되는 100% 닭가슴살 통살 징거버거 본품 교환권',
        highlight: true,
      },
    ],
    birthdayBenefit: {
      productName: '징거 제품 교환권',
      description: 'KFC 대표 스테디셀러 징거버거 단품 본품 무료',
    },
  },
  {
    id: 'gold',
    name: 'GOLD',
    displayName: 'GOLD (골드)',
    requiredKernels: 40,
    conditionDescription: '40 커넬 적립 시 골드 등급으로 즉시 승급',
    retentionDescription: '승급일 기준 6개월 시점 40커넬 이상 유지 시 자동 연장',
    badgeColor: 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white',
    accentBg: 'bg-amber-50/70 border-amber-200',
    borderColor: 'border-amber-300',
    welcomeOrUpgradeTitle: '승급혜택 (최초 승급 1회)',
    welcomeOrUpgradeCoupons: [
      {
        id: 'gold-upgrade-1',
        title: '1만원 이상 스페셜팩 100원 쿠폰',
        category: '승급혜택',
        channel: '공통',
        discount: '100원 구매',
        description: '1만원 이상 주문 시 푸짐한 골드 스페셜팩을 단돈 100원에 구매 가능한 혜택',
        highlight: true,
      },
      {
        id: 'gold-upgrade-2',
        title: '딜리버리 1만원 할인 쿠폰',
        category: '승급혜택',
        channel: '딜리버리 전용',
        discount: '10,000원 할인',
        description: '주문 부담을 확 낮춰주는 딜리버리 10,000원 통큰 할인 쿠폰',
      },
    ],
    tierBenefits: [
      {
        id: 'gold-tier-1',
        title: '매월 달라지는 골드 등급 전용 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '프리미엄팩',
        description: '오리지널 치킨 및 인기 버거 세트 위주의 골드 전용 매월 특별 쿠폰',
      },
      {
        id: 'gold-tier-2',
        title: '매장방문 / 딜리버리 할인 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '정기 지급',
        description: '온·오프라인 주문 시 높은 할인율로 지원되는 정기 쿠폰',
      },
      {
        id: 'gold-tier-3',
        title: '생일 축하 쿠폰 (징거타워세트 제품 교환권)',
        category: '생일쿠폰',
        channel: '매장방문 전용',
        discount: '무료 세트',
        description: '징거패티+해시브라운+치즈의 완벽한 하모니! 징거타워세트 무료 교환권',
        highlight: true,
      },
    ],
    birthdayBenefit: {
      productName: '징거타워세트 제품 교환권',
      description: '푸짐한 징거타워버거 + 후렌치후라이 + 콜라 세트 무료',
    },
  },
  {
    id: 'vip',
    name: 'VIP',
    displayName: 'VIP (최상위 등급)',
    requiredKernels: 70,
    conditionDescription: '70 커넬 적립 시 VIP 등급으로 즉시 승급',
    retentionDescription: '승급일 기준 6개월 시점 70커넬 이상 유지 시 자동 연장',
    badgeColor: 'bg-gradient-to-r from-neutral-900 via-neutral-800 to-red-950 text-amber-300 ring-1 ring-amber-400/40',
    accentBg: 'bg-neutral-900 text-white border-neutral-700',
    borderColor: 'border-amber-500/50',
    welcomeOrUpgradeTitle: '승급혜택 (최초 승급 1회)',
    welcomeOrUpgradeCoupons: [
      {
        id: 'vip-upgrade-1',
        title: '1만 5천원 이상 스페셜팩 100원 쿠폰',
        category: '승급혜택',
        channel: '공통',
        discount: '100원 구매',
        description: '1만 5천원 이상 구매 시 최고급 VIP 프리미엄팩을 100원에 구매 가능한 혜택',
        highlight: true,
      },
      {
        id: 'vip-upgrade-2',
        title: '딜리버리 50% 할인 쿠폰',
        category: '승급혜택',
        channel: '딜리버리 전용',
        discount: '반값 50% OFF',
        description: 'KFC 딜리버리 주문 금액의 절반(50%)을 시원하게 할인해 드리는 VIP 전용 혜택',
        highlight: true,
      },
    ],
    tierBenefits: [
      {
        id: 'vip-tier-1',
        title: '매월 달라지는 VIP 등급 전용 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '최상위 혜택',
        description: '치킨 버킷, 신메뉴 프리패스 등 매월 최상위 가치로 제공되는 VIP 독점 쿠폰팩',
      },
      {
        id: 'vip-tier-2',
        title: '매장방문 / 딜리버리 상시 할인 쿠폰',
        category: '등급혜택',
        channel: '공통',
        discount: '최대 할인율',
        description: '전 채널에서 자유롭게 쓸 수 있는 강력한 할인 쿠폰',
      },
      {
        id: 'vip-tier-3',
        title: '생일 축하 쿠폰 (치즈징거통다리박스 제품 교환권)',
        category: '생일쿠폰',
        channel: '매장방문 전용',
        discount: '무료 박스 풀코스',
        description: '치즈징거통다리버거 + 치킨 1조각 + 후렌치후라이 + 음료까지 올인원 박스 풀세트 증정',
        highlight: true,
      },
    ],
    birthdayBenefit: {
      productName: '치즈징거통다리박스 제품 교환권',
      description: '육즙 가득 프리미엄 치즈징거통다리박스(풀코스 박스) 전액 무료',
    },
  },
];

export const MEMBERSHIP_POLICIES = [
  {
    icon: 'BadgePercent',
    title: '커넬 적립 기준',
    desc: '1회 결제금액 5천원당 1커넬씩 적립됩니다. (예: 25,000원 결제 시 5커넬 적립)',
  },
  {
    icon: 'Calendar',
    title: '커넬 유효기간',
    desc: '적립된 커넬은 적립일로부터 6개월 (180일)이 지나면 순차적으로 소멸됩니다.',
  },
  {
    icon: 'TrendingUp',
    title: '등급 산정 및 승급일',
    desc: '적립된 커넬 수에 따라 멤버십 등급이 산정되며, 승급 기준 충족 시 당일 즉시 승급됩니다.',
  },
  {
    icon: 'RefreshCw',
    title: '등급 유지 및 재산정',
    desc: '승급 후 6개월 시점에 적립된 커넬 유지 여부에 따라 등급이 재산정(또는 자동연장)됩니다.',
  },
  {
    icon: 'Gift',
    title: '승급 쿠폰 지급',
    desc: '승급 혜택 쿠폰은 최초 승급 시 1회만 제공되며 승급 즉시 지급됩니다. (본인인증을 하지 않은 경우 미제공)',
  },
  {
    icon: 'Cake',
    title: '생일축하 쿠폰 운영',
    desc: '생일축하 쿠폰 유효기간은 발급일로부터 30일이며, 매장방문 전용으로 이용 가능합니다.',
  },
  {
    icon: 'Smartphone',
    title: '쿠폰함 확인 및 중복 안내',
    desc: '등급 쿠폰의 유효기간 및 최소 주문금액 등 상세 정보는 KFC APP 쿠폰함에서 확인하실 수 있습니다.',
  },
  {
    icon: 'ShieldAlert',
    title: '유의사항 및 운영정책',
    desc: '가입 축하 쿠폰은 동일 기기/번호/명의당 1회 사용 가능하며, 제품교환권은 타 쿠폰과 중복 사용 불가하며 일부 특수 매장에서는 사용이 제한될 수 있습니다. 멤버십 혜택은 KFC 운영정책에 따라 사전 안내 후 변경될 수 있습니다.',
  },
];

export function getTierByKernels(kernels: number): MembershipTier {
  if (kernels >= 70) return MEMBERSHIP_TIERS[3]; // VIP
  if (kernels >= 40) return MEMBERSHIP_TIERS[2]; // GOLD
  if (kernels >= 10) return MEMBERSHIP_TIERS[1]; // SILVER
  return MEMBERSHIP_TIERS[0]; // general
}

export function getNextTier(tierId: MembershipTierId): MembershipTier | null {
  if (tierId === 'general') return MEMBERSHIP_TIERS[1];
  if (tierId === 'silver') return MEMBERSHIP_TIERS[2];
  if (tierId === 'gold') return MEMBERSHIP_TIERS[3];
  return null;
}

export function getStarterCouponsForTier(tierId: MembershipTierId): UserCoupon[] {
  const baseGeneralCoupons: UserCoupon[] = [
    {
      id: 'cp-welcome-delivery-5000',
      title: '딜리버리 전용 5,000원 할인 쿠폰',
      badge: '가입혜택',
      applicableOrderType: 'delivery',
      discountType: 'fixed',
      discountValue: 5000,
      minOrderAmount: 15000,
      description: '딜리버리 15,000원 이상 주문 시 5,000원 즉시 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-welcome-pickup-biscuit',
      title: '징거벨(포장) 버터 비스켓 무료 교환권',
      badge: '가입혜택',
      applicableOrderType: 'pickup',
      discountType: 'fixed',
      discountValue: 3400,
      minOrderAmount: 10000,
      description: '포장/픽업 10,000원 이상 주문 시 버터 비스켓 가격(3,400원) 즉시 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-birthday-eggtart',
      title: '생일 축하 쿠폰 (에그타르트 교환 혜택)',
      badge: '생일쿠폰',
      applicableOrderType: 'pickup',
      discountType: 'fixed',
      discountValue: 2500,
      minOrderAmount: 5000,
      description: '매장 방문 픽업 5,000원 이상 주문 시 에그타르트 1개 가격 할인',
      expiryDate: '2026-12-15',
      isUsed: false,
    },
  ];

  const silverCoupons: UserCoupon[] = [
    {
      id: 'cp-silver-special-3000',
      title: 'SILVER 승급 스페셜팩 3,000원 할인 쿠폰',
      badge: '승급혜택',
      applicableOrderType: 'all',
      discountType: 'fixed',
      discountValue: 3000,
      minOrderAmount: 7000,
      description: '7,000원 이상 주문 시 전 채널 3,000원 즉시 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-silver-delivery-7000',
      title: 'SILVER 딜리버리 7,000원 할인 쿠폰',
      badge: '승급혜택',
      applicableOrderType: 'delivery',
      discountType: 'fixed',
      discountValue: 7000,
      minOrderAmount: 18000,
      description: '딜리버리 18,000원 이상 주문 시 7,000원 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-silver-monthly-2000',
      title: '이달의 SILVER 전용 2,000원 할인',
      badge: '등급혜택',
      applicableOrderType: 'all',
      discountType: 'fixed',
      discountValue: 2000,
      minOrderAmount: 10000,
      description: '매월 지급되는 실버 등급 전용 할인 쿠폰',
      expiryDate: '2026-11-30',
      isUsed: false,
    },
  ];

  const goldCoupons: UserCoupon[] = [
    {
      id: 'cp-gold-special-5000',
      title: 'GOLD 승급 스페셜팩 5,000원 할인 쿠폰',
      badge: '승급혜택',
      applicableOrderType: 'all',
      discountType: 'fixed',
      discountValue: 5000,
      minOrderAmount: 10000,
      description: '10,000원 이상 주문 시 전 채널 5,000원 즉시 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-gold-delivery-10000',
      title: 'GOLD 딜리버리 10,000원 할인 쿠폰',
      badge: '승급혜택',
      applicableOrderType: 'delivery',
      discountType: 'fixed',
      discountValue: 10000,
      minOrderAmount: 22000,
      description: '딜리버리 22,000원 이상 주문 시 10,000원 파격 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-gold-monthly-15pct',
      title: 'GOLD 등급 전용 15% 할인 쿠폰',
      badge: '등급혜택',
      applicableOrderType: 'all',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 8000,
      minOrderAmount: 15000,
      description: '15,000원 이상 주문 시 15% 할인 (최대 8,000원)',
      expiryDate: '2026-11-30',
      isUsed: false,
    },
  ];

  const vipCoupons: UserCoupon[] = [
    {
      id: 'cp-vip-delivery-50pct',
      title: 'VIP 승급 딜리버리 50% 반값 할인 쿠폰',
      badge: '승급혜택',
      applicableOrderType: 'delivery',
      discountType: 'percent',
      discountValue: 50,
      maxDiscount: 20000,
      minOrderAmount: 15000,
      description: '딜리버리 15,000원 이상 주문 시 50% 할인 (최대 20,000원)',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-vip-special-8000',
      title: 'VIP 1만 5천원 이상 8,000원 즉시 할인',
      badge: '승급혜택',
      applicableOrderType: 'all',
      discountType: 'fixed',
      discountValue: 8000,
      minOrderAmount: 15000,
      description: '15,000원 이상 주문 시 전 채널 8,000원 즉시 할인',
      expiryDate: '2026-12-31',
      isUsed: false,
    },
    {
      id: 'cp-vip-birthday-box',
      title: 'VIP 생일 축하 치즈징거통다리박스 혜택',
      badge: '생일쿠폰',
      applicableOrderType: 'pickup',
      discountType: 'fixed',
      discountValue: 9900,
      minOrderAmount: 12000,
      description: '매장 픽업 12,000원 이상 주문 시 박스 상당 금액(9,900원) 할인',
      expiryDate: '2026-12-15',
      isUsed: false,
    },
  ];

  if (tierId === 'vip') {
    return [...vipCoupons, goldCoupons[2], baseGeneralCoupons[0]];
  }
  if (tierId === 'gold') {
    return [...goldCoupons, baseGeneralCoupons[0], baseGeneralCoupons[1]];
  }
  if (tierId === 'silver') {
    return [...silverCoupons, baseGeneralCoupons[0], baseGeneralCoupons[1]];
  }
  return baseGeneralCoupons;
}

export function getDefaultPointsForTier(tierId: MembershipTierId): number {
  switch (tierId) {
    case 'vip':
      return 24500;
    case 'gold':
      return 12800;
    case 'silver':
      return 5200;
    default:
      return 2500;
  }
}

export const PROMO_COUPON_CODES: Record<string, Omit<UserCoupon, 'isUsed'>> = {
  KFC2000: {
    id: 'promo-kfc2000',
    title: '프로모션 코드 [KFC2000] 2,000원 할인',
    badge: '프로모션',
    applicableOrderType: 'all',
    discountType: 'fixed',
    discountValue: 2000,
    minOrderAmount: 10000,
    description: '10,000원 이상 주문 시 2,000원 즉시 할인',
    expiryDate: '2026-12-31',
  },
  ORIGINAL: {
    id: 'promo-original',
    title: '프로모션 코드 [ORIGINAL] 15% 할인',
    badge: '프로모션',
    applicableOrderType: 'all',
    discountType: 'percent',
    discountValue: 15,
    maxDiscount: 6000,
    minOrderAmount: 12000,
    description: '12,000원 이상 주문 시 15% 할인 (최대 6,000원)',
    expiryDate: '2026-12-31',
  },
};

export function isCouponEligible(
  coupon: UserCoupon,
  orderType: OrderType,
  subtotal: number
): { eligible: boolean; reason?: string } {
  if (coupon.isUsed) {
    return { eligible: false, reason: '이미 사용 완료된 쿠폰' };
  }
  if (coupon.applicableOrderType !== 'all' && coupon.applicableOrderType !== orderType) {
    return {
      eligible: false,
      reason: coupon.applicableOrderType === 'delivery' ? '딜리버리 주문 전용' : '포장/픽업 주문 전용',
    };
  }
  if (subtotal < coupon.minOrderAmount) {
    const diff = coupon.minOrderAmount - subtotal;
    return {
      eligible: false,
      reason: `${diff.toLocaleString()}원 더 담으면 사용 가능 (최소 ${coupon.minOrderAmount.toLocaleString()}원)`,
    };
  }
  return { eligible: true };
}

export function calculateCouponDiscount(coupon: UserCoupon | null, subtotal: number): number {
  if (!coupon) return 0;
  if (coupon.discountType === 'fixed') {
    return Math.min(subtotal, coupon.discountValue);
  }
  const raw = Math.floor((subtotal * coupon.discountValue) / 100);
  const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
  return Math.min(subtotal, capped);
}

export const DEMO_MEMBERS: MemberUser[] = [
  {
    id: 'demo-general',
    name: '김치킨',
    phone: '010-1111-2222',
    email: 'basic@kfc.co.kr',
    password: 'password123',
    birthday: '1998-05-15',
    isVerified: true,
    kernels: 4,
    points: 2500,
    coupons: getStarterCouponsForTier('general'),
    joinedAt: '2026-10-20',
    kernelHistory: [
      {
        id: 'kh-g1',
        date: '2026-11-08',
        description: 'KFC 강남역점 (오리지널 치킨 3조각 외)',
        amount: 21500,
        kernelsEarned: 4,
      },
    ],
    orderHistory: [
      {
        id: 'ord-g1',
        orderNumber: '#KFC-482910',
        orderedAt: '2026-11-08 19:42',
        storeName: 'KFC 강남역점',
        orderType: 'pickup',
        pickupTime: '20시 00분 픽업',
        items: [
          { itemId: 'original-3pc', name: '오리지널 치킨 (3조각 버킷)', quantity: 1, price: 11400 },
          { itemId: 'mashed-potato', name: '매쉬포테이토 & 그레이비', quantity: 1, price: 3800 },
          { itemId: 'coke-zero', name: '음료 (펩시 제로 / 콜라 / 스프라이트)', quantity: 2, price: 3100 },
        ],
        totalAmount: 21400,
        earnedKernels: 4,
        earnedPoints: 420,
        status: '픽업 완료',
      },
    ],
  },
  {
    id: 'demo-silver',
    name: '이바삭',
    phone: '010-3333-4444',
    email: 'silver@kfc.co.kr',
    password: 'password123',
    birthday: '1995-08-21',
    isVerified: true,
    kernels: 18,
    points: 5200,
    coupons: getStarterCouponsForTier('silver'),
    joinedAt: '2026-08-12',
    kernelHistory: [
      {
        id: 'kh-s1',
        date: '2026-11-11',
        description: 'KFC 홍대입구역점 (오리지널 통다리 꿀조합 SET 외)',
        amount: 45000,
        kernelsEarned: 9,
      },
      {
        id: 'kh-s2',
        date: '2026-10-28',
        description: '딜리버리 주문 (오리지널 치킨 8조각 버킷 외)',
        amount: 45000,
        kernelsEarned: 9,
      },
    ],
    orderHistory: [
      {
        id: 'ord-s1',
        orderNumber: '#KFC-918234',
        orderedAt: '2026-11-11 21:15',
        storeName: 'KFC 홍대입구역점',
        orderType: 'pickup',
        pickupTime: '21시 35분 픽업',
        items: [
          { itemId: 'original-combo-set', name: '오리지널 통다리 꿀조합 세트', quantity: 2, price: 13900 },
          { itemId: 'original-thigh-3pc', name: '오리지널 통다리 (3조각)', quantity: 1, price: 11700 },
          { itemId: 'biscuit', name: 'KFC 클래식 비스켓', quantity: 1, price: 3400 },
        ],
        totalAmount: 42900,
        freePiecesCount: 0,
        earnedKernels: 8,
        earnedPoints: 850,
        status: '픽업 완료',
      },
      {
        id: 'ord-s2',
        orderNumber: '#KFC-772104',
        orderedAt: '2026-10-28 20:05',
        storeName: 'KFC 홍대입구역점',
        orderType: 'delivery',
        deliveryAddress: '서울특별시 마포구 양화로 160 (102동 504호)',
        items: [
          { itemId: 'original-8pc-bucket', name: '오리지널 치킨 (8조각 패밀리 버킷)', quantity: 1, price: 29800 },
          { itemId: 'coleslaw', name: '코울슬로', quantity: 2, price: 2900 },
          { itemId: 'salsa-sauce', name: '스파이시 살사 소스', quantity: 2, price: 1200 },
          { itemId: 'coke-zero', name: '음료 (펩시 제로 / 콜라 / 스프라이트)', quantity: 2, price: 3100 },
        ],
        totalAmount: 44200,
        earnedKernels: 8,
        earnedPoints: 880,
        status: '배달 완료',
      },
    ],
  },
  {
    id: 'demo-gold',
    name: '박육즙',
    phone: '010-5555-6666',
    email: 'gold@kfc.co.kr',
    password: 'password123',
    birthday: '1992-11-19',
    isVerified: true,
    kernels: 46,
    points: 12800,
    coupons: getStarterCouponsForTier('gold'),
    joinedAt: '2026-06-05',
    kernelHistory: [
      {
        id: 'kh-gd1',
        date: '2026-11-14',
        description: 'KFC 판교테크노밸리점 (팀 회식 버킷 주문)',
        amount: 110000,
        kernelsEarned: 22,
      },
      {
        id: 'kh-gd2',
        date: '2026-10-03',
        description: 'KFC 여의도점 (치킨나이트 & 사이드 팩)',
        amount: 120000,
        kernelsEarned: 24,
      },
    ],
    orderHistory: [
      {
        id: 'ord-gd1',
        orderNumber: '#KFC-663012',
        orderedAt: '2026-11-14 18:30',
        storeName: 'KFC 판교테크노밸리점',
        orderType: 'delivery',
        deliveryAddress: '경기도 성남시 분당구 판교역로 235 (H스퀘어 N동 7층)',
        items: [
          { itemId: 'original-8pc-bucket', name: '오리지널 치킨 (8조각 패밀리 버킷)', quantity: 2, price: 29800 },
          { itemId: 'original-thigh-8pc', name: '오리지널 통다리 (8조각 패밀리 버킷)', quantity: 1, price: 30500 },
          { itemId: 'mashed-potato', name: '매쉬포테이토 & 그레이비', quantity: 3, price: 3800 },
          { itemId: 'biscuit', name: 'KFC 클래식 비스켓', quantity: 3, price: 3400 },
        ],
        totalAmount: 111700,
        earnedKernels: 22,
        earnedPoints: 2230,
        status: '배달 완료',
      },
      {
        id: 'ord-gd2',
        orderNumber: '#KFC-510492',
        orderedAt: '2026-10-03 21:20',
        storeName: 'KFC 여의도점',
        orderType: 'pickup',
        pickupTime: '21시 40분 픽업',
        items: [
          { itemId: 'original-1pc', name: '오리지널 치킨 (1조각)', quantity: 4, price: 3800 },
          { itemId: 'original-thigh-5pc', name: '오리지널 통다리 (5조각 버킷)', quantity: 1, price: 19200 },
        ],
        totalAmount: 34400,
        freePiecesCount: 4,
        earnedKernels: 6,
        earnedPoints: 680,
        status: '픽업 완료',
      },
    ],
  },
  {
    id: 'demo-vip',
    name: '최커널',
    phone: '010-7777-8888',
    email: 'vip@kfc.co.kr',
    password: 'password123',
    birthday: '1990-03-11',
    isVerified: true,
    kernels: 78,
    points: 24500,
    coupons: getStarterCouponsForTier('vip'),
    joinedAt: '2026-05-15',
    kernelHistory: [
      {
        id: 'kh-v1',
        date: '2026-11-15',
        description: 'KFC 종로점 (오리지널 8조각 버킷 × 2)',
        amount: 140000,
        kernelsEarned: 28,
      },
      {
        id: 'kh-v2',
        date: '2026-10-11',
        description: '올데이 치킨나이트 & 통다리 패밀리 팩',
        amount: 250000,
        kernelsEarned: 50,
      },
    ],
    orderHistory: [
      {
        id: 'ord-v1',
        orderNumber: '#KFC-994011',
        orderedAt: '2026-11-15 19:50',
        storeName: 'KFC 종로점',
        orderType: 'delivery',
        deliveryAddress: '서울특별시 종로구 종로 69 (YMCA 빌딩 3층)',
        items: [
          { itemId: 'original-8pc-bucket', name: '오리지널 치킨 (8조각 패밀리 버킷)', quantity: 2, price: 29800 },
          { itemId: 'original-combo-set', name: '오리지널 통다리 꿀조합 세트', quantity: 2, price: 13900 },
          { itemId: 'coleslaw', name: '코울슬로', quantity: 4, price: 2900 },
        ],
        totalAmount: 99000,
        earnedKernels: 19,
        earnedPoints: 1980,
        status: '배달 완료',
      },
      {
        id: 'ord-v2',
        orderNumber: '#KFC-882190',
        orderedAt: '2026-10-11 21:05',
        storeName: 'KFC 강남역점',
        orderType: 'pickup',
        pickupTime: '21시 25분 픽업',
        items: [
          { itemId: 'original-thigh-1pc', name: '오리지널 통다리 (1조각)', quantity: 6, price: 3900 },
          { itemId: 'gravy-sauce', name: '오리지널 그레이비 소스', quantity: 3, price: 1200 },
        ],
        totalAmount: 27000,
        freePiecesCount: 6,
        earnedKernels: 5,
        earnedPoints: 540,
        status: '픽업 완료',
      },
    ],
  },
];

