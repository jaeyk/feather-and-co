import React, { useState } from 'react';
import { Sparkles, Coins, CheckCircle2, Feather, Zap, ShoppingBag } from 'lucide-react';
import { CELEBRATION_TRADER_OFFERS } from '../data/progressionData';
import { BushtitAvatar } from './BushtitCreator';
import { soundEngine } from '../utils/soundEngine';

const MAX_SKIPS_PER_GAME = 3;

export const LAVA_LAMP_THEMES = [
  { id: 'sunset', name: 'Sunset Coral', glass: '#FEF3C7', blob1: '#FB7185', blob2: '#F59E0B', cap: '#78350F' },
  { id: 'enchanted', name: 'Enchanted Violet', glass: '#F3E8FF', blob1: '#D946EF', blob2: '#6366F1', cap: '#4C1D95' },
  { id: 'ocean', name: 'Ocean Glow', glass: '#E0F2FE', blob1: '#06B6D4', blob2: '#3B82F6', cap: '#1E3A8A' },
  { id: 'aurora', name: 'Aurora Mint', glass: '#D1FAE5', blob1: '#10B981', blob2: '#FACC15', cap: '#065F46' },
];

export function NestItemArt({ itemId, lavaThemeIndex = 0, size = 56 }) {
  if (itemId === 'lava-lamp') {
    const theme = LAVA_LAMP_THEMES[lavaThemeIndex % LAVA_LAMP_THEMES.length];
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        {/* Top Cap */}
        <path d="M25 8 L39 8 L41 16 L23 16 Z" fill={theme.cap} stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Glass Bottle */}
        <path d="M23 16 L41 16 L46 42 L18 42 Z" fill={theme.glass} stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Floating Glowing Lava Blobs */}
        <circle cx="30" cy="24" r="5" fill={theme.blob1} className="animate-float-germ" />
        <ellipse cx="35" cy="34" rx="6.5" ry="4.5" fill={theme.blob2} className="animate-float-germ" style={{ animationDelay: '0.7s' }} />
        <circle cx="25" cy="37" r="3.5" fill={theme.blob1} />
        {/* Base */}
        <path d="M18 42 L46 42 L42 56 L22 56 Z" fill={theme.cap} stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (itemId === 'future-notepad') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        <rect x="14" y="10" width="34" height="44" rx="5" fill="#FEF08A" stroke="#292524" strokeWidth="2.6" />
        {/* Spiral Rings */}
        <line x1="20" y1="7" x2="20" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        <line x1="31" y1="7" x2="31" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="7" x2="42" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        {/* Ruled lines */}
        <line x1="20" y1="24" x2="42" y2="24" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="32" x2="40" y2="32" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="40" x2="35" y2="40" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        {/* Tiny Pencil */}
        <path d="M40 46 L52 30 L56 33 L44 49 L38 51 Z" fill="#FB923C" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    );
  }

  if (itemId === 'cozy-blanket') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        <rect x="10" y="16" width="44" height="34" rx="8" fill="#BAE6FD" stroke="#292524" strokeWidth="2.6" />
        {/* Patchwork quilt squares */}
        <rect x="10" y="16" width="22" height="17" rx="4" fill="#FBCFE8" stroke="#292524" strokeWidth="2" />
        <rect x="32" y="33" width="22" height="17" rx="4" fill="#FEF08A" stroke="#292524" strokeWidth="2" />
        <path d="M21 21 L22.5 24.5 L26 25 L23.2 27.5 L24 31 L21 29 L18 31 L18.8 27.5 L16 25 L19.5 24.5 Z" fill="#FFFFFF" stroke="#292524" strokeWidth="1.2" />
        <circle cx="43" cy="41" r="4" fill="#F59E0B" stroke="#292524" strokeWidth="1.5" />
      </svg>
    );
  }

  // Crystal Wind Chime
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
      <path d="M12 16 Q32 10 52 16" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
      <line x1="20" y1="16" x2="20" y2="34" stroke="#292524" strokeWidth="2" />
      <line x1="32" y1="14" x2="32" y2="40" stroke="#292524" strokeWidth="2" />
      <line x1="44" y1="16" x2="44" y2="32" stroke="#292524" strokeWidth="2" />
      <polygon points="20,30 25,38 20,46 15,38" fill="#38BDF8" stroke="#292524" strokeWidth="2" />
      <polygon points="32,36 38,45 32,54 26,45" fill="#C084FC" stroke="#292524" strokeWidth="2" />
      <polygon points="44,28 49,36 44,44 39,36" fill="#34D399" stroke="#292524" strokeWidth="2" />
    </svg>
  );
}

