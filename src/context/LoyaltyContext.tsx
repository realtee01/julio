import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface LoyaltyTier {
  id: string;
  name: string;
  minLifetimePoints: number;
  pointsPerDollar: number;
  perk: string;
  badgeColor: string;
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: 'Starter' | 'Discount' | 'Signature Pie' | 'Feast';
}

export interface LoyaltyActivity {
  id: string;
  title: string;
  date: string;
  pointsDelta: number;
  type: 'earn' | 'redeem';
  voucherCode?: string;
}

export interface ClaimedVoucher {
  id: string;
  rewardId: string;
  title: string;
  code: string;
  claimedAt: string;
  used: boolean;
}

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    id: 'apprentice',
    name: 'Dough Apprentice',
    minLifetimePoints: 0,
    pointsPerDollar: 10,
    perk: 'Earn 10 pts per $1 on every wood-fired order',
    badgeColor: '#d4a373',
  },
  {
    id: 'regular',
    name: 'Hearth Regular',
    minLifetimePoints: 250,
    pointsPerDollar: 12,
    perk: '12 pts per $1 + complimentary chili & basil oil drizzle',
    badgeColor: '#F4A804',
  },
  {
    id: 'pizzaiolo',
    name: 'Master Pizzaiolo',
    minLifetimePoints: 600,
    pointsPerDollar: 15,
    perk: '15 pts per $1 + priority oven queue on weekends',
    badgeColor: '#f91814',
  },
  {
    id: 'padrino',
    name: 'Il Padrino',
    minLifetimePoints: 1200,
    pointsPerDollar: 20,
    perk: '20 pts per $1 + secret seasonal tasting pies',
    badgeColor: '#2c1608',
  },
];

export const REWARD_CATALOG: RewardItem[] = [
  {
    id: 'herb-oil',
    title: 'Truffle & Chili Oil Flight',
    description: 'House-infused Umbrian truffle oil and Calabrian chili drizzle for your crust.',
    pointsCost: 150,
    category: 'Starter',
  },
  {
    id: 'focaccia',
    title: 'Wood-Fired Garlic Focaccia',
    description: '72-hour fermented rosemary focaccia baked blistered-hot with flaky sea salt.',
    pointsCost: 250,
    category: 'Starter',
  },
  {
    id: 'five-off',
    title: '$5 Off Any Artisan Pie',
    description: 'Instant $5 credit applied to any signature or custom pizza order.',
    pointsCost: 350,
    category: 'Discount',
  },
  {
    id: 'free-margherita',
    title: 'Free Margherita Classico',
    description: 'Our iconic San Marzano tomato, 100% buffalo mozzarella, and fresh basil pie.',
    pointsCost: 500,
    category: 'Signature Pie',
  },
  {
    id: 'free-custom',
    title: 'Free Build-Your-Own Pie',
    description: 'Craft your own wood-fired masterpiece with up to five artisan toppings.',
    pointsCost: 750,
    category: 'Signature Pie',
  },
  {
    id: 'pizza-night',
    title: 'Julio Pizza Night for Two',
    description: 'Two signature pizzas of your choice plus warm garlic focaccia to share.',
    pointsCost: 1000,
    category: 'Feast',
  },
];

interface StoredLoyaltyState {
  points: number;
  lifetimePoints: number;
  ordersCount: number;
  lastCheckInDate: string | null;
  history: LoyaltyActivity[];
  vouchers: ClaimedVoucher[];
}

const STORAGE_KEY = 'julio_loyalty_rewards_v1';

