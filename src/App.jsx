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
  ShoppingBag,
  NotebookPen,
} from 'lucide-react';
import { soundEngine } from './utils/soundEngine';
import {
  STUDIO_LEVELS,
  ROOM_META,
  FRIENDS_AND_ENEMIES,
  REUNION_LEVEL_DATA,
  PLUMAGE_OPTIONS,
  getSkinStagePower,
  getAllChallengeKeys,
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
import MarbleJarActivity from './components/MarbleJarActivity';
import CelebrationTraderModal, {
  NestItemArt,
  LAVA_LAMP_THEMES,
} from './components/CelebrationTraderModal';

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
  unlockedAccessories: [],
  unlockedAbilities: [],
  unlockedNestItems: [],
  futureNotes: '',
  lavaLampTheme: 0,
  skipsLeft: 0,
  skipsEarnedTotal: 0,
  foundBestFriend: false,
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
      unlockedAccessories: Array.isArray(parsed.unlockedAccessories)
        ? parsed.unlockedAccessories
        : [],
      unlockedAbilities: Array.isArray(parsed.unlockedAbilities)
        ? parsed.unlockedAbilities
        : [],
      unlockedNestItems: Array.isArray(parsed.unlockedNestItems)
        ? parsed.unlockedNestItems
        : [],
      futureNotes: typeof parsed.futureNotes === 'string' ? parsed.futureNotes : '',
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
  const [timesMode, setTimesMode] = useState('reindeer');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [showEditBird, setShowEditBird] = useState(false);
  const [cutsceneModal, setCutsceneModal] = useState({
    open: false,
    level: 0,
    isLevelUp: false,
    isReunion: false,
  });
  const [showcaseTab, setShowcaseTab] = useState('roadmap');
  const [justSaved, setJustSaved] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showTraderModal, setShowTraderModal] = useState(false);
  const [blanketTucked, setBlanketTucked] = useState(false);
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

  const highestLevelData = STUDIO_LEVELS[gameState.level] || STUDIO_LEVELS[0];
  const activeLevelIndex =
    selectedLevel !== null && selectedLevel <= gameState.level
      ? selectedLevel
      : gameState.level;
  const currentLevelData = STUDIO_LEVELS[activeLevelIndex] || STUDIO_LEVELS[0];
  const nextLevelData = STUDIO_LEVELS[gameState.level + 1] || null;

  useEffect(() => {
    if (gameState.profile && gameState.level > gameState.seenCutsceneLevel) {
      setSelectedLevel(null);
      setCutsceneModal({
        open: true,
        level: gameState.level,
        isLevelUp: gameState.level > 0,
        isReunion: false,
      });
    }
  }, [gameState.profile, gameState.level, gameState.seenCutsceneLevel]);

  // Trigger Grand Reunion Ceremony when ALL challenges across all 12 levels are completed!
  useEffect(() => {
    if (!gameState.profile || gameState.foundBestFriend) return;
    const allKeys = getAllChallengeKeys();
    const allDone = allKeys.every((k) => Boolean(gameState.completedChallenges[k]));
    if (allDone) {
      setGameState((prev) => ({
        ...prev,
        foundBestFriend: true,
        craftedJewelry: prev.craftedJewelry.includes('Best Friends Forever Crown')
          ? prev.craftedJewelry
          : ['Best Friends Forever Crown', ...prev.craftedJewelry],
      }));
      setCutsceneModal({
        open: true,
        level: 99,
        isLevelUp: true,
        isReunion: true,
      });
    }
  }, [gameState.profile, gameState.completedChallenges, gameState.foundBestFriend]);

  useEffect(() => {
    if (
      activeRoom !== 'times' &&
      activeRoom !== 'training' &&
      activeRoom !== 'marbles' &&
      !currentLevelData.unlockedRooms.includes(activeRoom)
    ) {
      setActiveRoom('quarry');
    }
  }, [currentLevelData, activeRoom]);

  const xpFloor = highestLevelData.xpRequired;
  const xpCeiling = nextLevelData ? nextLevelData.xpRequired : highestLevelData.nextXp;
  const xpPercent = nextLevelData
    ? Math.min(100, Math.max(0, Math.round(((gameState.xp - xpFloor) / (xpCeiling - xpFloor)) * 100)))
    : 100;

  const handleSaveProfile = (newProfile) => {
    setGameState((prev) => ({ ...prev, profile: newProfile }));
    setShowEditBird(false);
  };

  const handleCloseCutscene = () => {
    const closingLevel = cutsceneModal.level;
    const wasReunion = cutsceneModal.isReunion;
    const wasLevelUp = cutsceneModal.isLevelUp;
    setCutsceneModal((prev) => ({ ...prev, open: false }));
    if (!wasReunion) {
      setGameState((prev) => ({
        ...prev,
        seenCutsceneLevel: Math.max(prev.seenCutsceneLevel, closingLevel),
      }));
    }
    // Pipwick the Celebration Trader visits right after every Level-Up Celebration!
    if (wasLevelUp && !wasReunion) {
      setShowTraderModal(true);
    }
  };

  const getSkinPower = (profileObj, energyVal = 40) =>
    getSkinStagePower(profileObj?.plumage, energyVal).active;

  const handleRoomReward = (roomKey, { xp = 0, coins = 0, item = null }) => {
    const challengeKey = `${activeLevelIndex}-${roomKey}`;
    setGameState((prev) => {
      const skin = getSkinPower(prev.profile, prev.bushtitEnergy ?? 40);
      const hasCoinMagnet = prev.unlockedAbilities.includes('coin-magnet');
      const hasEnergySurge = prev.unlockedAbilities.includes('energy-surge');
      const bonusCoins = (hasCoinMagnet ? 5 : 0) + (skin.bonusCoins || 0);
      const bonusXp = skin.bonusXp || 0;
      const bonusEnergy = (hasEnergySurge ? 15 : 5) + (skin.bonusEnergy || 0);
      const foodGain = 1 + (skin.bonusFoodPack || 0);
      const nextXp = prev.xp + xp + bonusXp;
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
        coins: Math.max(0, prev.coins + coins + bonusCoins),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + bonusEnergy),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + foodGain),
        craftedJewelry: nextJewelry,
        producePantry: nextProduce,
        completedChallenges: {
          ...prev.completedChallenges,
          [challengeKey]: true,
        },
      };
    });
  };

  const handleUseSkip = (roomKey, { xp = 0, coins = 0, item = null }) => {
    if ((gameState.skipsLeft ?? 0) <= 0) return;
    const challengeKey = `${activeLevelIndex}-${roomKey}`;
    setGameState((prev) => {
      if ((prev.skipsLeft ?? 0) <= 0) return prev;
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
        coins: prev.coins + coins,
        skipsLeft: prev.skipsLeft - 1,
        craftedJewelry: nextJewelry,
        completedChallenges: {
          ...prev.completedChallenges,
          [challengeKey]: true,
        },
      };
    });
  };

  const handleTraderOffer = ({ offer, payWith }) => {
    setGameState((prev) => {
      const nextFood =
        payWith === 'food'
          ? Math.max(0, (prev.freeFoodLeft ?? 12) - offer.foodCost)
          : prev.freeFoodLeft ?? 12;
      const nextCoins =
        payWith === 'coins'
          ? Math.max(0, prev.coins - offer.coinCost)
          : prev.coins;

      if (offer.kind === 'accessory') {
        const nextAccessories = prev.unlockedAccessories.includes(offer.itemId)
          ? prev.unlockedAccessories
          : [...prev.unlockedAccessories, offer.itemId];
        return {
          ...prev,
          freeFoodLeft: nextFood,
          coins: nextCoins,
          unlockedAccessories: nextAccessories,
          profile: prev.profile ? { ...prev.profile, gear: offer.itemId } : prev.profile,
        };
      }

      if (offer.kind === 'nest-item') {
        const nextNest = prev.unlockedNestItems.includes(offer.itemId)
          ? prev.unlockedNestItems
          : [...prev.unlockedNestItems, offer.itemId];
        return {
          ...prev,
          freeFoodLeft: nextFood,
          coins: nextCoins,
          unlockedNestItems: nextNest,
        };
      }

      if (offer.kind === 'ability') {
        const nextAbilities = prev.unlockedAbilities.includes(offer.itemId)
          ? prev.unlockedAbilities
          : [...prev.unlockedAbilities, offer.itemId];
        return {
          ...prev,
          freeFoodLeft: nextFood,
          coins: nextCoins,
          unlockedAbilities: nextAbilities,
        };
      }

      if (offer.kind === 'skip' && (prev.skipsEarnedTotal ?? 0) < 3) {
        return {
          ...prev,
          freeFoodLeft: nextFood,
          coins: nextCoins,
          skipsLeft: (prev.skipsLeft ?? 0) + 1,
          skipsEarnedTotal: (prev.skipsEarnedTotal ?? 0) + 1,
        };
      }

      return prev;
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
      const skin = getSkinPower(prev.profile, prev.bushtitEnergy ?? 40);
      const bonusCoins = (prev.unlockedAbilities.includes('coin-magnet') ? 5 : 0) + (skin.bonusCoins || 0);
      const bonusEnergy = (prev.unlockedAbilities.includes('energy-surge') ? 10 : 0) + (skin.bonusEnergy || 0);
      const nextXp = prev.xp + xp + (skin.bonusXp || 0);
      const computedLevel = getLevelForXp(nextXp);
      const nextJewelry =
        item && !prev.craftedJewelry.includes(item)
          ? [item, ...prev.craftedJewelry]
          : prev.craftedJewelry;

      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins + bonusCoins),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + bonusEnergy),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + 1 + (skin.bonusFoodPack || 0)),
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
      const nextJewelry =
        pack.luckyJewel && !prev.craftedJewelry.includes(pack.luckyJewel)
          ? [pack.luckyJewel, ...prev.craftedJewelry]
          : prev.craftedJewelry;
      const currentFree = prev.freeFoodLeft ?? 12;
      const nextFreeFood =
        pack.cost === 0
          ? Math.max(0, currentFree - 1)
          : pack.refillCrumbs
            ? Math.min(15, currentFree + pack.refillCrumbs)
            : currentFree;
      const skin = getSkinPower(prev.profile, prev.bushtitEnergy ?? 40);
      const extraEnergy =
        (prev.unlockedAbilities.includes('energy-surge') ? 10 : 0) +
        (skin.snackEnergyBonus || 0);
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins - pack.cost + (pack.luckyCoins || 0)),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + pack.energy + extraEnergy),
        freeFoodLeft: nextFreeFood,
        craftedJewelry: nextJewelry,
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
      const skin = getSkinPower(prev.profile, prev.bushtitEnergy ?? 40);
      const bonusCoins = (prev.unlockedAbilities.includes('coin-magnet') ? 5 : 0) + (skin.bonusCoins || 0);
      const nextXp = prev.xp + xp + (skin.bonusXp || 0);
      const computedLevel = getLevelForXp(nextXp);
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins + bonusCoins),
        bushtitEnergy: Math.min(300, (prev.bushtitEnergy ?? 40) + 10 + (skin.bonusEnergy || 0)),
        freeFoodLeft: Math.min(15, (prev.freeFoodLeft ?? 12) + 1 + (skin.bonusFoodPack || 0)),
      };
    });
  };

  const handleMarbleJarComplete = ({ won, xp, coins, foodPackBonus = 0 }) => {
    setGameState((prev) => {
      const skin = getSkinPower(prev.profile, prev.bushtitEnergy ?? 40);
      const bonusCoins = won
        ? (prev.unlockedAbilities.includes('coin-magnet') ? 5 : 0) + (skin.bonusCoins || 0)
        : 0;
      const nextXp = prev.xp + xp + (won ? skin.bonusXp || 0 : 0);
      const computedLevel = getLevelForXp(nextXp);
      return {
        ...prev,
        xp: nextXp,
        level: computedLevel,
        coins: Math.max(0, prev.coins + coins + bonusCoins),
        bushtitEnergy: Math.min(
          300,
          (prev.bushtitEnergy ?? 40) + (won ? 12 + (skin.bonusEnergy || 0) : 4)
        ),
        freeFoodLeft: Math.min(
          15,
          (prev.freeFoodLeft ?? 12) + foodPackBonus + (won ? skin.bonusFoodPack || 0 : 0)
        ),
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
                eyeColorId={gameState.profile.eyeColor}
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
                  className={`${highestLevelData.badgeBg} border-2 border-stone-800 rounded-full px-3 py-0.5 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]`}
                >
                  {gameState.level === 0 ? 'Training' : `Lv.${gameState.level}`} •{' '}
                  {highestLevelData.badge}
                </span>
                <span
                  title={getSkinPower(gameState.profile, gameState.bushtitEnergy ?? 40).desc}
                  className="bg-fuchsia-200 border-2 border-stone-800 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]"
                >
                  ⚡ {getBushtitEvolution(gameState.bushtitEnergy ?? 40, gameState.profile.plumage).stageLabel} ({gameState.bushtitEnergy ?? 40}⚡) •{' '}
                  {getSkinPower(gameState.profile, gameState.bushtitEnergy ?? 40).name}
                </span>
              </div>
              <p className="text-sm font-bold text-stone-600 mt-1 truncate">
                {currentLevelData.location}
                {selectedLevel !== null && selectedLevel < gameState.level && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedLevel(null);
                    }}
                    className="ml-2 inline-block bg-amber-200 border border-stone-800 rounded-full px-2 py-0.5 text-xs font-extrabold text-stone-900 cursor-pointer"
                  >
                    Visiting Lv.{selectedLevel} • Back to Lv.{gameState.level}
                  </button>
                )}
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
                setShowTraderModal(true);
              }}
              title="Visit Pipwick's Celebration Trader Wagon"
              className="webtoon-btn bg-fuchsia-200 hover:bg-fuchsia-100 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Trader</span>
            </button>

            {gameState.unlockedNestItems.includes('future-notepad') && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playHint();
                  setShowcaseTab('collection');
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
                title="Open your Future-Self Tip Notepad"
                className="webtoon-btn bg-yellow-200 hover:bg-yellow-100 rounded-xl px-3 py-2.5 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <NotebookPen className="w-4 h-4" />
                <span>My Notes</span>
              </button>
            )}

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
        {/* Festive Christmas Countdown Event Banner (Until Christmas!) */}
        <div className="rounded-2xl border-2 border-stone-900 bg-gradient-to-r from-red-200 via-white to-emerald-200 px-4 py-3 shadow-[4px_4px_0px_#292524] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <span className="text-2xl" aria-hidden="true">🎄</span>
            <div>
              <p className="font-display font-bold text-base sm:text-lg text-stone-900 leading-tight">
                Christmas Event (Until Dec 25!): Reindeer Times Tables + Christmas &amp; Reindeer Bushtit Skins!
              </p>
              <p className="text-xs sm:text-sm font-bold text-stone-700">
                Count the reindeer, multiply, and write your answer with &ldquo;reindeer&rdquo;!
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTimesMode('reindeer');
                setActiveRoom('times');
              }}
              className="webtoon-btn bg-red-400 hover:bg-red-300 text-stone-900 font-display font-bold text-sm px-4 py-2 rounded-xl cursor-pointer"
            >
              🦌 Play Reindeer ×!
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowEditBird(true);
              }}
              className="webtoon-btn bg-emerald-300 hover:bg-emerald-200 text-stone-900 font-display font-bold text-sm px-4 py-2 rounded-xl cursor-pointer"
            >
              🎅 Try Holiday Skins
            </button>
          </div>
        </div>

        {/* Room Navigation Tabs */}
        <nav
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          aria-label="Studio Rooms"
        >
          {ROOM_META.map((room) => {
            const isUnlocked =
              room.id === 'times' ||
              room.id === 'training' ||
              room.id === 'marbles' ||
              currentLevelData.unlockedRooms.includes(room.id);
            const isActive = activeRoom === room.id;
            const isClearedThisLevel =
              room.id === 'times'
                ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].every(
                    (m) => Boolean(gameState.masteredFacts?.[`12x${m}`])
                  )
                : room.id === 'training' || room.id === 'marbles'
                  ? false
                  : Boolean(gameState.completedChallenges[`${activeLevelIndex}-${room.id}`]);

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
                gameState.completedChallenges[`${activeLevelIndex}-quarry`]
              )}
              skipsLeft={gameState.skipsLeft ?? 0}
              onUseSkip={(reward) => handleUseSkip('quarry', reward)}
              onComplete={(reward) => handleRoomReward('quarry', reward)}
            />
          )}

          {activeRoom === 'lab' && currentLevelData.labRecipe && (
            <PaintJar
              levelData={currentLevelData}
              completedThisLevel={Boolean(
                gameState.completedChallenges[`${activeLevelIndex}-lab`]
              )}
              skipsLeft={gameState.skipsLeft ?? 0}
              onUseSkip={(reward) => handleUseSkip('lab', reward)}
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
                gameState.completedChallenges[`${activeLevelIndex}-market`]
              )}
              skipsLeft={gameState.skipsLeft ?? 0}
              onUseSkip={(reward) => handleUseSkip('market', reward)}
              onComplete={(reward) => handleRoomReward('market', reward)}
              onBushtitTrade={handleBushtitTrade}
            />
          )}

          {activeRoom === 'times' && (
            <TimesTableDojo
              profile={gameState.profile}
              energy={gameState.bushtitEnergy ?? 40}
              masteredFacts={gameState.masteredFacts}
              initialMode={timesMode}
              onFactSolved={handleTimesTableSolved}
              onReindeerSolved={handleDrillSolved}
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

          {activeRoom === 'marbles' && (
            <MarbleJarActivity
              profile={gameState.profile}
              energy={gameState.bushtitEnergy ?? 40}
              onRoundComplete={handleMarbleJarComplete}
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
              <div className="space-y-5">
                {/* Interactive Cozy Nest Items from Pipwick's Celebration Wagon */}
                {gameState.unlockedNestItems.length > 0 && (
                  <div className="bg-gradient-to-br from-fuchsia-50 via-amber-50 to-sky-50 border-2 border-stone-800 rounded-2xl p-4 space-y-4">
                    <h4 className="font-display font-bold text-xl text-stone-900">
                      Cozy Nest Special Items
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. Interactive Glowing Lava Lamp */}
                      {gameState.unlockedNestItems.includes('lava-lamp') && (
                        <div className="bg-white border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt
                            itemId="lava-lamp"
                            lavaThemeIndex={gameState.lavaLampTheme || 0}
                            size={72}
                          />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Glowing Lava Lamp
                            </p>
                            <p className="text-sm font-bold text-purple-800">
                              Color:{' '}
                              {
                                LAVA_LAMP_THEMES[
                                  (gameState.lavaLampTheme || 0) % LAVA_LAMP_THEMES.length
                                ].name
                              }
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playPour(true, ((gameState.lavaLampTheme || 0) % 4) + 3);
                                setGameState((prev) => ({
                                  ...prev,
                                  lavaLampTheme: ((prev.lavaLampTheme || 0) + 1) % LAVA_LAMP_THEMES.length,
                                }));
                              }}
                              className="webtoon-btn mt-2 bg-fuchsia-200 hover:bg-fuchsia-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              Switch Glow Color!
                            </button>
                          </div>
                        </div>
                      )}

                      {/* 2. Interactive Patchwork Star Blanket */}
                      {gameState.unlockedNestItems.includes('cozy-blanket') && (
                        <div className="bg-white border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt itemId="cozy-blanket" size={72} />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Patchwork Star Blanket
                            </p>
                            <p className="text-sm font-bold text-stone-600">
                              {blanketTucked
                                ? `Zzz... ${gameState.profile.name} is snuggly & cozy!`
                                : 'Super soft starlight quilt for naps!'}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playHint();
                                soundEngine.playChirp();
                                setBlanketTucked((v) => !v);
                              }}
                              className="webtoon-btn mt-2 bg-sky-200 hover:bg-sky-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              {blanketTucked ? 'Wake Up Bushtit!' : 'Tuck Bushtit In!'}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* 3. Interactive Crystal Wind Chime */}
                      {gameState.unlockedNestItems.includes('wind-chime') && (
                        <div className="bg-white border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt itemId="wind-chime" size={72} />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Crystal Wind Chime
                            </p>
                            <p className="text-sm font-bold text-stone-600">
                              Play sparkly courtyard quartz bells!
                            </p>
                            <button
                              type="button"
                              onClick={() => soundEngine.playSuccess()}
                              className="webtoon-btn mt-2 bg-teal-200 hover:bg-teal-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              Ring Chimes! 🎵
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Holiday Red-Green-White Item 1: Candy-Cane Snow Globe */}
                      {gameState.unlockedNestItems.includes('snow-globe') && (
                        <div className="bg-red-50 border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt itemId="snow-globe" size={72} />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Candy-Cane Snow Globe
                            </p>
                            <p className="text-sm font-bold text-emerald-800">
                              Red, green &amp; white winter wonderland!
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playHint();
                                soundEngine.playSuccess();
                              }}
                              className="webtoon-btn mt-2 bg-red-200 hover:bg-red-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              Shake Snowflakes! ❄️
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Holiday Red-Green-White Item 2: Peppermint Cocoa Mug */}
                      {gameState.unlockedNestItems.includes('holiday-cocoa') && (
                        <div className="bg-white border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt itemId="holiday-cocoa" size={72} />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Peppermint Cocoa Mug
                            </p>
                            <p className="text-sm font-bold text-rose-700">
                              Warm cocoa with marshmallows &amp; holly!
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playPour(true, 6);
                                soundEngine.playChirp();
                              }}
                              className="webtoon-btn mt-2 bg-emerald-200 hover:bg-emerald-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              Sip Hot Cocoa! ☕
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Holiday Red-Green-White Item 3: Holly Twinkle Garland */}
                      {gameState.unlockedNestItems.includes('holiday-garland') && (
                        <div className="bg-emerald-50 border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] flex items-center gap-4">
                          <NestItemArt itemId="holiday-garland" size={72} />
                          <div className="flex-1">
                            <p className="font-display font-bold text-lg text-stone-900">
                              Holly Twinkle Garland
                            </p>
                            <p className="text-sm font-bold text-emerald-900">
                              Festive evergreen wreath with red bows!
                            </p>
                            <button
                              type="button"
                              onClick={() => soundEngine.playLevelUpCeremony()}
                              className="webtoon-btn mt-2 bg-rose-200 hover:bg-rose-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-900 cursor-pointer"
                            >
                              Play Holiday Jingle! 🎄
                            </button>
                          </div>
                        </div>
                      )}

                      {/* 4. Interactive Future-Self Tip Notepad */}
                      {gameState.unlockedNestItems.includes('future-notepad') && (
                        <div className="md:col-span-2 bg-yellow-50 border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] space-y-2.5">
                          <div className="flex items-center gap-3">
                            <NestItemArt itemId="future-notepad" size={48} />
                            <div>
                              <p className="font-display font-bold text-lg text-stone-900">
                                Tips for My Future Self (Auto-Saved!)
                              </p>
                              <p className="text-xs font-bold text-stone-600">
                                Write down math tricks, 12× reminders, or secret notes for next time you play!
                              </p>
                            </div>
                          </div>
                          <textarea
                            rows={3}
                            value={gameState.futureNotes || ''}
                            onChange={(e) =>
                              setGameState((prev) => ({
                                ...prev,
                                futureNotes: e.target.value,
                              }))
                            }
                            placeholder="Example: 12 × 6 = 72! Remember to split 12 into 10 + 2..."
                            className="w-full bg-white rounded-xl border-2 border-stone-800 p-3 text-base font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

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
                activeLevel={activeLevelIndex}
                profile={gameState.profile}
                energy={gameState.bushtitEnergy ?? 40}
                completedChallenges={gameState.completedChallenges}
                foundBestFriend={Boolean(gameState.foundBestFriend)}
                onTravelToLevel={(lvl) => {
                  setSelectedLevel(lvl === gameState.level ? null : lvl);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectStoryLevel={(lvl) =>
                  setCutsceneModal({
                    open: true,
                    level: lvl,
                    isLevelUp: false,
                    isReunion: false,
                  })
                }
                onReplayReunion={() =>
                  setCutsceneModal({
                    open: true,
                    level: 99,
                    isLevelUp: true,
                    isReunion: true,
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
              unlockedAccessories={gameState.unlockedAccessories}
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

      {/* Pipwick the Traveling Celebration Trader (arrives after every Level-Up Celebration!) */}
      {showTraderModal && (
        <CelebrationTraderModal
          profile={gameState.profile}
          foodPacks={gameState.freeFoodLeft ?? 12}
          coins={gameState.coins}
          unlockedAccessories={gameState.unlockedAccessories}
          unlockedAbilities={gameState.unlockedAbilities}
          unlockedNestItems={gameState.unlockedNestItems}
          skipsLeft={gameState.skipsLeft ?? 0}
          skipsEarnedTotal={gameState.skipsEarnedTotal ?? 0}
          onTradeOffer={handleTraderOffer}
          onClose={() => setShowTraderModal(false)}
        />
      )}

      {/* Automatic 3-Panel Webtoon Level-Up & Grand Reunion Ceremony */}
      {cutsceneModal.open && (
        <WebtoonCutsceneModal
          levelData={
            cutsceneModal.isReunion
              ? REUNION_LEVEL_DATA
              : STUDIO_LEVELS[cutsceneModal.level]
          }
          profile={gameState.profile}
          energy={gameState.bushtitEnergy ?? 40}
          isLevelUp={cutsceneModal.isLevelUp}
          onClose={handleCloseCutscene}
        />
      )}
    </div>
  );
}
