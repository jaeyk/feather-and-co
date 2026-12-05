import React, { useState } from 'react';
import { Sparkles, Coins, CheckCircle2, Feather, Zap, ShoppingBag } from 'lucide-react';
import { CELEBRATION_TRADER_OFFERS } from '../data/progressionData';
import { BushtitAvatar } from './BushtitCreator';
import { soundEngine } from '../utils/soundEngine';

const MAX_SKIPS_PER_GAME = 3;

export default function CelebrationTraderModal({
  profile,
  foodPacks = 0,
  coins = 0,
  unlockedAccessories = [],
  unlockedAbilities = [],
  skipsLeft = 0,
  skipsEarnedTotal = 0,
  onTradeOffer,
  onClose,
}) {
  const [message, setMessage] = useState(null);

  const handleBuy = (offer, payWith) => {
    if (offer.kind === 'accessory' && unlockedAccessories.includes(offer.itemId)) return;
    if (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId)) return;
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
        text: `You need ${offer.foodCost} Food Packs (you have ${foodPacks}). Try trading with Acorn Coins or earn more Food Packs!`,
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
        offer.kind === 'accessory'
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
                “Congrats on leveling up! Trade Food Packs for rare gear, abilities, or Skip Feathers!”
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
                (offer.kind === 'ability' && unlockedAbilities.includes(offer.itemId));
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
            <ShoppingBag className="w-4 h-4" /> Pipwick visits after every celebration!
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
