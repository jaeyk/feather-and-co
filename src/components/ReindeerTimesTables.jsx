import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Lightbulb, Snowflake, Gift } from 'lucide-react';
import { BushtitAvatar } from './BushtitCreator';
import { soundEngine } from '../utils/soundEngine';

function getChristmasCountdownLabel() {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25); // Dec 25 (month is 0-indexed)
  const startOfToday = new Date(year, now.getMonth(), now.getDate());
  const diffMs = christmas.getTime() - startOfToday.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays > 1) return `${diffDays} Days Until Christmas!`;
  if (diffDays === 1) return `1 Day Until Christmas — Christmas Eve!`;
  if (diffDays === 0) return `MERRY CHRISTMAS!!`;
  return `Festive Holiday Encore!`;
}

function makeReindeerProblem(rangeMode, isFirst = false) {
  // Start with a classic 6-reindeer problem so players immediately experience the exact activity!
  if (isFirst) {
    const second = [3, 4, 5, 6, 7][Math.floor(Math.random() * 5)];
    return { reindeerCount: 6, multiplier: second };
  }

  let minR = 2;
  let maxR = 12;
  if (rangeMode === 'cozy') {
    minR = 2;
    maxR = 6;
  } else if (rangeMode === 'mega') {
    minR = 6;
    maxR = 12;
  }

  const reindeerCount = minR + Math.floor(Math.random() * (maxR - minR + 1));
  const multiplier = 2 + Math.floor(Math.random() * 11); // 2..12
  return { reindeerCount, multiplier };
}

/**
 * Cute illustrated Korean-webtoon Reindeer SVG!
 * Tapping a reindeer lets kids mark/check it off while counting!
 */
