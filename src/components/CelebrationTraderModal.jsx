import React, { useState } from 'react';
import { Sparkles, Coins, CheckCircle2, Feather, Zap, ChevronDown } from 'lucide-react';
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
  if (itemId === 'snow-globe') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        {/* Glass snow globe sphere */}
        <circle cx="32" cy="28" r="20" fill="#E0F2FE" stroke="#292524" strokeWidth="2.5" />
        {/* Tiny evergreen pine tree inside */}
        <polygon points="32,14 21,34 43,34" fill="#16A34A" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="29" cy="26" r="2" fill="#EF4444" />
        <circle cx="35" cy="29" r="2" fill="#FACC15" />
        {/* Floating white snowflakes */}
        <circle cx="22" cy="20" r="2.2" fill="#FFFFFF" className="animate-float-germ" />
        <circle cx="42" cy="22" r="2.2" fill="#FFFFFF" className="animate-float-germ" style={{ animationDelay: '0.5s' }} />
        <circle cx="26" cy="14" r="1.8" fill="#FFFFFF" />
        {/* Snowy floor */}
        <path d="M15 37 Q32 33 49 37 L46 43 L18 43 Z" fill="#FFFFFF" stroke="#292524" strokeWidth="2" />
        {/* Festive Red-and-White Striped Base */}
        <path d="M16 42 L48 42 L51 54 L13 54 Z" fill="#EF4444" stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="25" y1="42" x2="23" y2="54" stroke="#FFFFFF" strokeWidth="3.5" />
        <line x1="39" y1="42" x2="41" y2="54" stroke="#FFFFFF" strokeWidth="3.5" />
      </svg>
    );
  }

  if (itemId === 'holiday-cocoa') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        {/* Candy Cane sticking out */}
        <path d="M38 22 L43 10 Q46 5 51 9 Q53 12 49 15" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M38 22 L43 10 Q46 5 51 9" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
        {/* Mug Handle */}
        <path d="M44 26 C54 26 54 44 44 44" fill="none" stroke="#EF4444" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M44 26 C54 26 54 44 44 44" fill="none" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
        {/* Red-and-White Striped Cocoa Mug */}
        <rect x="14" y="20" width="32" height="32" rx="7" fill="#EF4444" stroke="#292524" strokeWidth="2.5" />
        <rect x="14" y="30" width="32" height="8" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
        {/* Fluffy white marshmallows on top */}
        <circle cx="24" cy="20" r="5" fill="#FFFFFF" stroke="#292524" strokeWidth="2" />
        <circle cx="33" cy="19" r="5.5" fill="#FFFFFF" stroke="#292524" strokeWidth="2" />
        {/* Green holly leaf & berry */}
        <ellipse cx="26" cy="34" rx="5" ry="2.5" transform="rotate(-18 26 34)" fill="#16A34A" stroke="#292524" strokeWidth="1.3" />
        <ellipse cx="34" cy="34" rx="5" ry="2.5" transform="rotate(18 34 34)" fill="#16A34A" stroke="#292524" strokeWidth="1.3" />
        <circle cx="30" cy="34" r="2.6" fill="#DC2626" stroke="#292524" strokeWidth="1.2" />
      </svg>
    );
  }

  if (itemId === 'holiday-garland') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        {/* Lush Evergreen Wreath Ring */}
        <circle cx="32" cy="34" r="18" fill="none" stroke="#15803D" strokeWidth="11" />
        <circle cx="32" cy="34" r="23" fill="none" stroke="#292524" strokeWidth="2.2" />
        <circle cx="32" cy="34" r="12.5" fill="none" stroke="#292524" strokeWidth="2.2" />
        {/* Red & White Holly Berries around wreath */}
        <circle cx="16" cy="30" r="3.2" fill="#EF4444" stroke="#292524" strokeWidth="1.3" />
        <circle cx="48" cy="30" r="3.2" fill="#FFFFFF" stroke="#292524" strokeWidth="1.3" />
        <circle cx="22" cy="48" r="3.2" fill="#FFFFFF" stroke="#292524" strokeWidth="1.3" />
        <circle cx="42" cy="48" r="3.2" fill="#EF4444" stroke="#292524" strokeWidth="1.3" />
        {/* Big Festive Red Bow at Top */}
        <polygon points="32,16 19,8 19,22" fill="#EF4444" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="32,16 45,8 45,22" fill="#EF4444" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="32" cy="16" r="4" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
      </svg>
    );
  }

  if (itemId === 'lava-lamp') {
    const theme = LAVA_LAMP_THEMES[lavaThemeIndex % LAVA_LAMP_THEMES.length];
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        <path d="M25 8 L39 8 L41 16 L23 16 Z" fill={theme.cap} stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M23 16 L41 16 L46 42 L18 42 Z" fill={theme.glass} stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="30" cy="24" r="5" fill={theme.blob1} className="animate-float-germ" />
        <ellipse cx="35" cy="34" rx="6.5" ry="4.5" fill={theme.blob2} className="animate-float-germ" style={{ animationDelay: '0.7s' }} />
        <circle cx="25" cy="37" r="3.5" fill={theme.blob1} />
        <path d="M18 42 L46 42 L42 56 L22 56 Z" fill={theme.cap} stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (itemId === 'future-notepad') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        <rect x="14" y="10" width="34" height="44" rx="5" fill="#FEF08A" stroke="#292524" strokeWidth="2.6" />
        <line x1="20" y1="7" x2="20" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        <line x1="31" y1="7" x2="31" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="7" x2="42" y2="14" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="24" x2="42" y2="24" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="32" x2="40" y2="32" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="40" x2="35" y2="40" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M40 46 L52 30 L56 33 L44 49 L38 51 Z" fill="#FB923C" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    );
  }

  if (itemId === 'cozy-blanket') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
        <rect x="10" y="16" width="44" height="34" rx="8" fill="#BAE6FD" stroke="#292524" strokeWidth="2.6" />
        <rect x="10" y="16" width="22" height="17" rx="4" fill="#FBCFE8" stroke="#292524" strokeWidth="2" />
        <rect x="32" y="33" width="22" height="17" rx="4" fill="#FEF08A" stroke="#292524" strokeWidth="2" />
        <path d="M21 21 L22.5 24.5 L26 25 L23.2 27.5 L24 31 L21 29 L18 31 L18.8 27.5 L16 25 L19.5 24.5 Z" fill="#FFFFFF" stroke="#292524" strokeWidth="1.2" />
        <circle cx="43" cy="41" r="4" fill="#F59E0B" stroke="#292524" strokeWidth="1.5" />
      </svg>
    );
  }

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
  const [message, setMessage] = useState(
    '“Welcome to my table! Scroll down to inspect all my treasures and tap a floating price to trade!”'
  );
  const [messageTone, setMessageTone] = useState('info');

  const handleBuy = (offer, payWith) => {
    if (offer.kind === 'accessory' && unlockedAccessories.includes(offer.itemId)) return;
    if (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId)) return;
    if (offer.kind === 'nest-item' && unlockedNestItems.includes(offer.itemId)) return;
    if (offer.kind === 'skip' && skipsEarnedTotal >= MAX_SKIPS_PER_GAME) {
      soundEngine.playGentleOops();
      setMessageTone('coach');
      setMessage(`“Hoo-hoo! You already collected all ${MAX_SKIPS_PER_GAME} Skip Feathers allowed for this game!”`);
      return;
    }

    if (payWith === 'food' && foodPacks < offer.foodCost) {
      soundEngine.playGentleOops();
      setMessageTone('coach');
      setMessage(`“You need ${offer.foodCost} Food Packs for that (you have ${foodPacks})—try Acorn Coins or earn more Food Packs!”`);
      return;
    }

    if (payWith === 'coins' && coins < offer.coinCost) {
      soundEngine.playGentleOops();
      setMessageTone('coach');
      setMessage(`“You need ${offer.coinCost} Acorn Coins for that (you have ${coins})!”`);
      return;
    }

    soundEngine.playChirp();
    soundEngine.playCoin();
    soundEngine.playSuccess();
    onTradeOffer({ offer, payWith });
    setMessageTone('success');

    setMessage(
      offer.kind === 'nest-item'
        ? `“Sold!! Your ${offer.name} is waiting in your Backpack Cozy Nest!”`
        : offer.kind === 'accessory'
          ? `“Looking snazzy!! Pipwick fitted your Bushtit with the ${offer.name}!”`
          : offer.kind === 'ability'
            ? `“POWER UP!! ${offer.name} is now active forever!”`
            : `“Here’s +1 Skip Feather! (${skipsLeft + 1} ready • ${skipsEarnedTotal + 1}/${MAX_SKIPS_PER_GAME} max this game)”`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/75 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pipwick Celebration Trader Stall"
    >
      <div className="my-auto w-full max-w-4xl bg-amber-50 rounded-3xl border-[3px] border-stone-900 shadow-[8px_8px_0px_#292524] overflow-hidden max-h-[93vh] flex flex-col">
        {/* === TOP STALL CANOPY & BIG PIPWICK BEHIND THE WOODEN TABLE === */}
        <div className="shrink-0 relative bg-gradient-to-b from-indigo-900 via-purple-800 to-amber-900/90 border-b-[4px] border-stone-900 overflow-hidden">
          {/* Festive Striped Market Awning */}
          <div className="h-6 w-full flex border-b-2 border-stone-900">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 border-r border-stone-900/40 ${
                  i % 2 === 0 ? 'bg-rose-400' : 'bg-amber-100'
                }`}
              />
            ))}
          </div>

          {/* Twinkling Market Lanterns */}
          <div className="pointer-events-none absolute top-7 left-5 w-4 h-4 rounded-full bg-yellow-300 border-2 border-stone-900 shadow-[0_0_12px_#fde047]" />
          <div className="pointer-events-none absolute top-9 left-20 w-3.5 h-3.5 rounded-full bg-fuchsia-300 border-2 border-stone-900 shadow-[0_0_10px_#f0abfc]" />
          <div className="pointer-events-none absolute top-7 right-5 w-4 h-4 rounded-full bg-yellow-300 border-2 border-stone-900 shadow-[0_0_12px_#fde047]" />
          <div className="pointer-events-none absolute top-9 right-20 w-3.5 h-3.5 rounded-full bg-cyan-300 border-2 border-stone-900 shadow-[0_0_10px_#67e8f9]" />

          {/* Big Pipwick standing behind the counter + Speech Bubble + Purse Counters */}
          <div className="px-4 sm:px-6 pt-3 pb-0 flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Big Trader Portrait behind the table! */}
            <div className="flex items-end gap-4">
              <div className="-mb-3 animate-gentle-bob drop-shadow-[0_4px_0px_#292524]">
                <BushtitAvatar
                  plumageId="sunlit-oat"
                  gearId="scarf"
                  energy={140}
                  size={132}
                  mood="excited"
                />
              </div>
              <div className="pb-3 max-w-md">
                <span className="inline-block bg-amber-300 border-2 border-stone-900 rounded-full px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-stone-900 mb-1.5">
                  Pipwick’s Celebration Table
                </span>
                <div
                  className={`rounded-2xl border-2 border-stone-900 px-3.5 py-2.5 text-sm sm:text-base font-bold text-stone-900 shadow-[3px_3px_0px_#292524] ${
                    messageTone === 'success'
                      ? 'bg-emerald-200'
                      : messageTone === 'coach'
                        ? 'bg-amber-200'
                        : 'bg-white'
                  }`}
                >
                  {message}
                </div>
              </div>
            </div>

            {/* Player's Food Packs, Coins & Skips Purse */}
            <div className="pb-3 flex flex-wrap justify-center md:flex-col gap-1.5 text-sm font-extrabold shrink-0">
              <span className="bg-white border-2 border-stone-900 rounded-full px-3.5 py-1 shadow-[2px_2px_0px_#292524]">
                🌾 Food Packs: {foodPacks}
              </span>
              <span className="bg-amber-200 border-2 border-stone-900 rounded-full px-3.5 py-1 inline-flex items-center gap-1.5 shadow-[2px_2px_0px_#292524]">
                <Coins className="w-4 h-4 text-amber-800" /> {coins} Coins
              </span>
              <span className="bg-emerald-200 border-2 border-stone-900 rounded-full px-3.5 py-1 inline-flex items-center gap-1.5 shadow-[2px_2px_0px_#292524]">
                <Feather className="w-4 h-4 text-emerald-800" /> Skips: {skipsLeft} ({skipsEarnedTotal}/3)
              </span>
            </div>
          </div>

          {/* Front Wooden Table Rim right in front of Pipwick! */}
          <div className="relative z-10 h-5 bg-gradient-to-b from-amber-700 to-amber-800 border-t-[3px] border-stone-900 flex items-center justify-center">
            <span className="bg-amber-200 border-2 border-stone-900 rounded-full px-3 py-0 text-[11px] font-extrabold text-stone-900 inline-flex items-center gap-1">
              <ChevronDown className="w-3.5 h-3.5" /> Scroll Down the Table for All {CELEBRATION_TRADER_OFFERS.length} Items! <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* === LONG SCROLLABLE WOODEN MERCHANT TABLE SURFACE === */}
        <div
          className="overflow-y-auto flex-1 px-4 sm:px-6 py-6 space-y-6"
          style={{
            backgroundColor: '#D99B52',
            backgroundImage:
              'repeating-linear-gradient(180deg, rgba(120, 53, 15, 0.14) 0px, rgba(120, 53, 15, 0.14) 3px, transparent 3px, transparent 92px), linear-gradient(90deg, rgba(254, 243, 199, 0.25) 0%, rgba(254, 243, 199, 0.48) 50%, rgba(254, 243, 199, 0.25) 100%)',
          }}
        >
          {/* Decorative Stitched Table Runner Grid of Display Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
            {CELEBRATION_TRADER_OFFERS.map((offer, idx) => {
              const owned =
                (offer.kind === 'accessory' && unlockedAccessories.includes(offer.itemId)) ||
                (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId)) ||
                (offer.kind === 'nest-item' && unlockedNestItems.includes(offer.itemId));
              const skipsMaxed =
                offer.kind === 'skip' && skipsEarnedTotal >= MAX_SKIPS_PER_GAME;

              return (
                <div key={offer.id} className="flex flex-col items-center">
                  {/* Display Cloth Mat resting directly on the Wooden Table */}
                  <div
                    className={`relative w-full rounded-3xl border-[2.5px] border-stone-900 p-4 flex flex-col items-center text-center shadow-[0_6px_0px_rgba(69,26,3,0.45)] transition-transform ${
                      owned || skipsMaxed
                        ? 'bg-stone-200/90 opacity-85'
                        : `${offer.bg} hover:-translate-y-1`
                    }`}
                  >
                    {/* Small Corner Category Tag */}
                    <span className="self-start text-[11px] font-extrabold uppercase tracking-wide bg-white border border-stone-900 rounded-full px-2.5 py-0.5 text-stone-800">
                      {offer.badge}
                    </span>

                    {/* Big Item Display on Cozy Pedestal */}
                    <div className="my-2.5 w-20 h-20 rounded-full bg-white/90 border-2 border-stone-900 flex items-center justify-center shadow-inner">
                      {offer.kind === 'accessory' ? (
                        <BushtitAvatar
                          plumageId={profile?.plumage || 'classic-grey'}
                          gearId={offer.itemId}
                          eyeColorId={profile?.eyeColor || 'default'}
                          size={72}
                        />
                      ) : offer.kind === 'nest-item' ? (
                        <NestItemArt itemId={offer.itemId} size={62} />
                      ) : offer.kind === 'skip' ? (
                        <Feather className="w-10 h-10 text-emerald-700" />
                      ) : (
                        <Zap className="w-10 h-10 text-amber-600" />
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-stone-900 leading-tight">
                      {offer.name}
                    </h3>
                    <p className="text-xs font-bold text-stone-700 mt-1 leading-snug min-h-[2.4rem]">
                      {offer.detail}
                    </p>

                    {owned && (
                      <div className="absolute top-3 right-3 bg-emerald-300 border-2 border-stone-900 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900 inline-flex items-center gap-1 rotate-3 shadow-[2px_2px_0px_#292524]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Owned!
                      </div>
                    )}
                  </div>

                  {/* === FLOATING PRICE TAGS UNDERNEATH THE ITEM ON THE TABLE! === */}
                  <div
                    className="-mt-3.5 relative z-10 flex flex-wrap items-center justify-center gap-2 px-2 animate-gentle-bob"
                    style={{ animationDelay: `${(idx % 4) * 0.25}s` }}
                  >
                    {owned ? (
                      <span className="bg-emerald-200 border-2 border-stone-900 rounded-full px-4 py-1.5 text-xs font-extrabold text-stone-900 shadow-[3px_3px_0px_#292524] inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> On Your Bushtit / Nest!
                      </span>
                    ) : skipsMaxed ? (
                      <span className="bg-stone-300 border-2 border-stone-900 rounded-full px-4 py-1.5 text-xs font-extrabold text-stone-700 shadow-[3px_3px_0px_#292524]">
                        Max 3 Skips Used
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleBuy(offer, 'food')}
                          className="webtoon-btn bg-amber-300 hover:bg-amber-200 text-stone-900 font-display font-bold text-sm px-3.5 py-1.5 rounded-full cursor-pointer"
                        >
                          🌾 {offer.foodCost} Packs
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBuy(offer, 'coins')}
                          className="webtoon-btn bg-white hover:bg-amber-50 text-stone-900 font-display font-bold text-sm px-3.5 py-1.5 rounded-full cursor-pointer"
                        >
                          🪙 {offer.coinCost} Coins
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wooden Table Bottom Apron & Close Button */}
        <div className="bg-amber-900 border-t-[3px] border-stone-900 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-sm font-extrabold text-amber-100">
            Special items go straight into your Backpack Cozy Nest!
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="webtoon-btn bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-lg px-7 py-2 rounded-2xl cursor-pointer"
          >
            Leave Table
          </button>
        </div>
      </div>
    </div>
  );
}
