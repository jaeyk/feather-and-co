import React, { useState, useMemo } from 'react';
import { Sparkles, HelpCircle, RotateCcw, Flame, Snowflake, Sun, Trophy, Eye } from 'lucide-react';
import { BushtitAvatar } from './BushtitCreator';
import { soundEngine } from '../utils/soundEngine';

const JAR_SIZES = [
  {
    id: 'cozy',
    label: 'Cozy Jar',
    min: 24,
    max: 64,
    tolerance: 5,
    jarScale: 0.85,
    badge: 'Close = within ±5',
    bg: 'bg-emerald-200',
    sampleCount: 10,
  },
  {
    id: 'market',
    label: 'Market Jar',
    min: 55,
    max: 145,
    tolerance: 10,
    jarScale: 1.0,
    badge: 'Close = within ±10',
    bg: 'bg-amber-200',
    sampleCount: 10,
  },
  {
    id: 'wizard',
    label: 'Giant Wizard Jar',
    min: 110,
    max: 240,
    tolerance: 15,
    jarScale: 1.12,
    badge: 'Close = within ±15',
    bg: 'bg-fuchsia-200',
    sampleCount: 20,
  },
];

const MARBLE_COLORS = [
  { fill: '#FB7185', shine: '#FFE4E6' }, // Ruby rose
  { fill: '#38BDF8', shine: '#E0F2FE' }, // Sky sapphire
  { fill: '#FBBF24', shine: '#FEF3C7' }, // Honey gold
  { fill: '#34D399', shine: '#D1FAE5' }, // Mint emerald
  { fill: '#C084FC', shine: '#F3E8FF' }, // Enchanted amethyst
  { fill: '#FB923C', shine: '#FFEDD5' }, // Tangerine coral
  { fill: '#22D3EE', shine: '#CFFAFE' }, // Glacier aqua
];

const MAX_TRIES = 3;

function createNewJarRound(sizeObj) {
  const count =
    sizeObj.min + Math.floor(Math.random() * (sizeObj.max - sizeObj.min + 1));
  const seed = Math.floor(Math.random() * 100000);
  return {
    sizeId: sizeObj.id,
    targetCount: count,
    tolerance: sizeObj.tolerance,
    min: sizeObj.min,
    max: sizeObj.max,
    sampleCount: sizeObj.sampleCount,
    seed,
  };
}

// Deterministic pseudo-random helper so marbles never jitter during re-renders
function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getClosenessInfo(guess, target, tolerance) {
  const diff = Math.abs(guess - target);
  const direction = guess < target ? 'higher' : 'lower';
  const arrow = guess < target ? '⬆️ Go HIGHER!' : '⬇️ Go LOWER!';

  if (diff === 0) {
    return {
      tier: 'exact',
      badge: '🎯 EXACT BULLSEYE!',
      bg: 'bg-emerald-200',
      text: `UNBELIEVABLE!! You guessed the EXACT number: ${target} marbles!`,
      percentClose: 100,
    };
  }

  if (diff <= tolerance) {
    return {
      tier: 'win',
      badge: '🌟 SUPER CLOSE WIN!',
      bg: 'bg-emerald-200',
      text: `AWESOME ESTIMATE!! You were only ${diff} away from ${target} (within ±${tolerance})!`,
      percentClose: Math.max(88, Math.round(100 - (diff / target) * 100)),
    };
  }

  // Round approximate distance to a friendly estimation hint (without giving away the exact answer!)
  const ratio = diff / tolerance;
  const approxDistance =
    diff <= 15
      ? 'about 10–15'
      : diff <= 28
        ? 'about 15–30'
        : diff <= 55
          ? 'about 30–55'
          : 'more than 55';

  if (ratio <= 2) {
    return {
      tier: 'hot',
      badge: '🔥 BURNING HOT!',
      bg: 'bg-orange-200',
      text: `SO CLOSE! ${arrow} You're only ${approxDistance} marbles away!`,
      direction,
      percentClose: 78,
    };
  }

  if (ratio <= 3.5) {
    return {
      tier: 'warm',
      badge: '🌤️ GETTING WARM',
      bg: 'bg-amber-100',
      text: `Nice try! ${arrow} You're ${approxDistance} marbles away — narrow it down!`,
      direction,
      percentClose: 56,
    };
  }

  if (ratio <= 6) {
    return {
      tier: 'cool',
      badge: '💨 A LITTLE FAR',
      bg: 'bg-sky-100',
      text: `Try a bigger jump! ${arrow} You're ${approxDistance} marbles off!`,
      direction,
      percentClose: 34,
    };
  }

  return {
    tier: 'cold',
    badge: '❄️ WAY OFF!',
    bg: 'bg-indigo-100',
    text: `Way too ${guess < target ? 'low' : 'high'}! ${arrow} Use the sample cup on the side to rethink!`,
    direction,
    percentClose: 15,
  };
}