const DEFAULT_STATE: StoredLoyaltyState = {
  points: 320,
  lifetimePoints: 470,
  ordersCount: 4,
  lastCheckInDate: null,
  history: [
    {
      id: 'init-1',
      title: 'Diavola & Tartufo e Funghi Order',
      date: '2 days ago',
      pointsDelta: 180,
      type: 'earn',
    },
    {
      id: 'init-2',
      title: 'Redeemed Truffle & Chili Oil Flight',
      date: '1 week ago',
      pointsDelta: -150,
      type: 'redeem',
      voucherCode: 'JULIO-TRFL84',
    },
    {
      id: 'init-3',
      title: 'Margherita Classico Order',
      date: '2 weeks ago',
      pointsDelta: 140,
      type: 'earn',
    },
    {
      id: 'init-4',
      title: 'Welcome to Julio Crust Club',
      date: '1 month ago',
      pointsDelta: 150,
      type: 'earn',
    },
  ],
  vouchers: [],
};

interface LoyaltyNotification {
  id: number;
  message: string;
  pointsDelta?: number;
}

interface LoyaltyContextValue {
  points: number;
  lifetimePoints: number;
  ordersCount: number;
  currentTier: LoyaltyTier;
  nextTier: LoyaltyTier | null;
  tierProgressPercent: number;
  nextRewardGoal: RewardItem;
  rewardProgressPercent: number;
  canCheckInToday: boolean;
  history: LoyaltyActivity[];
  vouchers: ClaimedVoucher[];
  notification: LoyaltyNotification | null;
  dismissNotification: () => void;
  earnPointsFromOrder: (orderName: string, priceDollars: number) => number;
  claimDailyCheckIn: () => boolean;
  redeemReward: (reward: RewardItem) => ClaimedVoucher | null;
  markVoucherUsed: (voucherId: string) => void;
}

const LoyaltyContext = createContext<LoyaltyContextValue | null>(null);

function loadState(): StoredLoyaltyState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredLoyaltyState>;
    if (typeof parsed.points !== 'number' || typeof parsed.lifetimePoints !== 'number') {
      return DEFAULT_STATE;
    }
    return {
      points: parsed.points,
      lifetimePoints: parsed.lifetimePoints,
      ordersCount: typeof parsed.ordersCount === 'number' ? parsed.ordersCount : DEFAULT_STATE.ordersCount,
      lastCheckInDate: parsed.lastCheckInDate ?? null,
      history: Array.isArray(parsed.history) ? parsed.history : DEFAULT_STATE.history,
      vouchers: Array.isArray(parsed.vouchers) ? parsed.vouchers : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function generateVoucherCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `JULIO-${suffix}`;
}

