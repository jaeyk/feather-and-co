import React, { useState, useEffect, useMemo } from 'react';
import {
  FlaskConical,
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  Feather,
} from 'lucide-react';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

function GlowGermSprite({ name, delay = '0s', left = '50%', top = '50%' }) {
  return (
    <div
      className="pointer-events-none absolute animate-float-germ"
      style={{ left, top, animationDelay: delay }}
      title={name}
    >
      <svg width="26" height="26" viewBox="0 0 28 28">
        <circle
          cx="14"
          cy="14"
          r="10"
          fill="#FFFFFF"
          fillOpacity="0.9"
          stroke="#292524"
          strokeWidth="2"
        />
        <circle cx="10.5" cy="13" r="1.8" fill="#292524" />
        <circle cx="17.5" cy="13" r="1.8" fill="#292524" />
        <path
          d="M11 17 Q14 19.5 17 17"
          fill="none"
          stroke="#292524"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="8" cy="15.5" r="1.4" fill="#FDA4AF" />
        <circle cx="20" cy="15.5" r="1.4" fill="#FDA4AF" />
      </svg>
    </div>
  );
}

export default function PaintJar({
  levelData,
  completedThisLevel,
  skipsLeft = 0,
  onUseSkip,
  onComplete,
}) {
  const recipe = levelData.labRecipe;
  const [pours, setPours] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [showFractionRuler, setShowFractionRuler] = useState(false);

  useEffect(() => {
    if (!recipe) return;
    const initial = {};
    recipe.ingredients.forEach((ing) => {
      initial[ing.id] = 0;
    });
    setPours(initial);
    setFeedback(null);
    setShowFractionRuler(false);
  }, [levelData.level, recipe]);

  const totalTicks = useMemo(() => {
    if (!recipe) return 0;
    return recipe.ingredients.reduce((sum, ing) => sum + (pours[ing.id] || 0), 0);
  }, [pours, recipe]);

  if (!recipe) return null;

  const beakerTicks = recipe.beakerTicks;

  const adjustPour = (ingredientId, delta) => {
    setFeedback(null);
    setPours((prev) => {
      const current = prev[ingredientId] || 0;
      const nextVal = current + delta;
      if (nextVal < 0) return prev;
      if (delta > 0 && totalTicks >= beakerTicks) {
        soundEngine.playGentleOops();
        setFeedback({
          type: 'coach',
          text: `Jar is full (${beakerTicks}/${beakerTicks})! Tap − to pour a drop out.`,
        });
        return prev;
      }
      soundEngine.playPour(delta > 0, totalTicks + delta);
      return { ...prev, [ingredientId]: nextVal };
    });
  };

  const handleEmptyJar = () => {
    soundEngine.playClick();
    const empty = {};
    recipe.ingredients.forEach((ing) => {
      empty[ing.id] = 0;
    });
    setPours(empty);
    setFeedback(null);
  };

  const handleBrew = () => {
    if (totalTicks < beakerTicks) {
      soundEngine.playGentleOops();
      const remaining = beakerTicks - totalTicks;
      setFeedback({
        type: 'coach',
        text: `Add ${remaining} more ${remaining === 1 ? 'drop' : 'drops'} to fill the jar to ${beakerTicks}/${beakerTicks}!`,
      });
      return;
    }

    const mismatch = recipe.ingredients.find(
      (ing) => (pours[ing.id] || 0) !== ing.targetTicks
    );

    if (mismatch) {
      soundEngine.playGentleOops();
      const moreOrLess = (pours[mismatch.id] || 0) < mismatch.targetTicks ? 'more' : 'less';
      setFeedback({
        type: 'coach',
        text: `Almost! ${mismatch.name} needs ${moreOrLess} to match ${mismatch.displayFraction}.`,
      });
      return;
    }

    soundEngine.playSuccess();
    const isBonus = completedThisLevel;
    setFeedback({
      type: 'success',
      text: isBonus
        ? 'Bonus Glow-Germ glaze! +10 Acorn Coins!'
        : `BLOOP-SPARKLE! You crafted ${recipe.rewardItem}! (+${recipe.rewardXp} XP, +${recipe.rewardCoins} Coins)`,
    });
    onComplete({
      xp: isBonus ? 0 : recipe.rewardXp,
      coins: isBonus ? 10 : recipe.rewardCoins,
      item: isBonus ? null : recipe.rewardItem,
    });
  };

  const pouredLayers = recipe.ingredients.filter((ing) => (pours[ing.id] || 0) > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Big Clean Recipe Controls */}
      <div className="lg:col-span-7 webtoon-card bg-white rounded-3xl p-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <AllyAvatar speaker={recipe.ally} size={68} />
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-bold text-stone-900 leading-tight">
              {recipe.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="text-sm font-extrabold text-teal-800">
                +{recipe.rewardXp} XP • +{recipe.rewardCoins} Coins
              </span>
              {completedThisLevel && (
                <span className="inline-flex items-center gap-1 text-sm font-extrabold bg-emerald-200 border-2 border-stone-800 rounded-full px-2.5 py-0.5">
                  <CheckCircle2 className="w-4 h-4" /> Done
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="text-base font-bold text-stone-800 bg-teal-50 border-2 border-stone-800 rounded-2xl p-3.5">
          Pour each color to match the recipe and fill the beaker to{' '}
          <strong>
            {beakerTicks}/{beakerTicks}
          </strong>
          !
        </p>

        {recipe.isEquivalentMode && (
          <div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setShowFractionRuler((v) => !v);
              }}
              className="text-base font-extrabold text-indigo-800 hover:text-indigo-950 inline-flex items-center gap-1.5 underline decoration-2 underline-offset-2 cursor-pointer"
            >
              <Lightbulb className="w-5 h-5" />
              {showFractionRuler ? 'Hide Fraction Helper' : 'Show Fraction Helper'}
            </button>
            {showFractionRuler && (
              <div className="mt-2 bg-indigo-50 border-2 border-stone-800 rounded-2xl p-3 flex flex-wrap gap-2 text-base font-extrabold text-stone-900">
                {beakerTicks === 12 ? (
                  <>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/6 = 2/12
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/4 = 3/12
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/3 = 4/12
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/2 = 6/12
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      2/3 = 8/12
                    </span>
                  </>
                ) : beakerTicks === 10 ? (
                  <>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/5 = 2/10 = 0.2
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      2/5 = 4/10 = 0.4
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/2 = 5/10 = 0.5
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      3/5 = 6/10 = 0.6
                    </span>
                  </>
                ) : (
                  <>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/4 = 2/8
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      1/2 = 4/8
                    </span>
                    <span className="bg-white border-2 border-stone-800 rounded-lg px-3 py-1">
                      3/4 = 6/8
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        <div className="space-y-3">
          {recipe.ingredients.map((ing) => {
            const count = pours[ing.id] || 0;
            return (
              <div
                key={ing.id}
                className={`rounded-2xl border-2 border-stone-800 p-4 shadow-[3px_3px_0px_#292524] flex flex-wrap items-center justify-between gap-3 ${ing.lightBg}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-xl border-2 border-stone-800 shrink-0 shadow-[2px_2px_0px_#292524]"
                    style={{ backgroundColor: ing.color }}
                  />
                  <div>
                    <p className="font-display font-bold text-lg text-stone-900 leading-tight">
                      {ing.name}
                    </p>
                    <p className="text-base font-extrabold text-stone-700 mt-1">
                      Goal:{' '}
                      <span className="inline-block bg-white border-2 border-stone-800 rounded-lg px-2.5 py-0.5 font-display text-lg text-stone-900">
                        {ing.displayFraction}
                      </span>
                      <span className="ml-2 text-stone-600">
                        ({count}/{beakerTicks})
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustPour(ing.id, -1)}
                    disabled={count === 0}
                    className="webtoon-btn bg-white hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl px-3.5 py-2.5 font-extrabold text-base text-stone-900 inline-flex items-center gap-1 cursor-pointer"
                    aria-label={`Remove 1/${beakerTicks} of ${ing.name}`}
                  >
                    <Minus className="w-4 h-4" /> 1/{beakerTicks}
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustPour(ing.id, 1)}
                    className="webtoon-btn text-stone-900 font-extrabold text-base rounded-xl px-4 py-2.5 inline-flex items-center gap-1 cursor-pointer"
                    style={{ backgroundColor: ing.color }}
                    aria-label={`Add 1/${beakerTicks} of ${ing.name}`}
                  >
                    <Plus className="w-4 h-4" /> 1/{beakerTicks}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Interactive Thimble Beaker */}
      <div className="lg:col-span-5 webtoon-card bg-gradient-to-b from-teal-50 via-amber-50 to-stone-100 rounded-3xl p-5 sm:p-6 flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-3">
          <h4 className="font-display text-xl font-bold text-stone-900">
            Thimble Beaker ({totalTicks}/{beakerTicks})
          </h4>
          <button
            type="button"
            onClick={handleEmptyJar}
            className="webtoon-btn bg-white hover:bg-stone-100 rounded-xl px-3.5 py-2 text-sm font-extrabold text-stone-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Empty
          </button>
        </div>

        <div className="relative my-3 flex items-center justify-center w-full max-w-[320px]">
          <div className="h-[280px] flex flex-col justify-between pr-2.5 py-1 text-right select-none">
            {Array.from({ length: beakerTicks }).map((_, idx) => {
              const tickNum = beakerTicks - idx;
              const isLandmark =
                (beakerTicks === 8 && (tickNum === 2 || tickNum === 4 || tickNum === 6)) ||
                (beakerTicks === 10 && (tickNum === 2 || tickNum === 4 || tickNum === 5 || tickNum === 6)) ||
                (beakerTicks === 12 && (tickNum === 2 || tickNum === 3 || tickNum === 4 || tickNum === 6 || tickNum === 8));
              const landmarkText =
                beakerTicks === 12
                  ? tickNum === 6
                    ? '1/2'
                    : tickNum === 4
                      ? '1/3'
                      : tickNum === 8
                        ? '2/3'
                        : tickNum === 3
                          ? '1/4'
                          : tickNum === 2
                            ? '1/6'
                            : ''
                  : beakerTicks === 10
                    ? tickNum === 5
                      ? '1/2'
                      : tickNum === 2
                        ? '1/5'
                        : tickNum === 4
                          ? '2/5'
                          : tickNum === 6
                            ? '3/5'
                            : ''
                    : tickNum === 4
                      ? '1/2'
                      : tickNum === 2
                        ? '1/4'
                        : tickNum === 6
                          ? '3/4'
                          : '';

              return (
                <div
                  key={tickNum}
                  className="text-sm font-extrabold text-stone-800 leading-none flex items-center justify-end gap-1"
                >
                  <span>
                    {tickNum}/{beakerTicks}
                  </span>
                  {showFractionRuler && isLandmark && (
                    <span className="text-xs bg-indigo-200 border border-stone-800 rounded px-1.5 py-0.5 text-indigo-950">
                      {landmarkText}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative w-44 sm:w-48 h-[280px] bg-white/85 rounded-b-[2.2rem] rounded-t-xl border-[3px] border-stone-800 shadow-[5px_5px_0px_#292524] overflow-hidden flex flex-col-reverse">
            {pouredLayers.map((ing, layerIdx) => {
              const ticks = pours[ing.id] || 0;
              const heightPct = (ticks / beakerTicks) * 100;
              return (
                <div
                  key={ing.id}
                  style={{ height: `${heightPct}%`, backgroundColor: ing.color }}
                  className="relative w-full transition-all duration-300 ease-out border-t-2 border-stone-800/70 flex items-center justify-center overflow-hidden"
                >
                  <GlowGermSprite
                    name={ing.microbeName}
                    delay={`${layerIdx * 0.6}s`}
                    left={layerIdx % 2 === 0 ? '24%' : '58%'}
                    top="24%"
                  />
                  <span className="relative z-10 text-sm font-extrabold text-stone-900 bg-white/90 border border-stone-800 rounded-full px-2.5 py-0.5 shadow-sm">
                    {ticks}/{beakerTicks}
                  </span>
                </div>
              );
            })}

            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between">
              {Array.from({ length: beakerTicks }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full flex-1 border-b border-dashed border-stone-800/35 relative"
                >
                  <span className="absolute left-0 bottom-0 w-4 h-0.5 bg-stone-800" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute top-4 bottom-6 right-3 w-3 rounded-full bg-white/45 z-20" />
          </div>
        </div>

        {/* Live Equation */}
        <div className="w-full mt-3 bg-white border-2 border-stone-800 rounded-2xl p-3.5 shadow-[3px_3px_0px_#292524]">
          <div className="flex flex-wrap items-center justify-center gap-2 font-display text-lg sm:text-xl font-bold text-stone-900">
            {recipe.ingredients.map((ing, idx) => {
              const count = pours[ing.id] || 0;
              return (
                <React.Fragment key={ing.id}>
                  {idx > 0 && <span className="text-stone-500">+</span>}
                  <span
                    className="px-2.5 py-0.5 rounded-xl border-2 border-stone-800"
                    style={{ backgroundColor: count > 0 ? ing.color : '#F5F5F4' }}
                  >
                    {count}/{beakerTicks}
                  </span>
                </React.Fragment>
              );
            })}
            <span className="text-stone-500">=</span>
            <span
              className={`px-3 py-0.5 rounded-xl border-2 border-stone-800 ${
                totalTicks === beakerTicks ? 'bg-emerald-300' : 'bg-amber-100'
              }`}
            >
              {totalTicks}/{beakerTicks}
            </span>
          </div>
        </div>

        {feedback && (
          <div
            className={`w-full mt-3 rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${
              feedback.type === 'success'
                ? 'bg-emerald-200 text-stone-900'
                : 'bg-amber-100 text-stone-800'
            }`}
          >
            <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="w-full mt-4 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleBrew}
            className="webtoon-btn flex-1 bg-teal-400 hover:bg-teal-300 text-stone-900 font-display font-bold text-xl py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <FlaskConical className="w-6 h-6" />
            {completedThisLevel ? 'Brew Bonus Glaze!' : 'Brew Glaze!'}
          </button>
          {!completedThisLevel && skipsLeft > 0 && onUseSkip && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playChirp();
                soundEngine.playSuccess();
                onUseSkip({
                  xp: recipe.rewardXp,
                  coins: recipe.rewardCoins,
                  item: recipe.rewardItem,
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