/**
 * Illustrated Glass Marble Jar where ~70% of the marbles are hidden behind
 * a cozy mystery paper band until the round finishes!
 */
function MysteryMarbleJarSVG({ round, revealed }) {
  // Compute how high the marbles fill the jar based on targetCount relative to size max
  const fillFraction = useMemo(() => {
    const minFill = 0.42;
    const maxFill = 0.88;
    const t = Math.min(1, Math.max(0, (round.targetCount - round.min) / (round.max - round.min)));
    return minFill + t * (maxFill - minFill);
  }, [round]);

  // Generate packed marbles inside the jar (interior x: 46..194, y: 74..256)
  const marbles = useMemo(() => {
    const rng = seededRand(round.seed);
    // Size of each visual marble scales slightly by jar difficulty so big jars look densely packed!
    const radius = round.sizeId === 'wizard' ? 7.2 : round.sizeId === 'market' ? 8.6 : 10.2;
    const bottomY = 252;
    const topAvailableY = 78;
    const maxStackHeight = (bottomY - topAvailableY) * fillFraction;
    const topMarbleY = bottomY - maxStackHeight;

    const list = [];
    const rowStep = radius * 1.62;
    const colStep = radius * 1.85;
    let rowIdx = 0;

    for (let y = bottomY - radius; y >= topMarbleY; y -= rowStep) {
      const xOffset = rowIdx % 2 === 0 ? 0 : radius * 0.9;
      for (let x = 48 + radius + xOffset; x <= 192 - radius; x += colStep) {
        // Gentle organic jitter so it feels like real piled glass marbles
        const jx = (rng() - 0.5) * 3.2;
        const jy = (rng() - 0.5) * 2.4;
        const color = MARBLE_COLORS[Math.floor(rng() * MARBLE_COLORS.length)];
        list.push({
          cx: Math.max(46 + radius, Math.min(194 - radius, x + jx)),
          cy: Math.max(topMarbleY, Math.min(bottomY - radius, y + jy)),
          r: radius * (0.94 + rng() * 0.12),
          color,
        });
      }
      rowIdx += 1;
    }
    return list;
  }, [round, fillFraction]);

  // Tiny sample cup marbles (exact count of 10 or 20!) so students have a real visual benchmark
  const sampleMarbles = useMemo(() => {
    const count = round.sampleCount;
    const cols = count === 20 ? 5 : 5;
    const r = count === 20 ? 5.2 : 6.4;
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      list.push({
        cx: 22 + col * (r * 2.05) + (row % 2 === 0 ? 0 : 2.5),
        cy: 64 - row * (r * 1.75),
        r,
        color: MARBLE_COLORS[i % MARBLE_COLORS.length],
      });
    }
    return list;
  }, [round.sampleCount]);

  // Mystery paper wrap covers the middle ~70% of the jar so you can only peek at the top & bottom edge!
  const wrapTopY = 104;
  const wrapHeight = 128; // covers y = 104..232, leaving only bottom sliver (232..256) and top peek!

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      {/* Main Mystery Marble Jar */}
      <svg
        width="230"
        height="278"
        viewBox="0 0 240 286"
        className="shrink-0 drop-shadow-[4px_4px_0px_#292524]"
        role="img"
        aria-label="Mystery glass jar filled with colorful marbles"
      >
        <defs>
          <clipPath id="marble-jar-interior">
            <rect x="40" y="66" width="160" height="196" rx="28" />
          </clipPath>
          <linearGradient id="jar-glass-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="82%" stopColor="#38BDF8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Soft table shadow */}
        <ellipse cx="120" cy="272" rx="78" ry="10" fill="#292524" opacity="0.16" />

        {/* Jar Glass Back */}
        <rect
          x="36"
          y="62"
          width="168"
          height="204"
          rx="32"
          fill="#F0F9FF"
          stroke="#292524"
          strokeWidth="4"
        />

        {/* Jar Neck & Cork Lid */}
        <rect
          x="70"
          y="36"
          width="100"
          height="28"
          rx="8"
          fill="#E0F2FE"
          stroke="#292524"
          strokeWidth="3.5"
        />
        <rect
          x="62"
          y="18"
          width="116"
          height="24"
          rx="10"
          fill="#D97706"
          stroke="#292524"
          strokeWidth="3.8"
        />
        <line x1="76" y1="26" x2="164" y2="26" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* Packed Marbles Clipped Inside Jar */}
        <g clipPath="url(#marble-jar-interior)">
          {marbles.map((m, idx) => (
            <g key={idx}>
              <circle
                cx={m.cx}
                cy={m.cy}
                r={m.r}
                fill={m.color.fill}
                stroke="#292524"
                strokeWidth="1.5"
              />
              <circle
                cx={m.cx - m.r * 0.32}
                cy={m.cy - m.r * 0.32}
                r={m.r * 0.28}
                fill={m.color.shine}
              />
            </g>
          ))}
        </g>

        {/* Glass reflection shine */}
        <rect
          x="38"
          y="64"
          width="164"
          height="200"
          rx="30"
          fill="url(#jar-glass-sheen)"
          pointerEvents="none"
        />
        <path
          d="M54 84 L54 236"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* === MYSTERY OPAQUE WRAP (Hides ~70% of the marbles until revealed!) === */}
        {!revealed ? (
          <g>
            {/* Craft paper mystery sleeve wrapped tightly around jar */}
            <rect
              x="32"
              y={wrapTopY}
              width="176"
              height={wrapHeight}
              rx="10"
              fill="#FDE68A"
              stroke="#292524"
              strokeWidth="3.6"
            />
            {/* Cozy stitched dashed top & bottom borders */}
            <line
              x1="40"
              y1={wrapTopY + 10}
              x2="200"
              y2={wrapTopY + 10}
              stroke="#B45309"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <line
              x1="40"
              y1={wrapTopY + wrapHeight - 10}
              x2="200"
              y2={wrapTopY + wrapHeight - 10}
              stroke="#B45309"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            {/* Center Question Medallion */}
            <circle
              cx="120"
              cy={wrapTopY + wrapHeight / 2 - 6}
              r="34"
              fill="#FFFFFF"
              stroke="#292524"
              strokeWidth="3.2"
            />
            <text
              x="120"
              y={wrapTopY + wrapHeight / 2 + 8}
              textAnchor="middle"
              fontSize="44"
              fontWeight="900"
              fill="#7C3AED"
              fontFamily="Fredoka, sans-serif"
            >
              ?
            </text>
            <text
              x="120"
              y={wrapTopY + wrapHeight - 18}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="800"
              fill="#78350F"
              fontFamily="Nunito, sans-serif"
            >
              MOSTLY HIDDEN!
            </text>
          </g>
        ) : (
          /* Revealed Exact Count Ribbon Banner! */
          <g>
            <rect
              x="44"
              y="144"
              width="152"
              height="50"
              rx="18"
              fill="#FFFFFF"
              stroke="#292524"
              strokeWidth="3.5"
            />
            <text
              x="120"
              y="167"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="#059669"
              fontFamily="Nunito, sans-serif"
            >
              EXACT COUNT
            </text>
            <text
              x="120"
              y="187"
              textAnchor="middle"
              fontSize="22"
              fontWeight="900"
              fill="#1C1917"
              fontFamily="Fredoka, sans-serif"
            >
              {round.targetCount} Marbles!
            </text>
          </g>
        )}

        {/* Crisp Jar Front Rim Outline */}
        <rect
          x="36"
          y="62"
          width="168"
          height="204"
          rx="32"
          fill="none"
          stroke="#292524"
          strokeWidth="4"
        />
      </svg>

      {/* Benchmark Sample Cup Beside the Jar (Real Visual Estimation Clue!) */}
      <div className="bg-white border-2 border-stone-800 rounded-2xl p-3 shadow-[3px_3px_0px_#292524] flex flex-col items-center text-center max-w-[140px]">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-900 bg-purple-100 border border-stone-800 rounded-full px-2.5 py-0.5">
          Clue Cup
        </span>
        <svg width="92" height="82" viewBox="0 0 92 82" className="my-1">
          <rect
            x="10"
            y="14"
            width="72"
            height="60"
            rx="14"
            fill="#F0F9FF"
            stroke="#292524"
            strokeWidth="2.8"
          />
          {sampleMarbles.map((m, idx) => (
            <g key={idx}>
              <circle cx={m.cx} cy={m.cy} r={m.r} fill={m.color.fill} stroke="#292524" strokeWidth="1.3" />
              <circle cx={m.cx - m.r * 0.3} cy={m.cy - m.r * 0.3} r={m.r * 0.28} fill={m.color.shine} />
            </g>
          ))}
        </svg>
        <p className="font-display font-bold text-sm text-stone-900 leading-tight">
          = {round.sampleCount} Marbles
        </p>
        <p className="text-[11px] font-bold text-stone-600 mt-0.5 leading-snug">
          Compare this cup to the big mystery jar!
        </p>
      </div>
    </div>
  );
}

