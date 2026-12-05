import React, { useState, useEffect, useMemo } from 'react';
import { Pickaxe, RotateCcw, Lightbulb, Sparkles, CheckCircle2, Shuffle, Feather } from 'lucide-react';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

const GRID_SIZE = 6;

const BONUS_SHAPES = [
  { w: 1, h: 4 },
  { w: 2, h: 4 },
  { w: 3, h: 3 },
  { w: 2, h: 5 },
  { w: 4, h: 4 },
  { w: 3, h: 6 },
  { w: 4, h: 6 },
  { w: 5, h: 5 },
];

function cellKey(r, c) {
  return `${r}-${c}`;
}

export default function QuarryRoom({
  levelData,
  completedThisLevel,
  skipsLeft = 0,
  onUseSkip,
  onComplete,
}) {
  const challenge = levelData.quarryChallenge;
  const [selectedCells, setSelectedCells] = useState(() => new Set());
  const [dragOrigin, setDragOrigin] = useState(null);
  const [isDraggingRect, setIsDraggingRect] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [justMined, setJustMined] = useState(false);

  const [bonusShape, setBonusShape] = useState(null);

  useEffect(() => {
    setSelectedCells(new Set());
    setFeedback(null);
    setShowHint(false);
    setJustMined(false);
    setBonusShape(null);
  }, [levelData.level]);

  const activeTargetArea = bonusShape ? bonusShape.w * bonusShape.h : challenge.targetArea;
  const activeTargetPerimeter = bonusShape
    ? 2 * (bonusShape.w + bonusShape.h)
    : challenge.targetPerimeter;
  const activeHint = bonusShape
    ? `Try a ${bonusShape.w} × ${bonusShape.h} rectangle! Area = ${bonusShape.w * bonusShape.h}, Perimeter = ${2 * (bonusShape.w + bonusShape.h)}.`
    : challenge.hint;

  const handleNewBonusPuzzle = () => {
    soundEngine.playHint();
    const pick = BONUS_SHAPES[Math.floor(Math.random() * BONUS_SHAPES.length)];
    setBonusShape(pick);
    setSelectedCells(new Set());
    setFeedback(null);
    setShowHint(false);
    setJustMined(false);
  };

  useEffect(() => {
    const handlePointerUp = () => {
      setDragOrigin(null);
      setIsDraggingRect(false);
    };
    window.addEventListener('pointerup', handlePointerUp);
    return () => window.removeEventListener('pointerup', handlePointerUp);
  }, []);

  const metrics = useMemo(() => {
    const count = selectedCells.size;
    if (count === 0) {
      return { area: 0, perimeter: 0, isSolidRect: false, width: 0, height: 0 };
    }

    let minR = GRID_SIZE;
    let maxR = -1;
    let minC = GRID_SIZE;
    let maxC = -1;
    let exposedEdges = 0;

    selectedCells.forEach((key) => {
      const [r, c] = key.split('-').map(Number);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;

      if (!selectedCells.has(cellKey(r - 1, c))) exposedEdges += 1;
      if (!selectedCells.has(cellKey(r + 1, c))) exposedEdges += 1;
      if (!selectedCells.has(cellKey(r, c - 1))) exposedEdges += 1;
      if (!selectedCells.has(cellKey(r, c + 1))) exposedEdges += 1;
    });

    const width = maxC - minC + 1;
    const height = maxR - minR + 1;
    return {
      area: count,
      perimeter: exposedEdges,
      isSolidRect: count === width * height,
      width,
      height,
    };
  }, [selectedCells]);

  const handleCellPointerDown = (r, c) => {
    setFeedback(null);
    setDragOrigin({ r, c });
    setIsDraggingRect(false);
  };

  const handleCellPointerEnter = (r, c) => {
    if (!dragOrigin) return;
    if (dragOrigin.r !== r || dragOrigin.c !== c || isDraggingRect) {
      setIsDraggingRect(true);
      const minR = Math.min(dragOrigin.r, r);
      const maxR = Math.max(dragOrigin.r, r);
      const minC = Math.min(dragOrigin.c, c);
      const maxC = Math.max(dragOrigin.c, c);
      const next = new Set();
      for (let rr = minR; rr <= maxR; rr += 1) {
        for (let cc = minC; cc <= maxC; cc += 1) {
          next.add(cellKey(rr, cc));
        }
      }
      setSelectedCells(next);
    }
  };

  const handleCellClick = (r, c) => {
    if (isDraggingRect) return;
    setFeedback(null);
    const key = cellKey(r, c);
    setSelectedCells((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
        soundEngine.playTileTap(false);
      } else {
        next.add(key);
        soundEngine.playTileTap(true);
      }
      return next;
    });
  };

  const handleClear = () => {
    soundEngine.playClick();
    setSelectedCells(new Set());
    setFeedback(null);
    setJustMined(false);
  };

  const handleMine = () => {
    if (metrics.area === 0) {
      soundEngine.playGentleOops();
      setFeedback({ type: 'coach', text: 'Tap or drag tiles on the grid first!' });
      return;
    }

    if (!metrics.isSolidRect) {
      soundEngine.playGentleOops();
      setFeedback({
        type: 'coach',
        text: 'Fill any gaps so your tiles make one solid rectangle!',
      });
      return;
    }

    const areaMatch = metrics.area === activeTargetArea;
    const perimMatch = metrics.perimeter === activeTargetPerimeter;

    if (areaMatch && perimMatch) {
      soundEngine.playSuccess();
      setJustMined(true);
      const isBonus = completedThisLevel || Boolean(bonusShape);
      setFeedback({
        type: 'success',
        text: isBonus
          ? `Bonus ${metrics.width} × ${metrics.height} crystal! +10 Acorn Coins!`
          : `CRACK-SPARKLE! You mined ${challenge.crystalName}! (+${challenge.rewardXp} XP, +${challenge.rewardCoins} Coins)`,
      });
      onComplete({
        xp: isBonus ? 0 : challenge.rewardXp,
        coins: isBonus ? 10 : challenge.rewardCoins,
        item: isBonus ? null : challenge.rewardItem,
      });
      return;
    }

    soundEngine.playGentleOops();
    if (areaMatch && !perimMatch) {
      setFeedback({
        type: 'coach',
        text: `Area ${metrics.area} is right! Now reshape it so the Perimeter is ${activeTargetPerimeter} (yours is ${metrics.perimeter}).`,
      });
      return;
    }

    if (!areaMatch && perimMatch) {
      setFeedback({
        type: 'coach',
        text: `Perimeter ${metrics.perimeter} is right! Adjust the tiles so Area is ${activeTargetArea} (yours is ${metrics.area}).`,
      });
      return;
    }

    const moreOrFewer = metrics.area < activeTargetArea ? 'more' : 'fewer';
    setFeedback({
      type: 'coach',
      text: `Try ${moreOrFewer} tiles! Goal: Area ${activeTargetArea}, Perimeter ${activeTargetPerimeter}.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Visual Goal Card */}
      <div className="lg:col-span-5 space-y-4">
        <div className="webtoon-card bg-white rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-3.5">
            <AllyAvatar speaker={challenge.ally} size={68} />
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold text-stone-900 leading-tight">
                {challenge.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-sm font-extrabold text-amber-800">
                  +{challenge.rewardXp} XP • +{challenge.rewardCoins} Coins
                </span>
                {completedThisLevel && (
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold bg-emerald-200 border-2 border-stone-800 rounded-full px-2.5 py-0.5">
                    <CheckCircle2 className="w-4 h-4" /> Done
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="text-base font-bold text-stone-800 bg-amber-50 border-2 border-stone-800 rounded-2xl p-3.5">
            Make a solid rectangle to mine <strong>{challenge.crystalName}</strong>:
          </p>

          {/* Big Clear Target Clues */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-sky-100 border-2 border-stone-800 rounded-2xl p-4 text-center shadow-[3px_3px_0px_#292524]">
              <p className="text-sm font-extrabold uppercase text-stone-700">Area</p>
              <p className="font-display text-4xl font-bold text-stone-900 mt-1">
                {activeTargetArea}
              </p>
              <p className="text-sm font-bold text-stone-600">tiles inside</p>
            </div>
            <div className="bg-amber-100 border-2 border-stone-800 rounded-2xl p-4 text-center shadow-[3px_3px_0px_#292524]">
              <p className="text-sm font-extrabold uppercase text-stone-700">Perimeter</p>
              <p className="font-display text-4xl font-bold text-stone-900 mt-1">
                {activeTargetPerimeter}
              </p>
              <p className="text-sm font-bold text-stone-600">outside edges</p>
            </div>
          </div>

          {/* Live Check */}
          <div className="grid grid-cols-2 gap-3 text-base font-bold">
            <div
              className={`rounded-xl border-2 border-stone-800 px-3.5 py-2.5 flex items-center justify-between ${
                metrics.area === activeTargetArea && metrics.area > 0
                  ? 'bg-emerald-200'
                  : 'bg-stone-50'
              }`}
            >
              <span>Yours</span>
              <span className="font-display text-2xl">{metrics.area}</span>
            </div>
            <div
              className={`rounded-xl border-2 border-stone-800 px-3.5 py-2.5 flex items-center justify-between ${
                metrics.perimeter === activeTargetPerimeter && metrics.perimeter > 0
                  ? 'bg-emerald-200'
                  : 'bg-stone-50'
              }`}
            >
              <span>Yours</span>
              <span className="font-display text-2xl">{metrics.perimeter}</span>
            </div>
          </div>

          {/* Collapsible Hint + Bonus Puzzle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setShowHint((v) => !v);
              }}
              className="text-base font-extrabold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1.5 underline decoration-2 underline-offset-2 cursor-pointer"
            >
              <Lightbulb className="w-5 h-5" />
              {showHint ? 'Hide Hint' : 'Need a Hint?'}
            </button>
            {completedThisLevel && (
              <button
                type="button"
                onClick={handleNewBonusPuzzle}
                className="webtoon-btn bg-sky-200 hover:bg-sky-100 rounded-xl px-3 py-1.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-4 h-4" /> New Bonus Puzzle
              </button>
            )}
          </div>
          {showHint && (
            <div className="bg-yellow-100 border-2 border-stone-800 rounded-xl p-3.5 text-base font-bold text-stone-800">
              {activeHint}
            </div>
          )}
        </div>
      </div>

      {/* Right: Big 6x6 Patio Grid */}
      <div className="lg:col-span-7 webtoon-card bg-stone-200 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h4 className="font-display text-xl font-bold text-stone-900">
            Tap or Drag Flagstones
            {metrics.isSolidRect && (
              <span className="ml-2 inline-block bg-emerald-200 border-2 border-stone-800 rounded-full px-3 py-0.5 text-sm">
                {metrics.width} × {metrics.height}
              </span>
            )}
          </h4>
          <button
            type="button"
            onClick={handleClear}
            className="webtoon-btn bg-white hover:bg-stone-100 rounded-xl px-4 py-2 text-sm font-extrabold text-stone-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Clear
          </button>
        </div>

        <div
          className="bg-emerald-900/20 border-2 border-stone-800 rounded-2xl p-3 sm:p-4 select-none touch-none"
          aria-label="6 by 6 patio flagstone grid"
        >
          <div className="grid grid-cols-6 gap-2 max-w-[440px] mx-auto">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
              const r = Math.floor(idx / GRID_SIZE);
              const c = idx % GRID_SIZE;
              const key = cellKey(r, c);
              const isSelected = selectedCells.has(key);

              const topEdge = isSelected && !selectedCells.has(cellKey(r - 1, c));
              const bottomEdge = isSelected && !selectedCells.has(cellKey(r + 1, c));
              const leftEdge = isSelected && !selectedCells.has(cellKey(r, c - 1));
              const rightEdge = isSelected && !selectedCells.has(cellKey(r, c + 1));

              return (
                <button
                  key={key}
                  type="button"
                  onPointerDown={() => handleCellPointerDown(r, c)}
                  onPointerEnter={() => handleCellPointerEnter(r, c)}
                  onClick={() => handleCellClick(r, c)}
                  style={{
                    backgroundColor: isSelected ? challenge.crystalColor : undefined,
                  }}
                  className={`relative aspect-square rounded-xl border-2 transition-all flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'border-stone-900 shadow-[2px_2px_0px_#292524] scale-[1.02]'
                      : 'bg-stone-100 hover:bg-amber-50 border-stone-500/70'
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`Row ${r + 1} Column ${c + 1}`}
                >
                  {topEdge && (
                    <span className="pointer-events-none absolute -top-1 left-1 right-1 h-1.5 rounded-full bg-amber-300 border border-stone-900" />
                  )}
                  {bottomEdge && (
                    <span className="pointer-events-none absolute -bottom-1 left-1 right-1 h-1.5 rounded-full bg-amber-300 border border-stone-900" />
                  )}
                  {leftEdge && (
                    <span className="pointer-events-none absolute -left-1 top-1 bottom-1 w-1.5 rounded-full bg-amber-300 border border-stone-900" />
                  )}
                  {rightEdge && (
                    <span className="pointer-events-none absolute -right-1 top-1 bottom-1 w-1.5 rounded-full bg-amber-300 border border-stone-900" />
                  )}

                  {isSelected ? (
                    <svg
                      viewBox="0 0 32 32"
                      className={`w-7 h-7 drop-shadow-sm ${justMined ? 'animate-bounce' : ''}`}
                    >
                      <polygon
                        points="16,3 27,13 22,28 10,28 5,13"
                        fill="#FFFFFF"
                        fillOpacity="0.68"
                        stroke="#292524"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-stone-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-4 rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${
              feedback.type === 'success'
                ? 'bg-emerald-200 text-stone-900'
                : 'bg-amber-100 text-stone-800'
            }`}
          >
            <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleMine}
            className="webtoon-btn flex-1 bg-amber-400 hover:bg-amber-300 text-stone-900 font-display font-bold text-xl py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <Pickaxe className="w-6 h-6" />
            {completedThisLevel ? 'Mine Bonus Crystal!' : 'Mine Crystal!'}
          </button>
          {!completedThisLevel && skipsLeft > 0 && onUseSkip && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playChirp();
                soundEngine.playSuccess();
                onUseSkip({
                  xp: challenge.rewardXp,
                  coins: challenge.rewardCoins,
                  item: challenge.rewardItem,
                });
              }}
              className="webtoon-btn bg-emerald-200 hover:bg-emerald-100 text-stone-900 font-display font-bold text-base py-3.5 px-4 rounded-2xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Feather className="w-5 h-5" /> Skip ({skipsLeft})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
