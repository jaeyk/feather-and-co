import React, { useState, useEffect } from 'react';
import {
  Store,
  Coins,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  ArrowLeftRight,
  Lock,
  Divide,
  Feather,
} from 'lucide-react';
import { AllyAvatar } from './BirdAvatars';
import { BushtitAvatar } from './BushtitCreator';
import { BUSHTIT_TRADERS, DIVISION_QUESTS } from '../data/progressionData';
import { soundEngine } from '../utils/soundEngine';

export default function SocraticMarket({
  levelData,
  coins = 0,
  craftedJewelry = [],
  producePantry = [],
  completedThisLevel,
  skipsLeft = 0,
  onUseSkip,
  onComplete,
  onBushtitTrade,
}) {
  const chapterQuest = levelData.marketQuest;
  const [marketTab, setMarketTab] = useState('orders');
  const [divisionIndex, setDivisionIndex] = useState(null);
  const [answerInput, setAnswerInput] = useState('');
  const [revealedSteps, setRevealedSteps] = useState(0);
  const [revealedHints, setRevealedHints] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [tradeFeedback, setTradeFeedback] = useState(null);

  useEffect(() => {
    setDivisionIndex(null);
    setAnswerInput('');
    setRevealedSteps(0);
    setRevealedHints({});
    setFeedback(null);
    setTradeFeedback(null);
  }, [levelData.level]);

  if (!chapterQuest) return null;

  const isDivisionMode = divisionIndex !== null;
  const quest = isDivisionMode
    ? DIVISION_QUESTS[divisionIndex % DIVISION_QUESTS.length]
    : chapterQuest;

  const resetOrderView = () => {
    setAnswerInput('');
    setRevealedSteps(0);
    setRevealedHints({});
    setFeedback(null);
  };

  const handleOpenDivisionOrder = () => {
    soundEngine.playHint();
    setMarketTab('orders');
    setDivisionIndex((prev) => (prev === null ? 0 : (prev + 1) % DIVISION_QUESTS.length));
    resetOrderView();
  };

  const handleBackToChapterOrder = () => {
    soundEngine.playClick();
    setDivisionIndex(null);
    resetOrderView();
  };

  const totalSteps = quest.socraticSteps.length;
  const isNightMarket = levelData.level >= 4;

  const handleRevealNextStep = () => {
    if (revealedSteps < totalSteps) {
      soundEngine.playHint();
      setRevealedSteps((prev) => prev + 1);
    }
  };

  const toggleStepHint = (idx) => {
    soundEngine.playClick();
    setRevealedHints((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = answerInput.trim();
    if (!cleaned) {
      soundEngine.playGentleOops();
      setFeedback({ type: 'coach', text: 'Type your Acorn Coin answer first!' });
      return;
    }

    const numericValue = Number(cleaned);
    if (Number.isNaN(numericValue)) {
      soundEngine.playGentleOops();
      setFeedback({ type: 'coach', text: 'Type a number like 7 or 42.' });
      return;
    }

    if (numericValue === quest.answer) {
      soundEngine.playCoin();
      soundEngine.playSuccess();
      const isBonus = !isDivisionMode && completedThisLevel;
      setFeedback({
        type: 'success',
        text: isDivisionMode
          ? `KA-CHING! Great dividing! ${quest.answer} ${quest.unit} is right! (+${quest.rewardXp} XP, +${quest.rewardCoins} Coins)`
          : isBonus
            ? `KA-CHING! Bonus order complete! +15 Acorn Coins!`
            : `KA-CHING! ${quest.answer} ${quest.unit} is right! You earned ${quest.rewardItem}! (+${quest.rewardXp} XP, +${quest.rewardCoins} Coins)`,
      });
      onComplete({
        xp: isBonus ? 0 : quest.rewardXp,
        coins: isBonus ? 15 : quest.rewardCoins,
        item: isBonus ? null : quest.rewardItem,
      });
      return;
    }

    soundEngine.playGentleOops();
    setFeedback({
      type: 'coach',
      text:
        revealedSteps < totalSteps
          ? `Not quite ${numericValue}! Tap "Ask Crew for Step ${revealedSteps + 1}" for a clue.`
          : `Not quite ${numericValue}! Peek at the Crew Clues and try again!`,
    });
  };

  const handleTradeWithBushtit = (trader, mode) => {
    if (mode === 'coins' && coins < trader.coinCost) {
      soundEngine.playGentleOops();
      setTradeFeedback({
        type: 'coach',
        text: `You need ${trader.coinCost} Acorn Coins (you have ${coins}).`,
      });
      return;
    }
    if (mode === 'jewel' && craftedJewelry.length === 0) {
      soundEngine.playGentleOops();
      setTradeFeedback({
        type: 'coach',
        text: 'Craft a jewel in the Quarry or Lab first to swap jewels!',
      });
      return;
    }
    if (mode === 'produce' && producePantry.length === 0) {
      soundEngine.playGentleOops();
      setTradeFeedback({
        type: 'coach',
        text: 'Earn produce from the Quarry, Lab, or Toby first!',
      });
      return;
    }

    soundEngine.playChirp();
    soundEngine.playCoin();
    const netCoins = mode === 'coins' ? trader.coinProfit - trader.coinCost : trader.coinProfit;
    onBushtitTrade({
      trader,
      mode,
      coinDelta: netCoins,
      xpReward: trader.xpReward,
      produceGained: trader.receiveProduce,
      jewelGained: trader.receiveJewel,
    });

    setTradeFeedback({
      type: 'success',
      text: `CHIRP-DEAL! Traded with ${trader.name} for ${trader.receiveProduce} + ${trader.receiveJewel} (+${netCoins} Coins, +${trader.xpReward} XP)!`,
    });
  };

  return (
    <div className="space-y-5">
      {/* Focused Sub-Tabs so kids do one thing at a time without clutter */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setMarketTab('orders');
            setDivisionIndex(null);
            resetOrderView();
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${
            marketTab === 'orders' && !isDivisionMode
              ? 'bg-rose-300 text-stone-900'
              : 'bg-white text-stone-700'
          }`}
        >
          <Store className="w-5 h-5" />
          Shop Orders
          {completedThisLevel && <CheckCircle2 className="w-5 h-5 text-emerald-800" />}
        </button>
        <button
          type="button"
          onClick={handleOpenDivisionOrder}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${
            marketTab === 'orders' && isDivisionMode
              ? 'bg-sky-300 text-stone-900'
              : 'bg-white text-stone-700'
          }`}
        >
          <Divide className="w-5 h-5" />
          {isDivisionMode ? 'Next Creative Quest!' : 'Creative Math Quests (Algebra, Geometry, ÷)'}
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setMarketTab('trade');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${
            marketTab === 'trade' ? 'bg-emerald-300 text-stone-900' : 'bg-white text-stone-700'
          }`}
        >
          <ArrowLeftRight className="w-5 h-5" />
          Trade with Bushtits
        </button>
      </div>

      {marketTab === 'orders' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clean Big Story Problem & Answer Box */}
          <div className="lg:col-span-7 webtoon-card bg-white rounded-3xl overflow-hidden">
            <div
              className={`border-b-2 border-stone-800 px-5 py-4 flex flex-wrap items-center justify-between gap-2 ${
                isNightMarket
                  ? 'bg-gradient-to-r from-indigo-200 via-purple-200 to-amber-200'
                  : 'bg-gradient-to-r from-rose-200 via-amber-200 to-orange-200'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {quest.title}
                </h3>
                {quest.skillTag && (
                  <span className="bg-amber-300 border-2 border-stone-800 rounded-full px-3 py-0.5 text-xs font-extrabold text-stone-900">
                    {quest.skillTag}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isDivisionMode && (
                  <button
                    type="button"
                    onClick={handleBackToChapterOrder}
                    className="webtoon-btn bg-white hover:bg-stone-100 rounded-full px-3 py-1 text-xs font-extrabold text-stone-800 cursor-pointer"
                  >
                    Chapter Order
                  </button>
                )}
                <span className="bg-white border-2 border-stone-800 rounded-full px-3.5 py-1 text-sm font-extrabold text-amber-800">
                  +{quest.rewardCoins} Coins • +{quest.rewardXp} XP
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row items-start gap-4 bg-amber-50 border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524]">
                <AllyAvatar speaker={quest.customer} size={78} />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-lg text-stone-900 mb-1">
                    {quest.customer}
                  </p>
                  <p className="text-lg font-bold text-stone-800 leading-relaxed">
                    {quest.story}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <label
                  htmlFor="market-answer"
                  className="block text-base font-extrabold text-stone-800"
                >
                  Your Answer ({quest.unit}):
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="market-answer"
                    type="number"
                    inputMode="numeric"
                    value={answerInput}
                    onChange={(e) => {
                      setAnswerInput(e.target.value);
                      setFeedback(null);
                    }}
                    placeholder="Type number..."
                    className="flex-1 bg-white rounded-2xl border-2 border-stone-800 px-5 py-3.5 font-display text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                  <button
                    type="submit"
                    className="webtoon-btn bg-rose-400 hover:bg-rose-300 text-stone-900 font-display font-bold text-xl px-7 py-3.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Coins className="w-6 h-6" />
                    Ring Up!
                  </button>
                  {!isDivisionMode && !completedThisLevel && skipsLeft > 0 && onUseSkip && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playChirp();
                        soundEngine.playSuccess();
                        onUseSkip({
                          xp: chapterQuest.rewardXp,
                          coins: chapterQuest.rewardCoins,
                          item: chapterQuest.rewardItem,
                        });
                      }}
                      className="webtoon-btn bg-emerald-200 hover:bg-emerald-100 text-stone-900 font-display font-bold text-base px-4 py-3.5 rounded-2xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Feather className="w-5 h-5" /> Skip ({skipsLeft})
                    </button>
                  )}
                </div>
              </form>

              {feedback && (
                <div
                  className={`rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${
                    feedback.type === 'success'
                      ? 'bg-emerald-200 text-stone-900'
                      : 'bg-amber-100 text-stone-800'
                  }`}
                >
                  <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
                  <span>{feedback.text}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: One-at-a-Time Crew Hints */}
          <div className="lg:col-span-5 webtoon-card bg-amber-50 rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-xl font-bold text-stone-900">
                Bird Crew Hints
              </h4>
              <span className="text-sm font-extrabold bg-white border-2 border-stone-800 rounded-xl px-3 py-1 text-stone-700">
                {revealedSteps} / {totalSteps}
              </span>
            </div>

            <div className="space-y-3">
              {quest.socraticSteps.slice(0, revealedSteps).map((step, idx) => {
                const isHintShown = Boolean(revealedHints[idx]);
                return (
                  <div
                    key={idx}
                    className="animate-comic-reveal bg-white rounded-2xl border-2 border-stone-800 p-4 shadow-[3px_3px_0px_#292524]"
                  >
                    <div className="flex items-start gap-3">
                      <AllyAvatar speaker={step.speaker} size={52} />
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-bold text-sm text-amber-800">
                          Step {idx + 1} • {step.speaker}
                        </p>
                        <p className="text-base font-bold text-stone-900 leading-snug mt-0.5">
                          “{step.prompt}”
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleStepHint(idx)}
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800 hover:text-amber-950 underline decoration-2 underline-offset-2 cursor-pointer"
                        >
                          {isHintShown ? (
                            <>
                              <EyeOff className="w-4 h-4" /> Hide Clue
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4" /> Show Clue
                            </>
                          )}
                        </button>

                        {isHintShown && (
                          <div className="mt-2 bg-yellow-100 border-2 border-stone-800 rounded-xl p-3 text-base font-bold text-stone-900">
                            {step.hint}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {revealedSteps < totalSteps && (
              <button
                type="button"
                onClick={handleRevealNextStep}
                className="webtoon-btn w-full bg-amber-300 hover:bg-amber-200 text-stone-900 font-display font-bold text-lg py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <HelpCircle className="w-5 h-5" />
                Ask Crew for Step {revealedSteps + 1}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Bushtit-to-Bushtit Produce & Jewel Trading Tab */
        <div className="webtoon-card bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-50 rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="font-display text-2xl font-bold text-stone-900">
              Trade Jewels &amp; Produce with Bushtits
            </h4>
            <div className="flex flex-wrap gap-2 text-base font-extrabold">
              <span className="bg-white border-2 border-stone-800 rounded-full px-3.5 py-1">
                ✦ Jewels: {craftedJewelry.length}
              </span>
              <span className="bg-white border-2 border-stone-800 rounded-full px-3.5 py-1">
                ✿ Produce: {producePantry.length}
              </span>
            </div>
          </div>

          {tradeFeedback && (
            <div
              className={`rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${
                tradeFeedback.type === 'success'
                  ? 'bg-emerald-200 text-stone-900'
                  : 'bg-amber-100 text-stone-800'
              }`}
            >
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
              <span>{tradeFeedback.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BUSHTIT_TRADERS.map((trader) => {
              const isUnlocked = levelData.level >= trader.unlockLevel;
              return (
                <div
                  key={trader.id}
                  className={`rounded-2xl border-2 border-stone-800 p-4 shadow-[3px_3px_0px_#292524] flex flex-col justify-between gap-3 ${
                    isUnlocked ? 'bg-white' : 'bg-stone-200/80 opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <BushtitAvatar
                      plumageId={trader.plumage}
                      gearId={trader.gear}
                      size={76}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <h5 className="font-display font-bold text-lg text-stone-900">
                          {trader.name}
                        </h5>
                        {!isUnlocked && (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold bg-stone-300 border border-stone-800 rounded-full px-2.5 py-0.5">
                            <Lock className="w-3.5 h-3.5" /> Lv.{trader.unlockLevel}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-extrabold text-amber-800">
                        {trader.specialty}
                      </p>
                      {isUnlocked && (
                        <div className="flex flex-wrap gap-1.5 mt-2 text-sm font-extrabold">
                          <span className="bg-emerald-100 border border-stone-800 rounded-lg px-2.5 py-0.5">
                            ✿ {trader.receiveProduce}
                          </span>
                          <span className="bg-sky-100 border border-stone-800 rounded-lg px-2.5 py-0.5">
                            ✦ {trader.receiveJewel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {isUnlocked && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-dashed border-stone-200">
                      <button
                        type="button"
                        onClick={() =>
                          handleTradeWithBushtit(
                            trader,
                            trader.giveType === 'jewel-or-coins' ? 'jewel' : 'produce'
                          )
                        }
                        className="webtoon-btn flex-1 bg-amber-300 hover:bg-amber-200 text-stone-900 font-display font-bold text-base py-2.5 px-3 rounded-xl cursor-pointer"
                      >
                        Swap 1 {trader.giveType === 'jewel-or-coins' ? 'Jewel' : 'Produce'} (+
                        {trader.coinProfit})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTradeWithBushtit(trader, 'coins')}
                        className="webtoon-btn bg-emerald-300 hover:bg-emerald-200 text-stone-900 font-display font-bold text-base py-2.5 px-3.5 rounded-xl cursor-pointer"
                      >
                        {trader.coinCost} → {trader.coinProfit} Coins
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