export default function MarbleJarActivity({
  profile,
  energy = 60,
  onRoundComplete,
}) {
  const [sizeId, setSizeId] = useState('cozy');
  const currentSizeObj = JAR_SIZES.find((s) => s.id === sizeId) || JAR_SIZES[0];

  const [round, setRound] = useState(() => createNewJarRound(JAR_SIZES[0]));
  const [guessInput, setGuessInput] = useState('');
  const [guesses, setGuesses] = useState([]); // [{ value, info }]
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'revealed'
  const [jarsWon, setJarsWon] = useState(0);
  const [inputWarning, setInputWarning] = useState(null);

  const triesUsed = guesses.length;
  const triesLeft = Math.max(0, MAX_TRIES - triesUsed);
  const lastGuess = guesses[guesses.length - 1] || null;
  const isFinished = status !== 'playing';

  // Compute smart narrowed bracket from previous guesses!
  const bracket = useMemo(() => {
    let low = round.min;
    let high = round.max;
    guesses.forEach((g) => {
      if (g.value < round.targetCount) {
        low = Math.max(low, g.value + 1);
      } else if (g.value > round.targetCount) {
        high = Math.min(high, g.value - 1);
      }
    });
    return { low, high };
  }, [guesses, round]);

  const startFreshJar = (nextSizeId = sizeId) => {
    const nextSizeObj = JAR_SIZES.find((s) => s.id === nextSizeId) || JAR_SIZES[0];
    soundEngine.playClick();
    setSizeId(nextSizeObj.id);
    setRound(createNewJarRound(nextSizeObj));
    setGuessInput('');
    setGuesses([]);
    setStatus('playing');
    setInputWarning(null);
  };

  const handleSubmitGuess = (e) => {
    e.preventDefault();
    if (isFinished) return;

    const val = Number(guessInput.trim());
    if (!guessInput.trim() || Number.isNaN(val) || val < 1 || !Number.isInteger(val)) {
      soundEngine.playGentleOops();
      setInputWarning('Type a whole number for your marble estimate!');
      return;
    }

    setInputWarning(null);
    const info = getClosenessInfo(val, round.targetCount, round.tolerance);
    const nextGuesses = [...guesses, { value: val, info }];
    setGuesses(nextGuesses);
    setGuessInput('');

    // WIN: Exact or within tolerance!
    if (info.tier === 'exact' || info.tier === 'win') {
      setStatus('won');
      setJarsWon((n) => n + 1);
      if (info.tier === 'exact') {
        soundEngine.playLevelUpCeremony();
      } else {
        soundEngine.playSuccess();
        soundEngine.playChirp();
      }
      const attemptBonusCoins = nextGuesses.length === 1 ? 6 : nextGuesses.length === 2 ? 3 : 0;
      const exactBonusXp = info.tier === 'exact' ? 15 : 0;
      onRoundComplete?.({
        won: true,
        exact: info.tier === 'exact',
        xp: 25 + exactBonusXp,
        coins: 12 + attemptBonusCoins,
        foodPackBonus: 1,
      });
      return;
    }

    // Still playing if tries remain
    if (nextGuesses.length < MAX_TRIES) {
      if (info.tier === 'hot') {
        soundEngine.playHint();
      } else {
        soundEngine.playGentleOops();
      }
      return;
    }

    // 3rd try finished outside tolerance — reveal jar kindly & award practice bonus!
    setStatus('revealed');
    soundEngine.playHint();
    onRoundComplete?.({
      won: false,
      exact: false,
      xp: 8,
      coins: 4,
      foodPackBonus: 0,
    });
  };

  const closestGuessObj = useMemo(() => {
    if (guesses.length === 0) return null;
    return guesses.reduce((best, g) =>
      Math.abs(g.value - round.targetCount) < Math.abs(best.value - round.targetCount) ? g : best
    );
  }, [guesses, round.targetCount]);

  return (
    <div className="space-y-5">
      {/* Top Jar Size Picker & Score Header */}
      <div className="webtoon-card bg-gradient-to-r from-violet-100 via-amber-50 to-sky-100 rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className={status === 'won' ? 'animate-bounce' : 'animate-gentle-bob'}>
            <BushtitAvatar
              plumageId={profile?.plumage || 'classic-grey'}
              gearId={profile?.gear || 'none'}
              eyeColorId={profile?.eyeColor || 'default'}
              energy={energy}
              size={76}
              mood={status === 'won' ? 'excited' : 'happy'}
            />
          </div>
          <div>
            <span className="inline-block bg-purple-200 border-2 border-stone-800 rounded-full px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-stone-900">
              Estimation Challenge • 3 Tries!
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-tight mt-0.5">
              Mystery Marble Jar
            </h2>
            <p className="text-sm sm:text-base font-bold text-stone-700">
              Most marbles are hidden! Estimate the count — get within{' '}
              <span className="text-purple-900 font-extrabold">±{round.tolerance}</span> in 3 tries to win!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {JAR_SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => startFreshJar(s.id)}
              className={`webtoon-btn rounded-xl px-3.5 py-2 font-display font-bold text-sm cursor-pointer ${
                sizeId === s.id ? `${s.bg} text-stone-900` : 'bg-white text-stone-700'
              }`}
            >
              {s.label}
            </button>
          ))}
          <span className="bg-amber-200 border-2 border-stone-800 rounded-xl px-3.5 py-2 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 shadow-[2px_2px_0px_#292524]">
            <Trophy className="w-4 h-4 text-amber-800" /> Won: {jarsWon}
          </span>
        </div>
      </div>

      {/* Main Two-Column Activity Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Illustrated Covered Marble Jar + Sample Benchmark Cup */}
        <div className="lg:col-span-6 webtoon-card bg-gradient-to-b from-sky-50 via-white to-amber-50 rounded-3xl p-5 sm:p-6 flex flex-col items-center space-y-4">
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <span className={`${currentSizeObj.bg} border-2 border-stone-800 rounded-full px-3.5 py-1 text-xs sm:text-sm font-extrabold text-stone-900`}>
              {currentSizeObj.label} ({round.min}–{round.max} marbles)
            </span>
            <span className="bg-white border-2 border-stone-800 rounded-full px-3 py-1 text-xs sm:text-sm font-extrabold text-purple-900">
              {currentSizeObj.badge}
            </span>
          </div>

          <MysteryMarbleJarSVG round={round} revealed={isFinished} />

          <div className="w-full bg-amber-100/80 border-2 border-stone-800 rounded-2xl px-4 py-2.5 text-sm font-bold text-stone-800 flex items-start gap-2">
            <HelpCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <span>
              {isFinished
                ? `The mystery paper came off! There were exactly ${round.targetCount} marbles packed inside.`
                : `Peek at the marbles at the top & bottom, compare with the ${round.sampleCount}-marble Clue Cup, and estimate!`}
            </span>
          </div>
        </div>

        {/* Right: 3-Try Guessing Station, Closeness Radar & History */}
        <div className="lg:col-span-6 webtoon-card bg-white rounded-3xl p-5 sm:p-6 space-y-5">
          {/* 3-Try Indicator Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-900">
                {status === 'won'
                  ? `Finished in ${triesUsed} ${triesUsed === 1 ? 'Try' : 'Tries'}!!`
                  : status === 'revealed'
                    ? 'Jar Revealed!'
                    : `Try ${triesUsed + 1} of ${MAX_TRIES}`}
              </h3>
              <p className="text-sm font-bold text-stone-600">
                {status === 'playing'
                  ? `${triesLeft} ${triesLeft === 1 ? 'try' : 'tries'} left to land within ±${round.tolerance}!`
                  : status === 'won'
                    ? 'Awesome estimation skills! +XP, +Coins & +1 Food Pack earned!'
                    : 'Every guess sharpens your estimation radar! (+8 XP & +4 Coins)'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {[0, 1, 2].map((idx) => {
                const attempt = guesses[idx];
                const isWinTry = attempt && (attempt.info.tier === 'exact' || attempt.info.tier === 'win');
                return (
                  <div
                    key={idx}
                    className={`w-11 h-11 rounded-2xl border-2 border-stone-800 flex items-center justify-center font-display font-bold text-base shadow-[2px_2px_0px_#292524] ${
                      isWinTry
                        ? 'bg-emerald-300 text-stone-900'
                        : attempt
                          ? 'bg-amber-200 text-stone-900'
                          : idx === triesUsed && status === 'playing'
                            ? 'bg-purple-200 text-purple-900 animate-pulse'
                            : 'bg-stone-100 text-stone-400'
                    }`}
                  >
                    {attempt ? attempt.value : idx + 1}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Guess Form OR Next Jar Button */}
          {!isFinished ? (
            <form onSubmit={handleSubmitGuess} className="space-y-3">
              <label
                htmlFor="marble-estimate-input"
                className="block text-base font-extrabold text-stone-800"
              >
                How many marbles are inside the jar?
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="marble-estimate-input"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={500}
                  value={guessInput}
                  onChange={(e) => setGuessInput(e.target.value)}
                  placeholder={`Estimate (${bracket.low}–${bracket.high})...`}
                  className="flex-1 bg-white rounded-2xl border-2 border-stone-800 px-5 py-3.5 font-display text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <button
                  type="submit"
                  className="webtoon-btn bg-purple-300 hover:bg-purple-200 text-stone-900 font-display font-bold text-xl px-7 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  Estimate!
                </button>
              </div>
              {inputWarning && (
                <p className="text-sm font-extrabold text-rose-700">{inputWarning}</p>
              )}
            </form>
          ) : (
            <div className="space-y-3">
              <div
                className={`rounded-2xl border-2 border-stone-800 p-4 shadow-[3px_3px_0px_#292524] space-y-1.5 ${
                  status === 'won' ? 'bg-emerald-200' : 'bg-amber-100'
                }`}
              >
                <p className="font-display text-xl font-bold text-stone-900 flex items-center gap-2">
                  {status === 'won' ? (
                    <>
                      <Trophy className="w-6 h-6 text-amber-700" />
                      {lastGuess?.info?.badge}
                    </>
                  ) : (
                    <>
                      <Eye className="w-6 h-6 text-purple-800" />
                      The Secret Count Was {round.targetCount} Marbles!
                    </>
                  )}
                </p>
                <p className="text-base font-bold text-stone-800">
                  {status === 'won'
                    ? lastGuess?.info?.text
                    : `Your closest estimate was ${closestGuessObj?.value} — just ${Math.abs(
                        (closestGuessObj?.value || 0) - round.targetCount
                      )} away from ${round.targetCount}!`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startFreshJar(sizeId)}
                className="webtoon-btn w-full bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl py-3.5 px-6 rounded-2xl inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                Fill a New Mystery Jar!
              </button>
            </div>
          )}

          {/* Live Closeness Meter & Latest Clue */}
          {lastGuess && status === 'playing' && (
            <div
              className={`rounded-2xl border-2 border-stone-800 p-4 shadow-[3px_3px_0px_#292524] space-y-2.5 ${lastGuess.info.bg}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-lg font-bold text-stone-900 inline-flex items-center gap-1.5">
                  {lastGuess.info.tier === 'hot' ? (
                    <Flame className="w-5 h-5 text-orange-700" />
                  ) : lastGuess.info.tier === 'cold' ? (
                    <Snowflake className="w-5 h-5 text-sky-700" />
                  ) : (
                    <Sun className="w-5 h-5 text-amber-700" />
                  )}
                  {lastGuess.info.badge}
                </span>
                <span className="bg-white border border-stone-800 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900">
                  Closeness: {lastGuess.info.percentClose}%
                </span>
              </div>
              <div className="w-full h-3.5 bg-white rounded-full border-2 border-stone-800 overflow-hidden">
                <div
                  style={{ width: `${lastGuess.info.percentClose}%` }}
                  className="h-full bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-500 transition-all duration-500"
                />
              </div>
              <p className="text-base font-bold text-stone-900">{lastGuess.info.text}</p>
            </div>
          )}

          {/* Guess History & Narrowed Range Helper */}
          <div className="bg-stone-50 border-2 border-stone-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold uppercase tracking-wider text-stone-700">
                Your Estimation Radar
              </p>
              {!isFinished && guesses.length > 0 && (
                <span className="bg-purple-100 border border-stone-800 rounded-full px-3 py-0.5 text-xs font-extrabold text-purple-900">
                  Smart Range: {bracket.low} to {bracket.high}
                </span>
              )}
            </div>

            {guesses.length === 0 ? (
              <p className="text-sm font-bold text-stone-600">
                No guesses yet! Try estimating how many Clue Cups ({round.sampleCount} marbles each) fit inside the mystery jar.
              </p>
            ) : (
              <div className="space-y-2">
                {guesses.map((g, idx) => (
                  <div
                    key={idx}
                    className="bg-white border-2 border-stone-800 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-sm font-bold"
                  >
                    <span className="font-display text-base text-stone-900">
                      Try {idx + 1}: <span className="text-purple-800">{g.value}</span>
                    </span>
                    <span className={`${g.info.bg} border border-stone-800 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900`}>
                      {g.info.badge}
                      {g.info.tier !== 'exact' && g.info.tier !== 'win'
                        ? g.value < round.targetCount
                          ? ' • Too Low ⬆️'
                          : ' • Too High ⬇️'
                        : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
