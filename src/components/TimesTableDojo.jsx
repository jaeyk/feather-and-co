import React, { useState, useMemo, useEffect } from 'react';
import {
  Sparkles,
  Lightbulb,
  Shuffle,
  ListOrdered,
  Star,
  CheckCircle2,
  Coins,
  RotateCcw,
  Snowflake,
} from 'lucide-react';
import { AllyAvatar } from './BirdAvatars';
import { BushtitAvatar } from './BushtitCreator';
import ReindeerTimesTables from './ReindeerTimesTables';
import { soundEngine } from '../utils/soundEngine';

function getBushtitSizeRank(growthCount) {
  if (growthCount <= 0) return { label: 'Tiny Sprout (4 in)', badgeBg: 'bg-stone-100' };
  if (growthCount <= 2) return { label: 'Chubby Chick (7 in)', badgeBg: 'bg-amber-100' };
  if (growthCount <= 4) return { label: 'Puffy Bushtit (1 ft)', badgeBg: 'bg-yellow-200' };
  if (growthCount <= 6) return { label: 'Fluffy Giant (3 ft)', badgeBg: 'bg-lime-200' };
  if (growthCount <= 8) return { label: 'Mega Bushtit! (6 ft)', badgeBg: 'bg-teal-200' };
  if (growthCount <= 10) return { label: 'Super-Sized! (12 ft)', badgeBg: 'bg-sky-200' };
  if (growthCount === 11) return { label: 'Colossal Bushtit! (20 ft)', badgeBg: 'bg-purple-200' };
  return {
    label: `GIGANTIC BUSHTIT!! (${20 + (growthCount - 11) * 5} ft)`,
    badgeBg: 'bg-fuchsia-300',
  };
}

const TABLE_CHOICES = [
  { id: 12, label: '12× (Focus!)', accent: 'bg-amber-300' },
  { id: 11, label: '11×', accent: 'bg-sky-200' },
  { id: 9, label: '9×', accent: 'bg-rose-200' },
  { id: 8, label: '8×', accent: 'bg-teal-200' },
  { id: 7, label: '7×', accent: 'bg-lime-200' },
  { id: 6, label: '6×', accent: 'bg-purple-200' },
];

const MULTIPLIERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function TimesTableDojo({
  profile,
  energy = 40,
  masteredFacts = {},
  onFactSolved,
  onReindeerSolved,
  initialMode = 'reindeer',
}) {
  const [activityMode, setActivityMode] = useState(initialMode);
  const [selectedTable, setSelectedTable] = useState(12);
  const [multiplier, setMultiplier] = useState(1);

  useEffect(() => {
    setActivityMode(initialMode);
  }, [initialMode]);
  const [isShuffle, setIsShuffle] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [showTrick, setShowTrick] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [streak, setStreak] = useState(0);
  const [growthCount, setGrowthCount] = useState(0);
  const [justGrew, setJustGrew] = useState(false);

  const factKey = `${selectedTable}x${multiplier}`;
  const correctAnswer = selectedTable * multiplier;

  // Starts tiny (74px) and grows larger with every correct answer up to a hilarious 250px giant!
  const bushtitPixelSize = Math.min(250, 74 + growthCount * 14);
  const sizeRank = getBushtitSizeRank(growthCount);

  const masteredInCurrentTable = useMemo(
    () => MULTIPLIERS.filter((m) => Boolean(masteredFacts[`${selectedTable}x${m}`])).length,
    [masteredFacts, selectedTable]
  );

  const pickNextMultiplier = (currentM, updatedMasteredSet) => {
    if (!isShuffle) {
      return currentM < 12 ? currentM + 1 : 1;
    }
    const unmastered = MULTIPLIERS.filter(
      (m) => m !== currentM && !updatedMasteredSet.has(`${selectedTable}x${m}`)
    );
    const pool = unmastered.length > 0 ? unmastered : MULTIPLIERS.filter((m) => m !== currentM);
    return pool[Math.floor(Math.random() * pool.length)] || 1;
  };

  const handleSelectTable = (tableNum) => {
    soundEngine.playClick();
    setSelectedTable(tableNum);
    setMultiplier(1);
    setAnswerInput('');
    setShowTrick(false);
    setFeedback(null);
  };

  const handleSelectMultiplier = (m) => {
    soundEngine.playClick();
    setMultiplier(m);
    setAnswerInput('');
    setShowTrick(false);
    setFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = answerInput.trim();
    if (!cleaned) {
      soundEngine.playGentleOops();
      setFeedback({ type: 'coach', text: 'Type your answer in the box first!' });
      return;
    }

    const num = Number(cleaned);
    if (Number.isNaN(num)) {
      soundEngine.playGentleOops();
      setFeedback({ type: 'coach', text: 'Type a number like 12, 24, or 36!' });
      return;
    }

    if (num === correctAnswer) {
      const wasAlreadyMastered = Boolean(masteredFacts[factKey]);
      const nextMasteredSet = new Set(Object.keys(masteredFacts).filter((k) => masteredFacts[k]));
      nextMasteredSet.add(factKey);

      const newTableCount = MULTIPLIERS.filter((m) =>
        nextMasteredSet.has(`${selectedTable}x${m}`)
      ).length;
      const justFinishedFullTable = !wasAlreadyMastered && newTableCount === 12;

      if (justFinishedFullTable) {
        soundEngine.playLevelUpCeremony();
      } else {
        soundEngine.playCoin();
        soundEngine.playChirp();
      }

      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setGrowthCount((g) => g + 1);
      setJustGrew(true);
      window.setTimeout(() => setJustGrew(false), 1200);

      onFactSolved({
        factKey,
        xp: justFinishedFullTable ? 60 : 10,
        coins: justFinishedFullTable ? 50 : 5,
        item: justFinishedFullTable ? `Golden ${selectedTable}× Ribbon` : null,
      });

      const nextM = pickNextMultiplier(multiplier, nextMasteredSet);
      setFeedback({
        type: 'success',
        text: justFinishedFullTable
          ? `AMAZING!! You mastered ALL of ${selectedTable}×1 to ${selectedTable}×12! (+60 XP, +50 Coins & Golden ${selectedTable}× Ribbon!)`
          : `YES! ${selectedTable} × ${multiplier} = ${correctAnswer}! (+10 XP, +5 Coins • Streak: ${nextStreak}!)`,
      });

      setMultiplier(nextM);
      setAnswerInput('');
      setShowTrick(false);
      return;
    }

    soundEngine.playGentleOops();
    setStreak(0);
    setFeedback({
      type: 'coach',
      text:
        selectedTable === 12
          ? `Not quite ${num}! Tap "Show 10 + 2 Trick" below to split 12 × ${multiplier} into (10 × ${multiplier}) + (2 × ${multiplier})!`
          : `Not quite ${num}! Tap "Show Trick" below for a friendly clue.`,
    });
  };

  // Helpful visual split trick (especially awesome for 12x = 10x + 2x!)
  const splitA = selectedTable >= 10 ? 10 : Math.floor(selectedTable / 2);
  const splitB = selectedTable - splitA;

  return (
    <div className="space-y-5">
      {/* Mode Switcher: Christmas Reindeer Times Tables Event vs 12x Growing Bushtit Dojo */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setActivityMode('reindeer');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${
            activityMode === 'reindeer'
              ? 'bg-red-300 text-stone-900'
              : 'bg-white text-stone-700 hover:bg-red-50'
          }`}
        >
          <Snowflake className="w-5 h-5 text-red-700" />
          🎄 Reindeer Times Tables (Christmas Event!)
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setActivityMode('dojo');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${
            activityMode === 'dojo'
              ? 'bg-amber-300 text-stone-900'
              : 'bg-white text-stone-700 hover:bg-amber-50'
          }`}
        >
          <Sparkles className="w-5 h-5 text-amber-800" />
          12× Growing Bushtit Dojo
        </button>
      </div>

      {activityMode === 'reindeer' ? (
        <ReindeerTimesTables
          profile={profile}
          energy={energy}
          onSolved={onReindeerSolved}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Main Interactive Times Table Practice Card */}
      <div className="lg:col-span-7 webtoon-card bg-white rounded-3xl overflow-hidden">
        {/* Table Picker Header */}
        <div className="bg-gradient-to-r from-amber-200 via-yellow-100 to-orange-200 border-b-2 border-stone-800 px-5 py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <AllyAvatar speaker="Professor Pippin" size={56} />
              <div>
                <h3 className="font-display text-2xl font-bold text-stone-900 leading-tight">
                  Times Tables Dojo
                </h3>
                <p className="text-sm font-extrabold text-amber-900">
                  Streak: {streak} • +10 XP &amp; +5 Coins each!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setIsShuffle((v) => !v);
              }}
              className={`webtoon-btn rounded-xl px-3.5 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                isShuffle ? 'bg-violet-200 text-stone-900' : 'bg-white text-stone-800'
              }`}
            >
              {isShuffle ? (
                <>
                  <Shuffle className="w-4 h-4" /> Shuffle On
                </>
              ) : (
                <>
                  <ListOrdered className="w-4 h-4" /> In Order (×1→×12)
                </>
              )}
            </button>
          </div>

          {/* Choose which multiplication table (12x is first & default!) */}
          <div className="flex flex-wrap gap-2">
            {TABLE_CHOICES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTable(t.id)}
                className={`webtoon-btn rounded-xl px-3.5 py-1.5 font-display font-bold text-base cursor-pointer ${
                  selectedTable === t.id
                    ? `${t.accent} text-stone-900 -translate-y-0.5`
                    : 'bg-white text-stone-700 hover:bg-amber-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Giant Flashcard Problem Area */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="bg-amber-50 border-[3px] border-stone-800 rounded-3xl p-6 text-center shadow-[4px_4px_0px_#292524]">
            <p className="text-sm font-extrabold uppercase tracking-wider text-amber-800 mb-2">
              {selectedTable === 12
                ? `${multiplier} Bushtit Dozen-Baskets (12 berries each)`
                : `${multiplier} Bushtit Baskets (${selectedTable} berries each)`}
            </p>
            <div className="font-display text-5xl sm:text-6xl font-bold text-stone-900 tracking-wide">
              {selectedTable} × {multiplier} = <span className="text-amber-600">?</span>
            </div>

            {/* Visual Mini Baskets showing groups of 10 + 2 for 12x! */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: multiplier }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-stone-800 rounded-xl px-2.5 py-1 text-xs font-extrabold text-stone-800 shadow-[2px_2px_0px_#292524] inline-flex items-center gap-1"
                >
                  <span className="text-amber-600">{splitA}</span>
                  <span>+</span>
                  <span className="text-rose-600">{splitB}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Numeric Answer Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="number"
              inputMode="numeric"
              value={answerInput}
              onChange={(e) => {
                setAnswerInput(e.target.value);
                if (feedback?.type === 'coach') setFeedback(null);
              }}
              placeholder="Type answer..."
              className="flex-1 bg-white rounded-2xl border-2 border-stone-800 px-5 py-3.5 font-display text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label={`Answer for ${selectedTable} times ${multiplier}`}
            />
            <button
              type="submit"
              className="webtoon-btn bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Coins className="w-6 h-6" />
              Check!
            </button>
          </form>

          {/* Visual 10 + 2 Mental Math Trick */}
          <div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setShowTrick((v) => !v);
              }}
              className="text-base font-extrabold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1.5 underline decoration-2 underline-offset-2 cursor-pointer"
            >
              <Lightbulb className="w-5 h-5" />
              {showTrick
                ? 'Hide Trick'
                : selectedTable === 12
                  ? 'Show 10 + 2 Trick!'
                  : 'Show Split Trick!'}
            </button>

            {showTrick && (
              <div className="mt-2.5 bg-yellow-100 border-2 border-stone-800 rounded-2xl p-4 space-y-1.5 text-base font-bold text-stone-900">
                <p>
                  Split <strong>{selectedTable}</strong> into{' '}
                  <span className="text-amber-800">{splitA}</span> +{' '}
                  <span className="text-rose-700">{splitB}</span>:
                </p>
                <p>
                  • {splitA} × {multiplier} = <strong>{splitA * multiplier}</strong>
                </p>
                <p>
                  • {splitB} × {multiplier} = <strong>{splitB * multiplier}</strong>
                </p>
                <p className="text-emerald-900">
                  • Add them together: {splitA * multiplier} + {splitB * multiplier} ={' '}
                  <strong>{correctAnswer}</strong>!
                </p>
              </div>
            )}
          </div>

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

      {/* Right: Growing Bushtit Stage + 12-Stamp Mastery Board */}
      <div className="lg:col-span-5 space-y-5">
        {/* Live Growing Bushtit Card */}
        <div className="webtoon-card bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100 rounded-3xl p-5 flex flex-col items-center text-center overflow-hidden">
          <div className="w-full flex items-center justify-between gap-2 mb-2">
            <span
              className={`${sizeRank.badgeBg} border-2 border-stone-800 rounded-full px-3 py-0.5 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]`}
            >
              {sizeRank.label}
            </span>
            {growthCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setGrowthCount(0);
                }}
                className="text-xs font-extrabold text-stone-600 hover:text-stone-900 underline cursor-pointer"
              >
                Shrink to Tiny
              </button>
            )}
          </div>

          <div className="min-h-[150px] flex items-center justify-center py-2 relative">
            {justGrew && (
              <span className="absolute -top-1 right-0 z-10 bg-yellow-300 border-2 border-stone-900 rounded-xl px-2.5 py-0.5 font-display font-bold text-sm text-stone-900 rotate-6 shadow-[2px_2px_0px_#292524] animate-bounce">
                BIGGER!!
              </span>
            )}
            <div
              className={`transition-all duration-500 ease-out ${
                justGrew ? 'scale-110' : 'scale-100'
              }`}
            >
              <BushtitAvatar
                plumageId={profile?.plumage || 'classic-grey'}
                gearId={profile?.gear || 'none'}
                eyeColorId={profile?.eyeColor || 'default'}
                energy={energy}
                size={bushtitPixelSize}
                mood={justGrew ? 'excited' : 'happy'}
              />
            </div>
          </div>

          <p className="text-sm font-extrabold text-stone-700 mt-1">
            {growthCount === 0
              ? `Answer right to make ${profile?.name || 'your Bushtit'} grow!`
              : `${profile?.name || 'Your Bushtit'} grew ${growthCount} ${
                  growthCount === 1 ? 'time' : 'times'
                }! Keep going!`}
          </p>
        </div>

        {/* 12-Stamp Mastery Board */}
        <div className="webtoon-card bg-amber-50 rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-xl font-bold text-stone-900">
              {selectedTable}× Stamp Board
            </h4>
            <p className="text-sm font-bold text-stone-600">
              {masteredInCurrentTable} / 12 Stamps Collected!
            </p>
          </div>
          {masteredInCurrentTable === 12 && (
            <span className="inline-flex items-center gap-1 bg-emerald-300 border-2 border-stone-800 rounded-full px-3 py-1 text-sm font-extrabold">
              <CheckCircle2 className="w-4 h-4" /> Mastered!
            </span>
          )}
        </div>

        {/* 12 Interactive Stamp Tiles */}
        <div className="grid grid-cols-3 gap-2.5">
          {MULTIPLIERS.map((m) => {
            const key = `${selectedTable}x${m}`;
            const isDone = Boolean(masteredFacts[key]);
            const isCurrent = multiplier === m;

            return (
              <button
                key={m}
                type="button"
                onClick={() => handleSelectMultiplier(m)}
                className={`rounded-2xl border-2 border-stone-800 p-3 text-center transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-300 shadow-[4px_4px_0px_#292524] -translate-y-0.5'
                    : isDone
                      ? 'bg-emerald-200 shadow-[2px_2px_0px_#292524]'
                      : 'bg-white hover:bg-amber-100 shadow-[2px_2px_0px_#292524]'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-display font-bold text-base text-stone-900">
                  <span>
                    {selectedTable}×{m}
                  </span>
                  {isDone && <Star className="w-4 h-4 text-amber-600 fill-amber-400 shrink-0" />}
                </div>
                <p className="text-sm font-extrabold text-stone-700 mt-0.5">
                  {isDone ? `= ${selectedTable * m}` : '?'}
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleSelectMultiplier(1)}
          className="webtoon-btn w-full bg-white hover:bg-stone-100 rounded-xl py-2.5 px-4 text-sm font-extrabold text-stone-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Jump Back to {selectedTable} × 1
        </button>
        </div>
      </div>
    </div>
      )}
    </div>
  );
}
