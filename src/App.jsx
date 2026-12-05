import React, { useState, useEffect } from 'react';
import {
  Coins,
  BookOpen,
  Pencil,
  Lock,
  Gem,
  Sprout,
  Users,
  ShieldAlert,
  Map,
  RotateCcw,
  Save,
  Check,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from './utils/soundEngine';
import {
  STUDIO_LEVELS,
  ROOM_META,
  FRIENDS_AND_ENEMIES,
  getLevelForXp,
} from './data/progressionData';
import BushtitCreator, { BushtitAvatar, getBushtitEvolution } from './components/BushtitCreator';
import QuarryRoom from './components/QuarryRoom';
import PaintJar from './components/PaintJar';
import SocraticMarket from './components/SocraticMarket';
import WebtoonCutsceneModal from './components/WebtoonCutsceneModal';
import NeighborhoodMap from './components/NeighborhoodMap';
import TimesTableDojo from './components/TimesTableDojo';
import TrainingZone from './components/TrainingZone';

const STORAGE_KEY = 'feather_and_co_studio_v1';

const DEFAULT_STATE = {
  profile: null,
  level: 0,
  xp: 0,
  coins: 10,
  craftedJewelry: [],
  producePantry: ['Planter Micro-Clover'],
  completedChallenges: {},
  masteredFacts: {},
  bushtitEnergy: 40,
  freeFoodLeft: 12,
  tradeCount: 0,
  seenCutsceneLevel: -1,
};

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      craftedJewelry: Array.isArray(parsed.craftedJewelry) ? parsed.craftedJewelry : [],
      producePantry: Array.isArray(parsed.producePantry)
        ? parsed.producePantry
        : DEFAULT_STATE.producePantry,
      completedChallenges:
        parsed.completedChallenges && typeof parsed.completedChallenges === 'object'
          ? parsed.completedChallenges
          : {},
      masteredFacts:
        parsed.masteredFacts && typeof parsed.masteredFacts === 'object'
          ? parsed.masteredFacts
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [gameState, setGameState] = useState(loadSavedState);
  const [activeRoom, setActiveRoom] = useState('quarry');
  const [showEditBird, setShowEditBird] = useState(false);
  const [cutsceneModal, setCutsceneModal] = useState({
    open: false,
    level: 0,
    isLevelUp: false,
  });
  const [showcaseTab, setShowcaseTab] = useState('roadmap');
  const [justSaved, setJustSaved] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [musicOn, setMusicOn] = useState(() => soundEngine.musicEnabled);
  const [sfxOn, setSfxOn] = useState(() => soundEngine.sfxEnabled);

  // Unlock Web Audio and begin cozy background music on first tap or keypress
  useEffect(() => {
    const unlockOnce = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce);
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    soundEngine.setMusicEnabled(next);
    if (next) soundEngine.playClick();
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundEngine.setSfxEnabled(next);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [gameState]);

  const currentLevelData = STUDIO_LEVELS[gameState.level] || STUDIO_LEVELS[0];
  const nextLevelData = STUDIO_LEVELS[gameState.level + 1] || null;

  useEffect(() => {
    if (gameState.profile && gameState.level > gameState.seenCutsceneLevel) {
      setCutsceneModal({
        open: true,
        level: gameState.level,
        isLevelUp: gameState.level > 0,
      });
    }
  }, [gameState.profile, gameState.level, gameState.seenCutsceneLevel]);

  useEffect(() => {
    if (
      activeRoom !== 'times' &&
      activeRoom !== 'training' &&
      !currentLevelData.unlockedRooms.includes(activeRoom)
    ) {
      setActiveRoom('quarry');
    }
  }, [currentLevelData, activeRoom]);

  const xpFloor = currentLevelData.xpRequired;
  const xpCeiling = nextLevelData ? nextLevelData.xpRequired : currentLevelData.nextXp;
  const xpPercent = nextLevelData
    ? Math.min(100, Math.max(0, Math.round(((gameState.xp - xpFloor) / (xpCeiling - xpFloor)) * 100)))
    : 100;

  const handleSaveProfile = (newProfile) => {
    setGameState((prev) => ({ ...prev, profile: newProfile }));
    setShowEditBird(false);
  };

  const handleCloseCutscene = () => {
    setCutsceneModal((prev) => ({ ...prev, open: false }));
    setGameState((prev) => ({
      ...prev,
      seenCutsceneLevel: Math.max(prev.seenCutsceneLevel, cutsceneModal.level),
    }));
  };

  const handleRoomReward = (roomKey, { xp = 0, coins = 0, item = null }) => {
    const challengeKey = `${gameState.level}-${roomKey}`;
    setGameState((prev) => {
      const nextXp = prev.xp + xp;
      const computedLevel = getLevelForXp(nextXp);
      const nextJewelry =
        item && !prev.craftedJewelry.includes(item)
          ? [item, ...prev.craftedJewelry]
          : prev.craftedJewelry;

      const produceBonus =
        !prev.completedChallenges[challengeKey] && roomKey === 'quarry'
          ? 'Dewy Patio Berries'
          : !prev.completedChallenges[challengeKey] && roomKey === 'lab'
            ? 'Glow-Nectar Drops'
            : null;

      const nextProduce =
        produceBonus && !prev.producePantry.includes(produceBonus)
          ? [produceBonus, ...prev.producePantry]
          : prev.producePantry;

      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + 1),
        craftedJewelry: nextJewelry,
        producePantry: nextProduce,
        completedChallenges: {
          ...prev.completedChallenges,
          [challengeKey]: true,
        },
      };
    });
  };

  const handleBushtitTrade = ({
    coinDelta,
    xpReward,
    produceGained,
    jewelGained,
  }) => {
    setGameState((prev) => {
      const nextXp = prev.xp + xpReward;
      const computedLevel = getLevelForXp(nextXp);
      const nextProduce =
        produceGained && !prev.producePantry.includes(produceGained)
          ? [produceGained, ...prev.producePantry]
          : prev.producePantry;
      const nextJewelry =
        jewelGained && !prev.craftedJewelry.includes(jewelGained)
          ? [jewelGained, ...prev.craftedJewelry]
          : prev.craftedJewelry;

      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coinDelta),
        craftedJewelry: nextJewelry,
        producePantry: nextProduce,
        tradeCount: prev.tradeCount + 1,
      };
    });
  };

  const handleTimesTableSolved = ({ factKey, xp = 10, coins = 5, item = null }) => {
    setGameState((prev) => {
      const nextXp = prev.xp + xp;
      const computedLevel = getLevelForXp(nextXp);
      const nextJewelry =
        item && !prev.craftedJewelry.includes(item)
          ? [item, ...prev.craftedJewelry]
          : prev.craftedJewelry;

      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + 1),
        craftedJewelry: nextJewelry,
        masteredFacts: {
          ...prev.masteredFacts,
          [factKey]: true,
        },
      };
    });
  };

  const handleFeedPack = (pack) => {
    setGameState((prev) => {
      const nextXp = prev.xp + pack.xp;
      const computedLevel = getLevelForXp(nextXp);
      const nextProduce = !prev.producePantry.includes(pack.name)
        ? [pack.name, ...prev.producePantry]
        : prev.producePantry;
      const nextFreeFood =
        pack.cost === 0
          ? Math.max(0, (prev.freeFoodLeft ?? 12) - 1)
          : prev.freeFoodLeft ?? 12;
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins - pack.cost),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + pack.energy),
        freeFoodLeft: nextFreeFood,
        producePantry: nextProduce,
      };
    });
  };

  const handleServeDrink = ({ xp, coins, energy, drinkName }) => {
    setGameState((prev) => {
      const nextXp = prev.xp + xp;
      const computedLevel = getLevelForXp(nextXp);
      const nextProduce =
        drinkName && !prev.producePantry.includes(drinkName)
          ? [drinkName, ...prev.producePantry]
          : prev.producePantry;
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + energy),
        producePantry: nextProduce,
      };
    });
  };

  const handleDrillSolved = ({ xp, coins }) => {
    setGameState((prev) => {
      const nextXp = prev.xp + xp;
      const computedLevel = getLevelForXp(nextXp);
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + 10),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + 1),
      };
    });
  };

  const handleManualSave = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
      soundEngine.playSuccess();
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 2000);
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleConfirmReset = () => {
    soundEngine.playClick();
    window.localStorage.removeItem(STORAGE_KEY);
    setGameState(DEFAULT_STATE);
    setActiveRoom('quarry');
    setShowResetConfirm(false);
    setCutsceneModal({ open: false, level: 0, isLevelUp: false });
  };

  // Clean, uncluttered first-time onboarding
  if (!gameState.profile) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto w-full mb-5 text-center">
          <div className="flex justify-center gap-2 mb-3">
            <button
              type="button"
              onClick={toggleMusic}
              className={`webtoon-btn rounded-xl px-3.5 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                musicOn ? 'bg-violet-200 text-stone-900' : 'bg-stone-200 text-stone-600'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>{musicOn ? 'Music On' : 'Music Off'}</span>
            </button>
            <button
              type="button"
              onClick={toggleSfx}
              className={`webtoon-btn rounded-xl px-3.5 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                sfxOn ? 'bg-amber-200 text-stone-900' : 'bg-stone-200 text-stone-600'
              }`}
            >
              {sfxOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{sfxOn ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </div>
          <span className="inline-block bg-amber-200 border-2 border-stone-800 rounded-full px-4 py-1 text-sm font-extrabold shadow-[2px_2px_0px_#292524] mb-2">
            Become the Top Bushtit!
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            Grow Your Bushtit!
          </h1>
        </div>
        <BushtitCreator profile={null} currentLevel={0} onSave={handleSaveProfile} />
        <footer className="max-w-4xl mx-auto w-full mt-8 text-center">
          <p className="inline-block bg-white/90 border-2 border-stone-800 rounded-full px-5 py-2 text-sm font-extrabold text-stone-700 shadow-[2px_2px_0px_#292524]">
            Created by Jae Yeon Kim (father) and Jane Kim (daughter)
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-14">
      {/* Top Explorer Header */}
      <header className="sticky top-0 z-30 bg-amber-50/95 backdrop-blur-sm border-b-[3px] border-stone-800 shadow-[0_4px_0px_rgba(41,37,36,0.12)]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setShowEditBird(true)}
              className="rounded-2xl border-2 border-stone-800 bg-white p-1 shadow-[3px_3px_0px_#292524] hover:-translate-y-0.5 transition-transform cursor-pointer"
              title="Edit your Bushtit"
            >
              <BushtitAvatar
                plumageId={gameState.profile.plumage}
                gearId={gameState.profile.gear}
                energy={gameState.bushtitEnergy ?? 40}
                size={60}
              />
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-stone-900 leading-none">
                  {gameState.profile.name}
                </h1>
                <span
                  className={`${currentLevelData.badgeBg} border-2 border-stone-800 rounded-full px-3 py-0.5 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]`}
                >
                  {gameState.level === 0 ? 'Training' : `Lv.${gameState.level}`} •{' '}
                  {currentLevelData.badge}
                </span>
                <span className="bg-fuchsia-200 border-2 border-stone-800 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]">
                  ⚡ {getBushtitEvolution(gameState.bushtitEnergy ?? 40, gameState.profile.plumage).formLabel} ({gameState.bushtitEnergy ?? 40}⚡)
                </span>
              </div>
              <p className="text-sm font-bold text-stone-600 mt-1 truncate">
                {currentLevelData.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Explorer XP Progress Bar */}
            <div className="flex-1 min-w-[200px] sm:w-56 bg-white border-2 border-stone-800 rounded-2xl px-3.5 py-2 shadow-[2px_2px_0px_#292524]">
              <div className="flex items-center justify-between text-sm font-extrabold text-stone-700 mb-1">
                <span>XP</span>
                <span>
                  {nextLevelData
                    ? `${gameState.xp} / ${nextLevelData.xpRequired}`
                    : `${gameState.xp} MAX`}
                </span>
              </div>
              <div className="w-full h-3.5 bg-stone-200 rounded-full border-2 border-stone-800 overflow-hidden">
                <div
                  style={{ width: `${xpPercent}%` }}
                  className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-400 animate-shimmer-bar transition-all duration-500 ease-out"
                />
              </div>
            </div>

            {/* Acorn Coins */}
            <div className="bg-amber-200 border-2 border-stone-800 rounded-2xl px-4 py-2.5 shadow-[2px_2px_0px_#292524] flex items-center gap-1.5 font-display text-lg font-bold text-stone-900">
              <Coins className="w-5 h-5 text-amber-800" />
              <span>{gameState.coins}</span>
            </div>

            <button
              type="button"
              onClick={toggleMusic}
              title={musicOn ? 'Turn background music off' : 'Turn background music on'}
              className={`webtoon-btn rounded-xl px-3 py-2.5 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                musicOn ? 'bg-violet-200 hover:bg-violet-100 text-stone-900' : 'bg-stone-200 text-stone-600'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>{musicOn ? 'Music' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSfx}
              title={sfxOn ? 'Turn sound effects off' : 'Turn sound effects on'}
              className={`webtoon-btn rounded-xl px-3 py-2.5 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                sfxOn ? 'bg-amber-100 hover:bg-amber-200 text-stone-900' : 'bg-stone-200 text-stone-600'
              }`}
            >
              {sfxOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{sfxOn ? 'SFX' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCutsceneModal({
                  open: true,
                  level: gameState.level,
                  isLevelUp: false,
                });
              }}
              title="Read this level's story again"
              className="webtoon-btn bg-sky-200 hover:bg-sky-100 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Story</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowEditBird(true);
              }}
              className="webtoon-btn bg-white hover:bg-amber-100 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit Bird</span>
            </button>

            <button
              type="button"
              onClick={handleManualSave}
              className={`webtoon-btn rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer ${
                justSaved ? 'bg-emerald-300' : 'bg-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {justSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{justSaved ? 'Saved!' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowResetConfirm(true);
              }}
              className="webtoon-btn bg-rose-100 hover:bg-rose-200 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace — Straight into the interactive rooms! */}
      <main className="max-w-6xl mx-auto px-4 pt-5 space-y-6">
        {/* Room Navigation Tabs */}
        <nav
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          aria-label="Studio Rooms"
        >
          {ROOM_META.map((room) => {
            const isUnlocked =
              room.id === 'times' ||
              room.id === 'training' ||
              currentLevelData.unlockedRooms.includes(room.id);
            const isActive = activeRoom === room.id;
            const isClearedThisLevel =
              room.id === 'times'
                ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].every(
                    (m) => Boolean(gameState.masteredFacts?.[`12x${m}`])
                  )
                : room.id === 'training'
                  ? false
                  : Boolean(gameState.completedChallenges[`${gameState.level}-${room.id}`]);

            return (
              <button
                key={room.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked) {
                    soundEngine.playClick();
                    setActiveRoom(room.id);
                  }
                }}
                className={`text-left rounded-2xl border-2 border-stone-800 p-4 transition-all flex items-center justify-between gap-2 ${
                  !isUnlocked
                    ? 'bg-stone-200/90 text-stone-500 cursor-not-allowed'
                    : isActive
                      ? `${room.accent} shadow-[5px_5px_0px_#292524] -translate-y-0.5 cursor-pointer`
                      : 'bg-white hover:bg-amber-50 shadow-[3px_3px_0px_#292524] cursor-pointer'
                }`}
              >
                <span className="font-display font-bold text-lg sm:text-xl text-stone-900">
                  {room.tabLabel}
                </span>
                {!isUnlocked ? (
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold bg-stone-300 border border-stone-800 rounded-full px-3 py-0.5 text-stone-700 shrink-0">
                    <Lock className="w-4 h-4" /> Lv.{room.requiredLevel}
                  </span>
                ) : isClearedThisLevel ? (
                  <span className="text-sm font-extrabold bg-emerald-300 border border-stone-800 rounded-full px-3 py-0.5 text-stone-900 shrink-0">
                    Done ✓
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Active Room */}
        <section>
          {activeRoom === 'quarry' && (
            <QuarryRoom
              levelData={currentLevelData}
              completedThisLevel={Boolean(
                gameState.completedChallenges[`${gameState.level}-quarry`]
              )}
              onComplete={(reward) => handleRoomReward('quarry', reward)}
            />
          )}

          {activeRoom === 'lab' && currentLevelData.labRecipe && (
            <PaintJar
              levelData={currentLevelData}
              completedThisLevel={Boolean(
                gameState.completedChallenges[`${gameState.level}-lab`]
              )}
              onComplete={(reward) => handleRoomReward('lab', reward)}
            />
          )}

          {activeRoom === 'market' && currentLevelData.marketQuest && (
            <SocraticMarket
              levelData={currentLevelData}
              coins={gameState.coins}
              craftedJewelry={gameState.craftedJewelry}
              producePantry={gameState.producePantry}
              completedThisLevel={Boolean(
                gameState.completedChallenges[`${gameState.level}-market`]
              )}
              onComplete={(reward) => handleRoomReward('market', reward)}
              onBushtitTrade={handleBushtitTrade}
            />
          )}

          {activeRoom === 'times' && (
            <TimesTableDojo
              profile={gameState.profile}
              energy={gameState.bushtitEnergy ?? 40}
              masteredFacts={gameState.masteredFacts}
              onFactSolved={handleTimesTableSolved}
            />
          )}

          {activeRoom === 'training' && (
            <TrainingZone
              profile={gameState.profile}
              coins={gameState.coins}
              energy={gameState.bushtitEnergy ?? 40}
              freeFoodLeft={gameState.freeFoodLeft ?? 12}
              onFeedPack={handleFeedPack}
              onServeDrink={handleServeDrink}
              onDrillSolved={handleDrillSolved}
            />
          )}
        </section>

        {/* Clean Visual Backpack, Friends & Enemies, and Map */}
        <section className="webtoon-card bg-white rounded-3xl overflow-hidden">
          <div className="bg-stone-100 border-b-2 border-stone-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowcaseTab('roadmap');
                }}
                className={`webtoon-btn rounded-xl px-4 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                  showcaseTab === 'roadmap' ? 'bg-teal-200' : 'bg-white'
                }`}
              >
                <Map className="w-4 h-4" /> Neighborhood Map ({Math.min(STUDIO_LEVELS.length, gameState.level + 1)}/{STUDIO_LEVELS.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowcaseTab('collection');
                }}
                className={`webtoon-btn rounded-xl px-4 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                  showcaseTab === 'collection' ? 'bg-amber-300' : 'bg-white'
                }`}
              >
                <Gem className="w-4 h-4" /> Backpack ({gameState.craftedJewelry.length + gameState.producePantry.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowcaseTab('cast');
                }}
                className={`webtoon-btn rounded-xl px-4 py-2 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                  showcaseTab === 'cast' ? 'bg-rose-200' : 'bg-white'
                }`}
              >
                <Users className="w-4 h-4" /> Friends &amp; Enemies
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="text-sm font-extrabold text-stone-500 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          <div className="p-5">
            {showcaseTab === 'collection' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-amber-50 border-2 border-stone-800 rounded-2xl p-4">
                  <h4 className="font-display font-bold text-lg text-stone-900 flex items-center gap-2 mb-2.5">
                    <Gem className="w-5 h-5 text-amber-700" /> Jewels
                  </h4>
                  {gameState.craftedJewelry.length === 0 ? (
                    <p className="text-base font-bold text-stone-600">
                      Mine a crystal in the Quarry!
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {gameState.craftedJewelry.map((jewel) => (
                        <span
                          key={jewel}
                          className="bg-white border-2 border-stone-800 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]"
                        >
                          ✦ {jewel}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-emerald-50 border-2 border-stone-800 rounded-2xl p-4">
                  <h4 className="font-display font-bold text-lg text-stone-900 flex items-center gap-2 mb-2.5">
                    <Sprout className="w-5 h-5 text-emerald-700" /> Produce
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {gameState.producePantry.map((produce) => (
                      <span
                        key={produce}
                        className="bg-white border-2 border-stone-800 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]"
                      >
                        ✿ {produce}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {showcaseTab === 'cast' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {FRIENDS_AND_ENEMIES.map((entry) => {
                  const unlocked = gameState.level >= entry.level;
                  return (
                    <div
                      key={entry.level}
                      className={`rounded-2xl border-2 border-stone-800 p-4 ${
                        unlocked ? 'bg-amber-50/70' : 'bg-stone-100 opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-extrabold bg-white border border-stone-800 rounded-full px-3 py-0.5">
                          {entry.level === 0 ? 'Training' : `Level ${entry.level}`}
                        </span>
                        {!unlocked && (
                          <span className="text-sm font-extrabold text-stone-500 inline-flex items-center gap-1">
                            <Lock className="w-4 h-4" /> Locked
                          </span>
                        )}
                      </div>

                      {unlocked ? (
                        <div className="space-y-2 text-sm">
                          <div className="bg-emerald-100 border border-stone-800 rounded-xl p-3 font-extrabold text-emerald-950">
                            Friend: {entry.friend.name}
                          </div>
                          <div className="bg-rose-100 border border-stone-800 rounded-xl p-3 font-extrabold text-rose-950 flex items-center gap-1.5">
                            <ShieldAlert className="w-4 h-4 shrink-0" /> Enemy: {entry.enemy.name}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm font-bold text-stone-500">
                          Level up to meet new friends &amp; rivals!
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {showcaseTab === 'roadmap' && (
              <NeighborhoodMap
                currentLevel={gameState.level}
                profile={gameState.profile}
                energy={gameState.bushtitEnergy ?? 40}
                onSelectStoryLevel={(lvl) =>
                  setCutsceneModal({
                    open: true,
                    level: lvl,
                    isLevelUp: false,
                  })
                }
              />
            )}
          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 mt-10 text-center">
        <p className="inline-block bg-white/90 border-2 border-stone-800 rounded-full px-5 py-2 text-sm font-extrabold text-stone-700 shadow-[2px_2px_0px_#292524]">
          Created by Jae Yeon Kim (father) and Jane Kim (daughter)
        </p>
      </footer>

      {/* Edit Bird Modal */}
      {showEditBird && (
        <div
          className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Bushtit Explorer"
        >
          <div className="my-auto w-full flex justify-center">
            <BushtitCreator
              profile={gameState.profile}
              currentLevel={gameState.level}
              currentEnergy={gameState.bushtitEnergy ?? 40}
              onSave={handleSaveProfile}
              isModal
              onClose={() => setShowEditBird(false)}
            />
          </div>
        </div>
      )}

      {/* Kid-Friendly Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Reset Game Confirmation"
        >
          <div className="w-full max-w-md bg-amber-50 rounded-3xl border-[3px] border-stone-900 shadow-[8px_8px_0px_#292524] overflow-hidden">
            <div className="bg-rose-200 border-b-[3px] border-stone-900 px-6 py-4">
              <h2 className="font-display text-2xl font-bold text-stone-900">
                Start Over?
              </h2>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-lg font-bold text-stone-800">
                This will reset your Bushtit, coins, and jewels back to the start.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="webtoon-btn flex-1 bg-white hover:bg-stone-100 text-stone-900 font-display font-bold text-lg py-3 px-4 rounded-2xl cursor-pointer"
                >
                  Keep Playing
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="webtoon-btn flex-1 bg-rose-400 hover:bg-rose-300 text-stone-900 font-display font-bold text-lg py-3 px-4 rounded-2xl cursor-pointer"
                >
                  Yes, Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Automatic 3-Panel Webtoon Level-Up Cutscene */}
      {cutsceneModal.open && (
        <WebtoonCutsceneModal
          levelData={STUDIO_LEVELS[cutsceneModal.level]}
          profile={gameState.profile}
          energy={gameState.bushtitEnergy ?? 40}
          isLevelUp={cutsceneModal.isLevelUp}
          onClose={handleCloseCutscene}
        />
      )}
    </div>
  );
}