export function LoyaltyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredLoyaltyState>(loadState);
  const [notification, setNotification] = useState<LoyaltyNotification | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [state]);

  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => setNotification(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notification]);

  const currentTier = useMemo(() => {
    let matched = LOYALTY_TIERS[0];
    for (const tier of LOYALTY_TIERS) {
      if (state.lifetimePoints >= tier.minLifetimePoints) {
        matched = tier;
      }
    }
    return matched;
  }, [state.lifetimePoints]);

  const nextTier = useMemo(() => {
    const idx = LOYALTY_TIERS.findIndex((t) => t.id === currentTier.id);
    return idx >= 0 && idx < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[idx + 1] : null;
  }, [currentTier]);

  const tierProgressPercent = useMemo(() => {
    if (!nextTier) return 100;
    const span = nextTier.minLifetimePoints - currentTier.minLifetimePoints;
    if (span <= 0) return 100;
    const gained = state.lifetimePoints - currentTier.minLifetimePoints;
    return Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  }, [state.lifetimePoints, currentTier, nextTier]);

  // Target the next unattained milestone (defaulting to the 500-pt Free Margherita or highest milestone)
  const nextRewardGoal = useMemo(() => {
    const upcoming = REWARD_CATALOG.find((r) => r.pointsCost > state.points);
    return upcoming ?? REWARD_CATALOG[REWARD_CATALOG.length - 1];
  }, [state.points]);

  const rewardProgressPercent = useMemo(() => {
    return Math.min(100, Math.max(0, Math.round((state.points / nextRewardGoal.pointsCost) * 100)));
  }, [state.points, nextRewardGoal]);

  const canCheckInToday = state.lastCheckInDate !== getTodayKey();

  const triggerToast = (message: string, pointsDelta?: number) => {
    setNotification({ id: Date.now(), message, pointsDelta });
  };

  const earnPointsFromOrder = (orderName: string, priceDollars: number): number => {
    const earned = Math.max(10, Math.round(priceDollars * currentTier.pointsPerDollar));
    const nowLabel = 'Just now';
    setState((prev) => ({
      ...prev,
      points: prev.points + earned,
      lifetimePoints: prev.lifetimePoints + earned,
      ordersCount: prev.ordersCount + 1,
      history: [
        {
          id: `earn-${Date.now()}`,
          title: `${orderName} ($${priceDollars.toFixed(2)})`,
          date: nowLabel,
          pointsDelta: earned,
          type: 'earn',
        },
        ...prev.history,
      ].slice(0, 20),
    }));
    triggerToast(`Added ${orderName} — earned +${earned} Loyalty pts!`, earned);
    return earned;
  };

  const claimDailyCheckIn = (): boolean => {
    const today = getTodayKey();
    if (state.lastCheckInDate === today) return false;
    const bonus = 25;
    setState((prev) => ({
      ...prev,
      points: prev.points + bonus,
      lifetimePoints: prev.lifetimePoints + bonus,
      lastCheckInDate: today,
      history: [
        {
          id: `checkin-${Date.now()}`,
          title: 'Daily Returning Customer Check-In',
          date: 'Just now',
          pointsDelta: bonus,
          type: 'earn',
        },
        ...prev.history,
      ].slice(0, 20),
    }));
    triggerToast(`Welcome back! +${bonus} bonus pts added to your balance.`, bonus);
    return true;
  };

  const redeemReward = (reward: RewardItem): ClaimedVoucher | null => {
    if (state.points < reward.pointsCost) return null;
    const code = generateVoucherCode();
    const voucher: ClaimedVoucher = {
      id: `vch-${Date.now()}`,
      rewardId: reward.id,
      title: reward.title,
      code,
      claimedAt: 'Just now',
      used: false,
    };
    setState((prev) => ({
      ...prev,
      points: prev.points - reward.pointsCost,
      vouchers: [voucher, ...prev.vouchers],
      history: [
        {
          id: `redeem-${Date.now()}`,
          title: `Redeemed ${reward.title}`,
          date: 'Just now',
          pointsDelta: -reward.pointsCost,
          type: 'redeem',
          voucherCode: code,
        },
        ...prev.history,
      ].slice(0, 20),
    }));
    triggerToast(`Redeemed ${reward.title}! Voucher ${code} is ready.`, -reward.pointsCost);
    return voucher;
  };

  const markVoucherUsed = (voucherId: string) => {
    setState((prev) => ({
      ...prev,
      vouchers: prev.vouchers.map((v) => (v.id === voucherId ? { ...v, used: true } : v)),
    }));
  };

  const value: LoyaltyContextValue = {
    points: state.points,
    lifetimePoints: state.lifetimePoints,
    ordersCount: state.ordersCount,
    currentTier,
    nextTier,
    tierProgressPercent,
    nextRewardGoal,
    rewardProgressPercent,
    canCheckInToday,
    history: state.history,
    vouchers: state.vouchers,
    notification,
    dismissNotification: () => setNotification(null),
    earnPointsFromOrder,
    claimDailyCheckIn,
    redeemReward,
    markVoucherUsed,
  };

  return <LoyaltyContext.Provider value={value}>{children}</LoyaltyContext.Provider>;
}

export function useLoyalty(): LoyaltyContextValue {
  const ctx = useContext(LoyaltyContext);
  if (!ctx) {
    throw new Error('useLoyalty must be used within a LoyaltyProvider');
  }
  return ctx;
}