export default function CelebrationTraderModal({
  profile,
  foodPacks = 0,
  coins = 0,
  unlockedAccessories = [],
  unlockedAbilities = [],
  unlockedNestItems = [],
  skipsLeft = 0,
  skipsEarnedTotal = 0,
  onTradeOffer,
  onClose,
}) {
  const [message, setMessage] = useState(null);

  const handleBuy = (offer, payWith) => {
    if (offer.kind === 'accessory' && unlockedAccessories.includes(offer.itemId)) return;
    if (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId)) return;
    if (offer.kind === 'nest-item' && unlockedNestItems.includes(offer.itemId)) return;
    if (offer.kind === 'skip' && skipsEarnedTotal >= MAX_SKIPS_PER_GAME) {
      soundEngine.playGentleOops();
      setMessage({
        type: 'coach',
        text: `You already got all ${MAX_SKIPS_PER_GAME} Skip Feathers allowed for this game!`,
      });
      return;
    }

    if (payWith === 'food' && foodPacks < offer.foodCost) {
      soundEngine.playGentleOops();
      setMessage({
        type: 'coach',
        text: `You need ${offer.foodCost} Food Packs (you have ${foodPacks}). Try Acorn Coins or earn more Food Packs!`,
      });
      return;
    }

    if (payWith === 'coins' && coins < offer.coinCost) {
      soundEngine.playGentleOops();
      setMessage({
        type: 'coach',
        text: `You need ${offer.coinCost} Acorn Coins (you have ${coins}).`,
      });
      return;
    }

    soundEngine.playChirp();
    soundEngine.playCoin();
    soundEngine.playSuccess();
    onTradeOffer({ offer, payWith });

    setMessage({
      type: 'success',
      text:
        offer.kind === 'nest-item'
          ? `AWESOME! ${offer.name} is now in your Backpack Cozy Nest — go try it out!`
          : offer.kind === 'accessory'
            ? `WOOHOO! Pipwick fitted your Bushtit with the ${offer.name}!`
            : offer.kind === 'ability'
              ? `POWER UP! ${offer.name} is now active forever!`
              : `Got +1 Skip Feather! (${skipsLeft + 1} ready to use, ${skipsEarnedTotal + 1}/${MAX_SKIPS_PER_GAME} max this game)`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pipwick Celebration Trader"
    >
      <div className="my-auto w-full max-w-3xl bg-amber-50 rounded-3xl border-[3px] border-stone-900 shadow-[8px_8px_0px_#292524] overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-200 via-amber-200 to-rose-200 border-b-[3px] border-stone-900 px-5 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <BushtitAvatar
              plumageId="sunlit-oat"
              gearId="scarf"
              energy={120}
              size={64}
              mood="excited"
            />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-purple-900">
                CELEBRATION VISITOR!
              </p>
              <h2 className="font-display text-2xl font-bold text-stone-900 leading-tight">
                Pipwick’s Celebration Wagon
              </h2>
              <p className="text-sm font-bold text-stone-700">
                Trade Food Packs for Lava Lamps, Tip Notepads, Blankets, Accessories, Abilities &amp; Skips!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-sm font-extrabold">
            <span className="bg-white border-2 border-stone-900 rounded-full px-3 py-1">
              🌾 Food Packs: {foodPacks}
            </span>
            <span className="bg-amber-200 border-2 border-stone-900 rounded-full px-3 py-1 inline-flex items-center gap-1">
              <Coins className="w-4 h-4" /> {coins}
            </span>
            <span className="bg-emerald-200 border-2 border-stone-900 rounded-full px-3 py-1 inline-flex items-center gap-1">
              <Feather className="w-4 h-4" /> Skips: {skipsLeft} ({skipsEarnedTotal}/3)
            </span>
          </div>
        </div>

        {/* Trader Catalog */}
        <div className="overflow-y-auto p-5 space-y-4 bg-stone-100">
          {message && (
            <div
              className={`rounded-2xl border-2 border-stone-900 p-3.5 text-base font-bold flex items-start gap-2 shadow-[3px_3px_0px_#292524] ${
                message.type === 'success' ? 'bg-emerald-200' : 'bg-amber-100'
              }`}
            >
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{message.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {CELEBRATION_TRADER_OFFERS.map((offer) => {
              const owned =
                (offer.kind === 'accessory' && unlockedAccessories.includes(offer.itemId)) ||
                (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId)) ||
                (offer.kind === 'nest-item' && unlockedNestItems.includes(offer.itemId));
              const skipsMaxed =
                offer.kind === 'skip' && skipsEarnedTotal >= MAX_SKIPS_PER_GAME;

              return (
                <div
                  key={offer.id}
                  className={`rounded-2xl border-2 border-stone-900 p-4 shadow-[3px_3px_0px_#292524] flex flex-col justify-between gap-3 ${
                    owned || skipsMaxed ? 'bg-stone-200/80 opacity-85' : offer.bg
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {offer.kind === 'accessory' ? (
                      <BushtitAvatar
                        plumageId={profile?.plumage || 'classic-grey'}
                        gearId={offer.itemId}
                        size={58}
                      />
                    ) : offer.kind === 'nest-item' ? (
                      <div className="w-14 h-14 rounded-2xl bg-white border-2 border-stone-900 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#292524]">
                        <NestItemArt itemId={offer.itemId} size={48} />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-white border-2 border-stone-900 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#292524]">
                        {offer.kind === 'skip' ? (
                          <Feather className="w-7 h-7 text-emerald-700" />
                        ) : (
                          <Zap className="w-7 h-7 text-amber-600" />
                        )}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-xs font-extrabold bg-white border border-stone-800 rounded-full px-2.5 py-0.5 mb-1">
                        {offer.badge}
                      </span>
                      <h3 className="font-display text-lg font-bold text-stone-900 leading-tight">
                        {offer.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-stone-700 mt-0.5">
                        {offer.detail}
                      </p>
                    </div>
                  </div>

                  {owned ? (
                    <div className="bg-emerald-200 border-2 border-stone-900 rounded-xl py-2 px-3 text-center text-sm font-extrabold inline-flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Owned!
                    </div>
                  ) : skipsMaxed ? (
                    <div className="bg-stone-300 border-2 border-stone-800 rounded-xl py-2 px-3 text-center text-sm font-extrabold text-stone-700">
                      Max 3 Skips Reached!
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleBuy(offer, 'food')}
                        className="webtoon-btn flex-1 bg-amber-300 hover:bg-amber-200 text-stone-900 font-display font-bold text-sm py-2 px-3 rounded-xl cursor-pointer"
                      >
                        🌾 {offer.foodCost} Food Packs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBuy(offer, 'coins')}
                        className="webtoon-btn bg-white hover:bg-amber-50 text-stone-900 font-display font-bold text-sm py-2 px-3 rounded-xl cursor-pointer"
                      >
                        🪙 {offer.coinCost} Coins
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-amber-50 border-t-[3px] border-stone-900 px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <span className="text-sm font-bold text-stone-600 inline-flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4" /> Special items appear in your Backpack Cozy Nest!
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="webtoon-btn bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-lg px-7 py-2.5 rounded-2xl cursor-pointer"
          >
            Done Trading!
          </button>
        </div>
      </div>
    </div>
  );
}
