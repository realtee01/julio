import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Award,
  Check,
  Copy,
  Flame,
  Gift,
  History,
  Pizza,
  Sparkles,
  Ticket,
  TrendingUp,
} from 'lucide-react';
import {
  LOYALTY_TIERS,
  REWARD_CATALOG,
  useLoyalty,
  type RewardItem,
} from '../context/LoyaltyContext';

const PROGRESS_MILESTONES = [150, 250, 350, 500, 750, 1000];
const MAX_MILESTONE = 1000;

export default function LoyaltyRewards() {
  const {
    points,
    lifetimePoints,
    ordersCount,
    currentTier,
    nextTier,
    tierProgressPercent,
    nextRewardGoal,
    rewardProgressPercent,
    canCheckInToday,
    history,
    vouchers,
    claimDailyCheckIn,
    redeemReward,
    markVoucherUsed,
  } = useLoyalty();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'All' | RewardItem['category']>('All');

  const overallBarPercent = Math.min(100, Math.round((points / MAX_MILESTONE) * 100));
  const pointsToNextReward = Math.max(0, nextRewardGoal.pointsCost - points);
  const pointsToNextTier = nextTier ? Math.max(0, nextTier.minLifetimePoints - lifetimePoints) : 0;

  const filteredRewards =
    selectedCategory === 'All'
      ? REWARD_CATALOG
      : REWARD_CATALOG.filter((item) => item.category === selectedCategory);

  const handleCopyCode = (voucherId: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(voucherId);
    window.setTimeout(() => setCopiedId((curr) => (curr === voucherId ? null : curr)), 2000);
  };

  return (
    <div className="pt-24 pb-32">
      {/* Header */}
      <section className="py-16 md:py-20 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 text-[#f91814] font-mouse uppercase tracking-[0.2em] text-lg mb-3">
          <Flame className="w-5 h-5" />
          <span>Julio Crust Club</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-modak text-[#f91814] uppercase leading-none">
          Loyalty Rewards
        </h1>
        <p className="text-zinc-600 font-inter mt-5 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          Every wood-fired pie brings you closer to complimentary artisan pizzas, focaccia, and
          exclusive kitchen perks. Order on our menu or check in when you return to grow your points.
        </p>
      </section>

      {/* Main Loyalty Progress Card */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <div className="bg-[#f91814] text-white rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 shadow-[0_24px_60px_-15px_rgba(249,24,20,0.35)] relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-[#F4A804]/20 rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Points Balance & Tier */}
            <div className="lg:col-span-5 flex flex-col space-y-5">
              <div className="flex items-center justify-between sm:justify-start sm:space-x-4">
                <span className="inline-flex items-center space-x-2 bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold">
                  <Award className="w-4 h-4 text-[#F4A804]" />
                  <span>{currentTier.name}</span>
                </span>
                <span className="text-xs uppercase tracking-widest text-white/75 font-medium">
                  {currentTier.pointsPerDollar} pts / $1
                </span>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/75 font-semibold mb-1">
                  Available Balance
                </p>
                <div className="flex items-baseline space-x-3">
                  <span className="text-6xl md:text-7xl font-modak tracking-wide leading-none">
                    {points.toLocaleString()}
                  </span>
                  <span className="font-mouse uppercase tracking-widest text-3xl text-[#F4A804]">
                    pts
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/20">
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-white/70">
                    Lifetime Points
                  </span>
                  <span className="text-xl font-semibold font-inter">
                    {lifetimePoints.toLocaleString()} pts
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-white/70">
                    Completed Orders
                  </span>
                  <span className="text-xl font-semibold font-inter">
                    {ordersCount} {ordersCount === 1 ? 'visit' : 'visits'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/menu"
                  className="bg-white hover:bg-[#FFF9F2] text-[#f91814] transition-all duration-300 hover:scale-[1.02] rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide shadow-md inline-flex items-center space-x-2"
                >
                  <Pizza className="w-4 h-4" />
                  <span>Order &amp; Earn Points</span>
                </Link>
                <button
                  type="button"
                  onClick={claimDailyCheckIn}
                  disabled={!canCheckInToday}
                  className={`rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-wide transition-all duration-300 inline-flex items-center space-x-2 border ${
                    canCheckInToday
                      ? 'bg-[#F4A804] hover:bg-[#e59a00] text-[#2c1608] border-[#F4A804] shadow-md cursor-pointer'
                      : 'bg-white/10 text-white/60 border-white/20 cursor-not-allowed'
                  }`}
                >
                  {canCheckInToday ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Daily Check-In (+25 pts)</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Checked In Today</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Progress Bars */}
            <div className="lg:col-span-7 bg-white/10 backdrop-blur-md rounded-[2rem] p-6 md:p-8 border border-white/20 flex flex-col space-y-8">
              {/* Next Reward Progress Bar */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/75 font-semibold block">
                      Next Reward Progress
                    </span>
                    <h2 className="font-mouse text-3xl uppercase tracking-wider text-white">
                      {nextRewardGoal.title}
                    </h2>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="font-mono text-sm font-semibold text-[#F4A804]">
                      {points >= nextRewardGoal.pointsCost
                        ? 'Ready to Redeem!'
                        : `${pointsToNextReward} pts to go`}
                    </span>
                    <span className="block text-xs text-white/75">
                      {Math.min(points, nextRewardGoal.pointsCost)} / {nextRewardGoal.pointsCost} pts ({rewardProgressPercent}%)
                    </span>
                  </div>
                </div>

                <div
                  className="h-4 w-full bg-black/25 rounded-full overflow-hidden p-0.5"
                  role="progressbar"
                  aria-valuenow={rewardProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progress toward ${nextRewardGoal.title}`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rewardProgressPercent}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#F4A804] to-[#ffd166] shadow-[0_0_16px_rgba(244,168,4,0.65)]"
                  />
                </div>
              </div>

              {/* Reward Milestone Track (0 -> 1000 pts) */}
              <div>
                <div className="flex items-center justify-between text-xs text-white/80 mb-2">
                  <span className="uppercase tracking-widest font-semibold">Reward Ladder</span>
                  <span className="font-mono">{points} / {MAX_MILESTONE} pts</span>
                </div>
                <div className="relative pt-1 pb-6">
                  <div className="h-2.5 w-full bg-black/25 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${overallBarPercent}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                  <div className="relative mt-2 h-5">
                    {PROGRESS_MILESTONES.map((milestone) => {
                      const leftPct = (milestone / MAX_MILESTONE) * 100;
                      const reached = points >= milestone;
                      return (
                        <div
                          key={milestone}
                          style={{ left: `${leftPct}%` }}
                          className="absolute -translate-x-1/2 flex flex-col items-center"
                        >
                          <div
                            className={`w-2.5 h-2.5 rounded-full -mt-[19px] mb-2 border-2 ${
                              reached
                                ? 'bg-[#F4A804] border-white scale-110'
                                : 'bg-[#f91814] border-white/50'
                            }`}
                          />
                          <span
                            className={`text-[10px] font-mono ${
                              reached ? 'text-white font-bold' : 'text-white/60'
                            }`}
                          >
                            {milestone}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Tier Progress Bar */}
              <div className="pt-4 border-t border-white/20">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="inline-flex items-center space-x-1.5 uppercase tracking-widest text-white/80 font-semibold">
                    <TrendingUp className="w-3.5 h-3.5 text-[#F4A804]" />
                    <span>
                      {nextTier ? `Next Tier: ${nextTier.name}` : 'Top Tier Unlocked: Il Padrino'}
                    </span>
                  </span>
                  <span className="font-mono text-white/90">
                    {nextTier ? `${pointsToNextTier} lifetime pts left` : 'Max Tier'}
                  </span>
                </div>
                <div
                  className="h-2 w-full bg-black/25 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={tierProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Tier progression"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tierProgressPercent}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full bg-white/90"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Claimed Vouchers */}
      {vouchers.length > 0 && (
        <section className="px-6 max-w-6xl mx-auto mb-20">
          <div className="flex items-center space-x-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-mouse uppercase tracking-widest text-zinc-900">
              Your Active Vouchers
            </h2>
            <div className="flex-grow h-px bg-[#dfd2c3]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vouchers.map((voucher) => (
              <div
                key={voucher.id}
                className={`rounded-[2rem] p-6 border transition-all ${
                  voucher.used
                    ? 'bg-zinc-100/70 border-zinc-200 opacity-65'
                    : 'bg-[#FFF9F2] border-[#eaddcf] shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center space-x-2 text-[#f91814]">
                    <Ticket className="w-5 h-5" />
                    <span className="text-xs uppercase tracking-widest font-semibold">
                      {voucher.used ? 'Used' : 'Ready to Apply'}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400">{voucher.claimedAt}</span>
                </div>
                <h3 className="font-mouse text-2xl uppercase tracking-wider text-zinc-900 mb-3">
                  {voucher.title}
                </h3>
                <div className="flex items-center justify-between bg-white border border-dashed border-[#f91814]/40 rounded-xl px-4 py-2.5 mb-4">
                  <span className="font-mono font-bold text-[#f91814] tracking-wider">
                    {voucher.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(voucher.id, voucher.code)}
                    className="text-xs uppercase tracking-wider font-semibold text-zinc-600 hover:text-[#f91814] inline-flex items-center space-x-1"
                  >
                    {copiedId === voucher.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                {!voucher.used && (
                  <button
                    type="button"
                    onClick={() => markVoucherUsed(voucher.id)}
                    className="text-xs uppercase tracking-widest font-semibold text-zinc-500 hover:text-[#f91814] transition-colors"
                  >
                    Mark as used in-store
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Redeemable Rewards Catalog */}
      <section className="px-6 max-w-6xl mx-auto mb-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center space-x-4 flex-grow">
            <h2 className="text-3xl md:text-4xl font-mouse uppercase tracking-widest text-zinc-900 whitespace-nowrap">
              Redeem Your Points
            </h2>
            <div className="hidden sm:block flex-grow h-px bg-[#dfd2c3]" />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Starter', 'Discount', 'Signature Pie', 'Feast'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#f91814] text-white'
                    : 'bg-white text-zinc-600 hover:text-[#f91814] border border-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRewards.map((reward) => {
            const canAfford = points >= reward.pointsCost;
            const pct = Math.min(100, Math.round((points / reward.pointsCost) * 100));
            const remaining = Math.max(0, reward.pointsCost - points);

            return (
              <div
                key={reward.id}
                className="bg-white rounded-[2rem] p-7 border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-zinc-400">
                    {reward.category}
                  </span>
                  <span
                    className={`font-mono text-sm font-bold px-3 py-1 rounded-full ${
                      canAfford
                        ? 'bg-[#f91814]/10 text-[#f91814]'
                        : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {reward.pointsCost} pts
                  </span>
                </div>

                <h3 className="font-mouse text-3xl uppercase tracking-wide text-[#2c1608] mb-2">
                  {reward.title}
                </h3>
                <p className="text-zinc-500 font-inter text-sm leading-relaxed mb-6 flex-grow">
                  {reward.description}
                </p>

                <div className="mb-5">
                  <div className="flex justify-between text-[11px] text-zinc-400 mb-1.5">
                    <span>{canAfford ? 'Unlocked' : `${remaining} pts needed`}</span>
                    <span className="font-mono">{pct}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        canAfford ? 'bg-[#f91814]' : 'bg-[#F4A804]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => redeemReward(reward)}
                  className={`w-full rounded-full py-3 text-xs uppercase tracking-widest font-semibold transition-all duration-300 inline-flex items-center justify-center space-x-2 ${
                    canAfford
                      ? 'bg-[#f91814] hover:bg-red-700 text-white shadow-md shadow-red-500/20 cursor-pointer'
                      : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                  }`}
                >
                  <Gift className="w-4 h-4" />
                  <span>{canAfford ? 'Redeem Reward' : `Need ${remaining} More Pts`}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tiers & Activity Split */}
      <section className="px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Membership Tiers */}
        <div className="lg:col-span-7">
          <div className="flex items-center space-x-4 mb-8">
            <h2 className="text-3xl font-mouse uppercase tracking-widest text-zinc-900">
              Crust Club Tiers
            </h2>
            <div className="flex-grow h-px bg-[#dfd2c3]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {LOYALTY_TIERS.map((tier) => {
              const isCurrent = tier.id === currentTier.id;
              const isUnlocked = lifetimePoints >= tier.minLifetimePoints;
              return (
                <div
                  key={tier.id}
                  className={`rounded-[2rem] p-6 border transition-all ${
                    isCurrent
                      ? 'bg-[#FFF9F2] border-[#f91814] shadow-md ring-1 ring-[#f91814]/20'
                      : 'bg-white border-zinc-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: tier.badgeColor }}
                    />
                    <span className="text-[11px] uppercase tracking-widest font-semibold text-zinc-400">
                      {isCurrent
                        ? 'Current Tier'
                        : isUnlocked
                        ? 'Unlocked'
                        : `${tier.minLifetimePoints}+ lifetime pts`}
                    </span>
                  </div>
                  <h3 className="font-mouse text-2xl uppercase tracking-wider text-[#2c1608]">
                    {tier.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#f91814] mt-1">
                    {tier.pointsPerDollar} pts per $1 spent
                  </p>
                  <p className="text-xs text-zinc-500 font-inter mt-2 leading-relaxed">
                    {tier.perk}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Points Activity Feed */}
        <div className="lg:col-span-5">
          <div className="flex items-center space-x-4 mb-8">
            <h2 className="text-3xl font-mouse uppercase tracking-widest text-zinc-900">
              Points History
            </h2>
            <div className="flex-grow h-px bg-[#dfd2c3]" />
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-zinc-100 shadow-sm divide-y divide-zinc-100">
            {history.map((item) => (
              <div key={item.id} className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4">
                <div className="flex items-start space-x-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.type === 'earn'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-red-50 text-[#f91814]'
                    }`}
                  >
                    {item.type === 'earn' ? (
                      <Flame className="w-4 h-4" />
                    ) : (
                      <History className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-900 truncate">{item.title}</p>
                    <p className="text-xs text-zinc-400">
                      {item.date}
                      {item.voucherCode ? ` · ${item.voucherCode}` : ''}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono text-sm font-semibold flex-shrink-0 ${
                    item.pointsDelta >= 0 ? 'text-emerald-600' : 'text-[#f91814]'
                  }`}
                >
                  {item.pointsDelta >= 0 ? `+${item.pointsDelta}` : item.pointsDelta} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