function MiniReindeerSVG({ index, isMarked, isRudolph }) {
  return (
    <svg width="64" height="68" viewBox="0 0 68 72" className="shrink-0">
      {/* Antlers */}
      <path
        d="M24 22 C19 12 13 8 9 7 M17 15 L10 15 M19 12 L19 5"
        fill="none"
        stroke="#78350F"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 22 C49 12 55 8 59 7 M51 15 L58 15 M49 12 L49 5"
        fill="none"
        stroke="#78350F"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ears */}
      <ellipse cx="16" cy="27" rx="7" ry="4" transform="rotate(-24 16 27)" fill="#B45309" stroke="#292524" strokeWidth="2.2" />
      <ellipse cx="52" cy="27" rx="7" ry="4" transform="rotate(24 52 27)" fill="#B45309" stroke="#292524" strokeWidth="2.2" />
      {/* Round Cozy Reindeer Head */}
      <circle cx="34" cy="36" r="18" fill="#B45309" stroke="#292524" strokeWidth="2.8" />
      {/* Cream Snout Patch */}
      <ellipse cx="34" cy="43" rx="11" ry="8" fill="#FEF3C7" stroke="#292524" strokeWidth="1.8" />
      {/* Sparkling Eyes */}
      <circle cx="27" cy="33" r="3" fill="#292524" />
      <circle cx="26" cy="32" r="1.1" fill="#FFFFFF" />
      <circle cx="41" cy="33" r="3" fill="#292524" />
      <circle cx="40" cy="32" r="1.1" fill="#FFFFFF" />
      {/* Cute Nose (Glowing Red Rudolph nose on lead reindeer, festive berry/cocoa on others!) */}
      <circle
        cx="34"
        cy="41"
        r={isRudolph ? '4.8' : '3.8'}
        fill={isRudolph ? '#EF4444' : '#78350F'}
        stroke="#292524"
        strokeWidth="1.8"
      />
      <circle cx="32.7" cy="39.7" r="1.4" fill="#FFFFFF" />
      {/* Happy Smile */}
      <path d="M30 47 Q34 50 38 47" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" />
      {/* Festive Red & Green Holiday Scarf */}
      <path
        d="M19 52 Q34 59 49 52 L47 61 Q34 67 21 61 Z"
        fill={index % 2 === 0 ? '#DC2626' : '#16A34A'}
        stroke="#292524"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Gold Jingle Bell */}
      <circle cx="34" cy="60" r="4" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
      {/* Optional Star Badge when tapped for counting! */}
      {isMarked && (
        <g>
          <circle cx="56" cy="56" r="10" fill="#FACC15" stroke="#292524" strokeWidth="2.2" />
          <path d="M52 56 L55 59 L61 52" fill="none" stroke="#292524" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

export default function ReindeerTimesTables({
  profile,
  energy = 60,
  onSolved,
}) {
  const [rangeMode, setRangeMode] = useState('mix'); // 'mix' | 'cozy' | 'mega'
  const [problem, setProblem] = useState(() => makeReindeerProblem('mix', true));
  const [markedIndices, setMarkedIndices] = useState([]);
  const [countInput, setCountInput] = useState('');
  const [answerInput, setAnswerInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [birdMood, setBirdMood] = useState('happy');

  const countdownLabel = getChristmasCountdownLabel();
  const product = problem.reindeerCount * problem.multiplier;
  const sleighPercent = Math.min(100, Math.round(((solvedCount % 10) / 10) * 100));

  const toggleMarkReindeer = (idx) => {
    soundEngine.playClick();
    setMarkedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleChangeRange = (nextMode) => {
    soundEngine.playClick();
    setRangeMode(nextMode);
    setProblem(makeReindeerProblem(nextMode, false));
    setMarkedIndices([]);
    setCountInput('');
    setAnswerInput('');
    setFeedback(null);
    setShowHint(false);
  };

  const handleAppendReindeerWord = () => {
    soundEngine.playClick();
    const trimmed = answerInput.trim();
    if (/reindeers?$/i.test(trimmed)) return;
    setAnswerInput(trimmed ? `${trimmed} reindeer` : 'reindeer');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Validate counted number of reindeer
    const countedNum = Number(countInput.trim());
    if (!countInput.trim() || Number.isNaN(countedNum)) {
      soundEngine.playGentleOops();
      setFeedback({
        type: 'coach',
        text: 'Step 1 first! Count the reindeer in the snowy box and type how many reindeer there are.',
      });
      return;
    }

    if (countedNum !== problem.reindeerCount) {
      soundEngine.playGentleOops();
      setFeedback({
        type: 'coach',
        text: `Recount the reindeer! Tip: tap each reindeer to check them off one by one (${countedNum < problem.reindeerCount ? 'there are more than ' : 'there are fewer than '}${countedNum})!`,
      });
      return;
    }

    // 2. Validate full answer WITH "reindeer" (e.g., "24 reindeer")
    const rawAns = answerInput.trim();
    if (!rawAns) {
      soundEngine.playGentleOops();
      setFeedback({
        type: 'coach',
        text: `Great count (${problem.reindeerCount} reindeer)! Now multiply ${problem.reindeerCount} × ${problem.multiplier} and write the number + "reindeer" (like "${product} reindeer")!`,
      });
      return;
    }

    // Check if they typed only digits without the word "reindeer"
    if (/^\d+$/.test(rawAns)) {
      const onlyNum = Number(rawAns);
      soundEngine.playHint();
      if (onlyNum === product) {
        setFeedback({
          type: 'coach',
          text: `SO CLOSE!! You nailed the math (${onlyNum})! Don't forget to also write "reindeer" after the number — type "${onlyNum} reindeer"! 🦌`,
        });
      } else {
        setFeedback({
          type: 'coach',
          text: `Remember two things: multiply ${problem.reindeerCount} × ${problem.multiplier}, AND write "reindeer" after your number!`,
        });
      }
      return;
    }

    // Match "<number> reindeer" or "<number> reindeers" (flexible spacing & capitalization)
    const match = rawAns.match(/^(\d+)\s*reindeers?$/i);
    if (!match) {
      soundEngine.playGentleOops();
      setFeedback({
        type: 'coach',
        text: 'Write the number followed by the word "reindeer" — for example: "24 reindeer"!',
      });
      return;
    }

    const guessedProduct = Number(match[1]);
    if (guessedProduct !== product) {
      soundEngine.playGentleOops();
      const skipList = Array.from(
        { length: Math.min(problem.multiplier, 5) },
        (_, i) => (i + 1) * problem.reindeerCount
      ).join(', ');
      setFeedback({
        type: 'coach',
        text: `Awesome job writing "reindeer"! Double-check ${problem.reindeerCount} × ${problem.multiplier} (skip-count by ${problem.reindeerCount}: ${skipList}${problem.multiplier > 5 ? '...' : ''})!`,
      });
      return;
    }

    // SUCCESS!!
    soundEngine.playLevelUpCeremony();
    soundEngine.playChirp();
    setBirdMood('excited');
    window.setTimeout(() => setBirdMood('happy'), 1800);

    const nextSolved = solvedCount + 1;
    setSolvedCount(nextSolved);
    onSolved?.({ xp: 20, coins: 12 });

    setFeedback({
      type: 'success',
      text: `🎄 HOORAY!! ${problem.reindeerCount} reindeer × ${problem.multiplier} = ${product} reindeer!! (+20 XP, +12 Coins, +10⚡ & +1 Food Pack • Sleigh Stops: ${nextSolved})`,
    });

    setProblem(makeReindeerProblem(rangeMode, false));
    setMarkedIndices([]);
    setCountInput('');
    setAnswerInput('');
    setShowHint(false);
  };

  return (
    <div className="space-y-5">
      {/* Festive Christmas Countdown Banner */}
      <div className="webtoon-card bg-gradient-to-r from-red-200 via-white to-emerald-200 rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="flex items-center gap-3.5">
          <div className={birdMood === 'excited' ? 'animate-bounce' : 'animate-gentle-bob'}>
            <BushtitAvatar
              plumageId={profile?.plumage || 'reindeer'}
              gearId={profile?.gear || 'none'}
              eyeColorId={profile?.eyeColor || 'default'}
              energy={energy}
              size={78}
              mood={birdMood}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 bg-red-500 text-white border-2 border-stone-900 rounded-full px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#292524]">
                <Snowflake className="w-3.5 h-3.5" /> Christmas Event • {countdownLabel}
              </span>
              <span className="inline-flex items-center gap-1 bg-emerald-200 border-2 border-stone-900 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900">
                <Gift className="w-3.5 h-3.5" /> Solved: {solvedCount}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-tight mt-1">
              Reindeer Times Tables!
            </h2>
            <p className="text-sm sm:text-base font-bold text-stone-700">
              Count the reindeer, multiply by the number, and write your answer with{' '}
              <span className="text-red-700 font-extrabold">&ldquo;reindeer&rdquo;</span>!
            </p>
          </div>
        </div>

        {/* Herd Size Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'mix', label: 'All Reindeer (2–12)' },
            { id: 'cozy', label: 'Cozy Herd (2–6)' },
            { id: 'mega', label: 'Mega Herd (6–12)' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleChangeRange(m.id)}
              className={`webtoon-btn rounded-xl px-3.5 py-2 font-display font-bold text-sm cursor-pointer ${
                rangeMode === m.id
                  ? 'bg-emerald-300 text-stone-900'
                  : 'bg-white text-stone-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Visual Reindeer Equation Card */}
      <div className="webtoon-card bg-white rounded-3xl p-5 sm:p-6 space-y-5">
        {/* Visual Equation: [ Illustrated Reindeer Herd ]  ×  [ Multiplier ]  =  ? */}
        <div className="bg-gradient-to-b from-sky-100 via-white to-red-50 border-[3px] border-stone-900 rounded-3xl p-5 shadow-[4px_4px_0px_#292524] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="bg-white border-2 border-stone-800 rounded-full px-3.5 py-1 text-xs sm:text-sm font-extrabold text-emerald-900">
              Tap any reindeer to check it off while counting! ({markedIndices.length} tapped)
            </span>
            <span className="bg-red-100 border-2 border-stone-800 rounded-full px-3 py-1 text-xs sm:text-sm font-extrabold text-red-900">
              +20 XP • +12 Coins • +1 Food Pack
            </span>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-5">
            {/* Reindeer Herd Box (NO number printed — count them!) */}
            <div className="flex-1 w-full bg-white/90 border-2 border-dashed border-emerald-700 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {Array.from({ length: problem.reindeerCount }).map((_, idx) => {
                  const isMarked = markedIndices.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleMarkReindeer(idx)}
                      title="Tap to check off while counting"
                      className={`rounded-2xl p-1 transition-transform cursor-pointer hover:scale-105 ${
                        isMarked
                          ? 'bg-amber-100 ring-2 ring-amber-500 scale-95'
                          : 'hover:bg-sky-50'
                      }`}
                    >
                      <MiniReindeerSVG
                        index={idx}
                        isMarked={isMarked}
                        isRudolph={idx === 0}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Big Festive "× N = ?" */}
            <div className="flex items-center justify-center gap-3 shrink-0 bg-red-100 border-[3px] border-stone-900 rounded-3xl px-6 py-5 shadow-[4px_4px_0px_#292524]">
              <span className="font-display text-4xl sm:text-5xl font-bold text-red-700">
                ×
              </span>
              <span className="font-display text-5xl sm:text-6xl font-bold text-stone-900">
                {problem.multiplier}
              </span>
              <span className="font-display text-4xl sm:text-5xl font-bold text-emerald-700">
                = ?
              </span>
            </div>
          </div>
        </div>

        {/* Two-Step Answer Form: 1) Number of Reindeer, 2) Total + "reindeer" */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Step 1: Write down the number of reindeer */}
            <div className="md:col-span-4 space-y-1.5">
              <label
                htmlFor="reindeer-count-input"
                className="block text-sm sm:text-base font-extrabold text-stone-900"
              >
                1. Number of Reindeer:
              </label>
              <input
                id="reindeer-count-input"
                type="number"
                inputMode="numeric"
                min={1}
                max={20}
                value={countInput}
                onChange={(e) => setCountInput(e.target.value)}
                placeholder="Count them..."
                className="w-full bg-white rounded-2xl border-2 border-stone-800 px-4 py-3.5 font-display text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            {/* Step 2: Write the product AND "reindeer" */}
            <div className="md:col-span-5 space-y-1.5">
              <label
                htmlFor="reindeer-answer-input"
                className="block text-sm sm:text-base font-extrabold text-stone-900"
              >
                2. Total ({countInput.trim() || '?'} × {problem.multiplier}) + &ldquo;reindeer&rdquo;:
              </label>
              <div className="flex gap-2">
                <input
                  id="reindeer-answer-input"
                  type="text"
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  placeholder='e.g. "24 reindeer"'
                  className="flex-1 min-w-0 bg-white rounded-2xl border-2 border-stone-800 px-4 py-3.5 font-display text-xl sm:text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-red-400"
                />
                <button
                  type="button"
                  onClick={handleAppendReindeerWord}
                  title='Tap to add the word "reindeer"'
                  className="webtoon-btn bg-amber-100 hover:bg-amber-200 text-stone-900 font-display font-bold text-sm px-3 rounded-2xl shrink-0 cursor-pointer"
                >
                  + reindeer
                </button>
              </div>
            </div>

            {/* Check Button */}
            <div className="md:col-span-3">
              <button
                type="submit"
                className="webtoon-btn w-full bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl py-3.5 px-6 rounded-2xl inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                Check!
              </button>
            </div>
          </div>

          {/* Optional Hint Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setShowHint((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-emerald-800 hover:text-emerald-950 underline decoration-2 underline-offset-2 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide Reindeer Hint' : 'Need a Hint?'}
            </button>

            <span className="text-xs sm:text-sm font-extrabold text-stone-600">
              Sleigh Delivery Bar: {solvedCount % 10}/10 stops ({sleighPercent}%)
            </span>
          </div>

          {showHint && (
            <div className="bg-yellow-100 border-2 border-stone-800 rounded-2xl p-3.5 text-sm sm:text-base font-bold text-stone-900">
              Step 1: Count the reindeer carefully — tap each one to add a checkmark! Step 2: Multiply that number by{' '}
              <strong>{problem.multiplier}</strong>, then write your answer with the word{' '}
              <strong>reindeer</strong> at the end (like <em>&ldquo;18 reindeer&rdquo;</em>)!
            </div>
          )}
        </form>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${
              feedback.type === 'success' ? 'bg-emerald-200' : 'bg-amber-100'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-900 shrink-0 mt-0.5" />
            ) : (
              <Sparkles className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
