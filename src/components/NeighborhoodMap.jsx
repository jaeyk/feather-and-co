import React from 'react';
import { Lock, Compass, BookOpen, Heart, Trees, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  STUDIO_LEVELS,
  getLevelChallengeKeys,
  getAllChallengeKeys,
} from '../data/progressionData';
import { BushtitAvatar } from './BushtitCreator';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

const BIOMES = [
  { id: 'courtyard', label: '1. Courtyard & Bushes', levels: [0, 1, 2], pillBg: 'bg-amber-200' },
  { id: 'oak', label: '2. Oak Grove', levels: [3, 4, 5], pillBg: 'bg-lime-200' },
  { id: 'willow', label: '3. Willow Creek', levels: [6, 7], pillBg: 'bg-cyan-200' },
  { id: 'pine', label: '4. Meadow & Pine Ridge', levels: [8, 9], pillBg: 'bg-emerald-200' },
  { id: 'enchanted', label: '5. Enchanted Forest', levels: [10, 11], pillBg: 'bg-fuchsia-200' },
];

const MAP_NODES = [
  {
    level: 0,
    biome: 'Courtyard',
    shortName: 'Cracked Planter',
    mathTag: 'Squares & Area',
    friendLabel: 'Glow-Germs',
    friendAvatarType: 'ally',
    friendSpeaker: 'Sparrow',
    x: 92,
    y: 492,
    fill: '#FDBA74',
  },
  {
    level: 1,
    biome: 'Courtyard',
    shortName: 'Rain Barrel Lab',
    mathTag: 'Fourths & Arrays',
    friendLabel: 'Downy Woodpecker',
    friendAvatarType: 'ally',
    friendSpeaker: 'Downy Woodpecker',
    x: 225,
    y: 472,
    fill: '#5EEAD4',
  },
  {
    level: 2,
    biome: 'Courtyard',
    shortName: 'Courtyard Wall',
    mathTag: 'Sixths & Change',
    friendLabel: 'Chickadee & Toby',
    friendAvatarType: 'bushtit',
    plumage: 'classic-grey',
    gear: 'none',
    x: 365,
    y: 452,
    fill: '#FDA4AF',
  },
  {
    level: 3,
    biome: 'Oak Grove',
    shortName: 'Porch Steps',
    mathTag: 'Time & Profit',
    friendLabel: 'Mr. Barnaby & Mina',
    friendAvatarType: 'ally',
    friendSpeaker: 'Mr. Barnaby',
    x: 530,
    y: 478,
    fill: '#BEF264',
  },
  {
    level: 4,
    biome: 'Oak Grove',
    shortName: 'Oak Branch',
    mathTag: 'Eighths',
    friendLabel: 'Prof. Pippin & Bramble',
    friendAvatarType: 'ally',
    friendSpeaker: 'Professor Pippin',
    x: 705,
    y: 438,
    fill: '#A5B4FC',
  },
  {
    level: 5,
    biome: 'Oak Grove',
    shortName: 'Glass Sunroom',
    mathTag: 'Royal Vaults',
    friendLabel: 'Duchess Athena & Pippa',
    friendAvatarType: 'ally',
    friendSpeaker: 'Duchess Athena',
    x: 865,
    y: 360,
    fill: '#FDE047',
  },
  {
    level: 6,
    biome: 'Willow Creek',
    shortName: 'Starlight Dome',
    mathTag: 'Decimals & Sharing',
    friendLabel: 'Five-Yard Flock',
    friendAvatarType: 'bushtit',
    plumage: 'twilight-lavender',
    gear: 'loupe',
    x: 645,
    y: 318,
    fill: '#D8B4FE',
  },
  {
    level: 7,
    biome: 'Willow Creek',
    shortName: 'Willow Brook',
    mathTag: 'Creek Division (÷)',
    friendLabel: 'Fern & Oliver Otter',
    friendAvatarType: 'bushtit',
    plumage: 'classic-grey',
    gear: 'headlamp',
    x: 350,
    y: 318,
    fill: '#67E8F9',
  },
  {
    level: 8,
    biome: 'Pine Ridge',
    shortName: 'Sunflower Trail',
    mathTag: 'Meadow Seeds (÷)',
    friendLabel: 'Sunny & Meadowlark',
    friendAvatarType: 'bushtit',
    plumage: 'sunlit-oat',
    gear: 'beret',
    x: 565,
    y: 215,
    fill: '#FDE047',
  },
  {
    level: 9,
    biome: 'Pine Ridge',
    shortName: 'Pine-Peak Canopy',
    mathTag: 'All-Biome Champion',
    friendLabel: 'Pinecone & Snowy Owl',
    friendAvatarType: 'bushtit',
    plumage: 'cinnamon-chest',
    gear: 'loupe',
    x: 830,
    y: 195,
    fill: '#6EE7B7',
  },
  {
    level: 10,
    biome: 'Enchanted Forest',
    shortName: 'Glow-Mushroom Gate',
    mathTag: 'Twelfths & 18=18',
    friendLabel: 'Luma & Fireflies',
    friendAvatarType: 'bushtit',
    plumage: 'twilight-lavender',
    gear: 'loupe',
    x: 425,
    y: 105,
    fill: '#F0ABFC',
  },
  {
    level: 11,
    biome: 'Enchanted Forest',
    shortName: 'Ancient Glow-Tree',
    mathTag: 'Enchanted Guardian',
    friendLabel: 'Elder Luna-Owl',
    friendAvatarType: 'ally',
    friendSpeaker: 'Duchess Athena',
    x: 175,
    y: 115,
    fill: '#C4B5FD',
  },
];

/* --- Reusable Webtoon SVG Trees, Bushes & Enchanted Flora --- */
function OakTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-7" y="4" width="14" height="32" rx="4" fill="#92400E" stroke="#292524" strokeWidth="2.4" />
      <circle cx="-18" cy="-2" r="19" fill="#4ADE80" stroke="#292524" strokeWidth="2.4" />
      <circle cx="18" cy="-2" r="19" fill="#22C55E" stroke="#292524" strokeWidth="2.4" />
      <circle cx="0" cy="-16" r="23" fill="#86EFAC" stroke="#292524" strokeWidth="2.4" />
    </g>
  );
}

function PineTree({ x, y, scale = 1, snowy = false }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-5" y="14" width="10" height="18" rx="2" fill="#78350F" stroke="#292524" strokeWidth="2.2" />
      <polygon points="0,-32 -24,18 24,18" fill="#059669" stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="0,-42 -19,2 19,2" fill="#10B981" stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="0,-52 -13,-14 13,-14" fill="#34D399" stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
      {snowy && (
        <polygon points="0,-52 -7,-31 0,-27 7,-31" fill="#F8FAFC" stroke="#292524" strokeWidth="1.6" strokeLinejoin="round" />
      )}
    </g>
  );
}

function WillowTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-4 32 Q-6 8 0 -6 Q6 8 4 32 Z" fill="#78350F" stroke="#292524" strokeWidth="2.4" />
      <ellipse cx="0" cy="-12" rx="28" ry="18" fill="#34D399" stroke="#292524" strokeWidth="2.4" />
      <path
        d="M-22 -4 Q-26 12 -20 24 M-11 -2 Q-14 14 -10 26 M0 0 Q0 16 2 28 M12 -2 Q15 14 11 26 M22 -4 Q26 12 20 24"
        fill="none"
        stroke="#047857"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function EnchantedTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Swirling mystical silver-bark trunk */}
      <path
        d="M-8 34 Q-10 10 -4 -6 L4 -6 Q10 10 8 34 Z"
        fill="#6D28D9"
        stroke="#292524"
        strokeWidth="2.4"
      />
      {/* Bioluminescent purple, magenta & teal starlight canopy */}
      <circle cx="-20" cy="-4" r="20" fill="#A855F7" stroke="#292524" strokeWidth="2.4" />
      <circle cx="20" cy="-4" r="20" fill="#2DD4BF" stroke="#292524" strokeWidth="2.4" />
      <circle cx="0" cy="-20" r="25" fill="#D946EF" stroke="#292524" strokeWidth="2.4" />
      {/* Twinkling starlight blossoms */}
      <circle cx="-12" cy="-22" r="3.5" fill="#FEF08A" />
      <circle cx="10" cy="-14" r="3.2" fill="#FEF08A" />
      <circle cx="18" cy="-2" r="2.8" fill="#FEF08A" />
      <circle cx="-18" cy="0" r="2.8" fill="#CCFBF1" />
    </g>
  );
}

function GlowMushroom({ x, y, scale = 1, capColor = '#EC4899' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-5" y="0" width="10" height="14" rx="4" fill="#FEF9C3" stroke="#292524" strokeWidth="2" />
      <path d="M-16 2 C-16 -14 16 -14 16 2 Z" fill={capColor} stroke="#292524" strokeWidth="2.2" />
      <circle cx="-6" cy="-5" r="2.6" fill="#FEF08A" />
      <circle cx="5" cy="-6" r="2.2" fill="#FEF08A" />
      <circle cx="1" cy="-1" r="1.8" fill="#FFFFFF" />
    </g>
  );
}

function BerryBush({ x, y, scale = 1, berryColor = '#F43F5E' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-22 10 C-24 -4 -12 -12 -4 -8 C0 -18 14 -16 16 -6 C24 -6 26 6 20 10 Z"
        fill="#22C55E"
        stroke="#292524"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="-10" cy="0" r="3.2" fill={berryColor} stroke="#292524" strokeWidth="1.2" />
      <circle cx="3" cy="-5" r="3.2" fill={berryColor} stroke="#292524" strokeWidth="1.2" />
      <circle cx="12" cy="2" r="3.2" fill={berryColor} stroke="#292524" strokeWidth="1.2" />
    </g>
  );
}

function SunflowerBush({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-20 12 C-22 -2 -10 -10 -2 -6 C4 -14 14 -12 16 -2 C22 -2 24 8 18 12 Z"
        fill="#65A30D"
        stroke="#292524"
        strokeWidth="2.2"
      />
      <g transform="translate(-8, -8)">
        <circle cx="0" cy="0" r="8" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="3.5" fill="#78350F" />
      </g>
      <g transform="translate(10, -4)">
        <circle cx="0" cy="0" r="7" fill="#FDE047" stroke="#292524" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="3" fill="#78350F" />
      </g>
    </g>
  );
}

function FernBush({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M0 12 Q-16 0 -22 -8 Q-8 -4 0 12 Z" fill="#10B981" stroke="#292524" strokeWidth="2" />
      <path d="M0 12 Q0 -8 0 -16 Q6 -4 0 12 Z" fill="#34D399" stroke="#292524" strokeWidth="2" />
      <path d="M0 12 Q16 0 22 -8 Q8 -4 0 12 Z" fill="#059669" stroke="#292524" strokeWidth="2" />
    </g>
  );
}

function FriendBadgePortrait({ node, unlocked }) {
  if (!unlocked) {
    return (
      <div className="w-11 h-11 rounded-full bg-stone-200 border-2 border-dashed border-stone-500 flex items-center justify-center shrink-0">
        <Lock className="w-4 h-4 text-stone-500" />
      </div>
    );
  }
  if (node.friendAvatarType === 'bushtit') {
    return <BushtitAvatar plumageId={node.plumage} gearId={node.gear} size={46} />;
  }
  return <AllyAvatar speaker={node.friendSpeaker} size={44} />;
}

function LandmarkIcon({ level, unlocked }) {
  if (!unlocked) {
    return (
      <g>
        <circle cx="0" cy="0" r="15" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.4" strokeDasharray="4 3" />
        <text x="0" y="6" textAnchor="middle" fontSize="18" fontWeight="800" fill="#78716C">
          ?
        </text>
      </g>
    );
  }

  switch (level) {
    case 0:
      return (
        <g>
          <path d="M-11 -3 L11 -3 L8 12 L-8 12 Z" fill="#EA580C" stroke="#292524" strokeWidth="2.2" />
          <rect x="-13" y="-8" width="26" height="6" rx="2.5" fill="#F97316" stroke="#292524" strokeWidth="2.2" />
          <path d="M0 -8 Q-4 -17 -9 -14 M0 -8 Q5 -17 9 -13" fill="none" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 1:
      return (
        <g>
          <rect x="-10" y="-12" width="20" height="24" rx="4" fill="#0D9488" stroke="#292524" strokeWidth="2.2" />
          <line x1="-10" y1="-4" x2="10" y2="-4" stroke="#292524" strokeWidth="2" />
          <line x1="-10" y1="5" x2="10" y2="5" stroke="#292524" strokeWidth="2" />
        </g>
      );
    case 2:
      return (
        <g>
          <rect x="-12" y="-3" width="24" height="15" rx="3" fill="#FEF3C7" stroke="#292524" strokeWidth="2.2" />
          <path d="M-15 -3 L-10 -12 L10 -12 L15 -3 Z" fill="#FB7185" stroke="#292524" strokeWidth="2.2" />
        </g>
      );
    case 3:
      return (
        <g>
          <rect x="-13" y="5" width="26" height="7" rx="2" fill="#D97706" stroke="#292524" strokeWidth="2.1" />
          <rect x="-9" y="-2" width="18" height="7" rx="2" fill="#F59E0B" stroke="#292524" strokeWidth="2.1" />
          <rect x="-6" y="-9" width="12" height="7" rx="2" fill="#FBBF24" stroke="#292524" strokeWidth="2.1" />
        </g>
      );
    case 4:
      return (
        <g>
          <path d="M-14 3 Q0 -5 14 2" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="-5" cy="8" r="4.8" fill="#FDE047" stroke="#292524" strokeWidth="2" />
          <circle cx="7" cy="7" r="4.8" fill="#C084FC" stroke="#292524" strokeWidth="2" />
        </g>
      );
    case 5:
      return (
        <g>
          <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#BAE6FD" stroke="#292524" strokeWidth="2.2" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#292524" strokeWidth="2.1" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#292524" strokeWidth="2.1" />
        </g>
      );
    case 6:
      return (
        <g>
          <path d="M-14 9 C-14 -11 14 -11 14 9 Z" fill="#C084FC" stroke="#292524" strokeWidth="2.2" />
          <circle cx="0" cy="-11" r="3.8" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
        </g>
      );
    case 7:
      return (
        <g>
          <path d="M-15 6 Q0 -9 15 6" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M-15 11 Q-5 7 0 11 Q5 15 15 11" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 8:
      return (
        <g>
          <circle cx="0" cy="-1" r="11" fill="#FACC15" stroke="#292524" strokeWidth="2.2" />
          <circle cx="0" cy="-1" r="5" fill="#78350F" stroke="#292524" strokeWidth="1.6" />
        </g>
      );
    case 9:
      return (
        <g>
          <polygon points="0,-15 -13,11 13,11" fill="#059669" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="0,-15 -6,-2 0,1 6,-2" fill="#F8FAFC" stroke="#292524" strokeWidth="1.4" />
        </g>
      );
    case 10: // Glow-Mushroom Gate
      return (
        <g>
          <rect x="-4" y="0" width="8" height="11" rx="3" fill="#FEF9C3" stroke="#292524" strokeWidth="2" />
          <path d="M-14 2 C-14 -12 14 -12 14 2 Z" fill="#EC4899" stroke="#292524" strokeWidth="2.2" />
          <circle cx="-5" cy="-4" r="2.2" fill="#FEF08A" />
          <circle cx="4" cy="-5" r="2" fill="#FEF08A" />
        </g>
      );
    default: // Ancient Glow-Tree Heart
      return (
        <g>
          <path d="M-4 12 L-3 -1 L3 -1 L4 12 Z" fill="#6D28D9" stroke="#292524" strokeWidth="2" />
          <circle cx="0" cy="-5" r="11" fill="#D946EF" stroke="#292524" strokeWidth="2.2" />
          <path
            d="M0 -11 L1.8 -6.5 L6.5 -6 L3 -3 L4 1.5 L0 -1 L-4 1.5 L-3 -3 L-6.5 -6 L-1.8 -6.5 Z"
            fill="#FEF08A"
            stroke="#292524"
            strokeWidth="1.2"
          />
        </g>
      );
  }
}

export default function NeighborhoodMap({
  currentLevel = 0,
  activeLevel = 0,
  profile,
  energy = 40,
  completedChallenges = {},
  foundBestFriend = false,
  onTravelToLevel,
  onSelectStoryLevel,
  onReplayReunion,
}) {
  const discoveredCount = Math.min(STUDIO_LEVELS.length, currentLevel + 1);
  const totalSpots = STUDIO_LEVELS.length;
  const percentComplete = Math.round((discoveredCount / totalSpots) * 100);
  const currentNode = MAP_NODES[activeLevel] || MAP_NODES[currentLevel] || MAP_NODES[0];

  const allChallengeKeys = getAllChallengeKeys();
  const clearedChallengeCount = allChallengeKeys.filter((k) =>
    Boolean(completedChallenges[k])
  ).length;
  const cloverPercent = Math.round((clearedChallengeCount / allChallengeKeys.length) * 100);

  return (
    <div className="space-y-4">
      {/* Main Story Quest Banner: Find Your Lost Best Friend Clover! */}
      <div
        className={`rounded-3xl border-[3px] border-stone-800 p-4 shadow-[4px_4px_0px_#292524] flex flex-col sm:flex-row items-center justify-between gap-4 ${
          foundBestFriend
            ? 'bg-gradient-to-r from-amber-200 via-rose-100 to-fuchsia-200'
            : 'bg-gradient-to-r from-indigo-100 via-fuchsia-50 to-amber-100'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className={foundBestFriend ? 'animate-gentle-bob' : 'opacity-80'}>
            <BushtitAvatar
              plumageId="sunflower"
              gearId="beret"
              energy={foundBestFriend ? 220 : 40}
              size={64}
              mood={foundBestFriend ? 'excited' : 'happy'}
            />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-purple-900">
              {foundBestFriend ? 'GRAND QUEST COMPLETE!' : 'ULTIMATE QUEST • FIND YOUR LOST BEST FRIEND'}
            </p>
            <h4 className="font-display text-lg sm:text-xl font-bold text-stone-900 leading-tight">
              {foundBestFriend
                ? `Reunited with Clover at the Ancient Glow-Tree! 💛`
                : `Find Clover at the Ancient Glow-Tree!`}
            </h4>
            <p className="text-xs sm:text-sm font-bold text-stone-700 mt-0.5">
              {foundBestFriend
                ? `All ${allChallengeKeys.length}/${allChallengeKeys.length} biome challenges conquered!`
                : `Complete all challenges across every biome: ${clearedChallengeCount} / ${allChallengeKeys.length} (${cloverPercent}%)`}
            </p>
          </div>
        </div>

        <div className="w-full sm:w-52 space-y-1.5">
          {foundBestFriend ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onReplayReunion?.();
              }}
              className="webtoon-btn w-full bg-amber-300 hover:bg-amber-200 text-stone-900 font-display font-bold text-sm py-2.5 px-4 rounded-xl cursor-pointer"
            >
              💛 Replay Reunion Story
            </button>
          ) : (
            <>
              <div className="w-full h-3.5 bg-white rounded-full border-2 border-stone-800 overflow-hidden">
                <div
                  style={{ width: `${cloverPercent}%` }}
                  className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-500 transition-all duration-500"
                />
              </div>
              <p className="text-xs font-extrabold text-stone-700 text-center">
                Tap any unlocked spot below to travel &amp; finish challenges!
              </p>
            </>
          )}
        </div>
      </div>
      {/* Map & Biomes Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="bg-fuchsia-200 border-2 border-stone-800 rounded-xl p-2 shadow-[2px_2px_0px_#292524]">
            <Compass className="w-5 h-5 text-stone-900" />
          </span>
          <div>
            <h4 className="font-display text-xl font-bold text-stone-900">
              Bushtit World &amp; 5-Biome Map
            </h4>
            <p className="text-sm font-bold text-stone-600">
              {discoveredCount}/{totalSpots} Spots Found ({percentComplete}%) •{' '}
              <span className="text-rose-700">{discoveredCount}/{totalSpots} Friends!</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="bg-white border-2 border-stone-800 rounded-2xl px-3 py-1.5 shadow-[2px_2px_0px_#292524] flex items-center gap-2">
            <BushtitAvatar
              plumageId={profile?.plumage || 'classic-grey'}
              gearId={profile?.gear || 'none'}
              eyeColorId={profile?.eyeColor || 'default'}
              energy={energy}
              size={38}
            />
            <div className="leading-tight">
              <p className="font-display font-bold text-sm text-stone-900">
                {currentNode.biome}: {currentNode.shortName}
              </p>
              <p className="text-xs font-extrabold text-amber-800">{currentNode.mathTag}</p>
            </div>
          </div>

          <div className="bg-rose-100 border-2 border-stone-800 rounded-2xl px-3.5 py-2 shadow-[2px_2px_0px_#292524] flex items-center gap-1.5">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-500" />
            <span className="font-display font-bold text-sm text-stone-900">
              {discoveredCount}/{totalSpots}
            </span>
          </div>
        </div>
      </div>

      {/* 5 Biome Legend Pills */}
      <div className="flex flex-wrap gap-2">
        {BIOMES.map((b) => {
          const unlocked = currentLevel >= b.levels[0];
          const isEnchanted = b.id === 'enchanted';
          return (
            <span
              key={b.id}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold border-2 border-stone-800 rounded-full px-3 py-1 ${
                unlocked ? b.pillBg : 'bg-stone-200 text-stone-500'
              }`}
            >
              {isEnchanted ? <Sparkles className="w-3.5 h-3.5" /> : <Trees className="w-3.5 h-3.5" />}
              {b.label}
            </span>
          );
        })}
      </div>

      {/* Illustrated 5-Biome SVG Map (Courtyard -> Oak Grove -> Willow Creek -> Pine Ridge -> ENCHANTED FOREST!) */}
      <div className="relative rounded-3xl border-[3px] border-stone-800 shadow-[4px_4px_0px_#292524] overflow-hidden bg-gradient-to-b from-indigo-200 via-sky-100 to-amber-100">
        <svg
          viewBox="0 0 960 560"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Bushtit 5-Biome Map with ${discoveredCount} of ${totalSpots} spots discovered`}
        >
          {/* Biome 5 Backdrop (Top-Left): Magical Twilight Enchanted Forest Sky & Glow */}
          <path
            d="M0 0 L540 0 Q505 125 460 190 Q240 215 0 210 Z"
            fill="#312E81"
            fillOpacity="0.88"
          />
          {/* Enchanted Moon & Twinkling Stars */}
          <circle cx="65" cy="48" r="22" fill="#FEF08A" stroke="#292524" strokeWidth="2.2" />
          <circle cx="76" cy="42" r="18" fill="#312E81" />
          <circle cx="130" cy="36" r="3" fill="#FEF08A" />
          <circle cx="265" cy="42" r="3.5" fill="#F0ABFC" />
          <circle cx="330" cy="28" r="2.8" fill="#5EEAD4" />
          <circle cx="468" cy="48" r="3.2" fill="#FEF08A" />

          {/* Enchanted Forest Bioluminescent Mossy Floor */}
          <path
            d="M0 155 Q190 120 380 145 Q470 158 525 185 L525 250 L0 250 Z"
            fill="#A78BFA"
            stroke="#292524"
            strokeWidth="2.4"
          />

          {/* Biome 4 Backdrop (Top-Right): Snowy Pine-Peak Mountain Ridge & Sunny Sky */}
          <circle cx="635" cy="52" r="26" fill="#FEF08A" stroke="#292524" strokeWidth="2.4" />
          <path
            d="M570 215 L700 45 L805 142 L885 58 L960 160 L960 265 L570 265 Z"
            fill="#CBD5E1"
            stroke="#292524"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="700,45 676,82 702,73 724,84" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
          <polygon points="885,58 864,90 886,82 908,92" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />

          {/* Golden Meadow Hill */}
          <path
            d="M390 230 Q580 175 760 210 Q865 228 960 195 L960 325 L390 325 Z"
            fill="#FEF08A"
            stroke="#292524"
            strokeWidth="2.4"
          />

          {/* Biome 3 Backdrop (Middle): Willow Creek Woods & Sparkling Stream */}
          <path
            d="M0 285 Q245 245 490 288 Q730 328 960 268 L960 435 L0 435 Z"
            fill="#BBF7D0"
            stroke="#292524"
            strokeWidth="2.4"
          />
          <path
            d="M-10 342 Q165 308 310 340 Q455 372 605 322 Q745 280 970 315"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M-10 342 Q165 308 310 340 Q455 372 605 322 Q745 280 970 315"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="8"
            strokeDasharray="16 14"
            strokeLinecap="round"
          />

          {/* Biome 1 & 2 Backdrop (Bottom): Sunny Courtyard & Oak Grove */}
          <path
            d="M0 428 Q240 398 480 428 Q730 458 960 408 L960 560 L0 560 Z"
            fill="#DCFCE7"
            stroke="#292524"
            strokeWidth="2.4"
          />
          <path
            d="M0 486 Q215 462 425 492 L425 560 L0 560 Z"
            fill="#FEF3C7"
            stroke="#292524"
            strokeWidth="2.2"
          />

          {/* === BIOME 5: ENCHANTED FOREST TREES, GLOW-MUSHROOMS & FAIRY BUSHES === */}
          <EnchantedTree x={78} y={135} scale={1.1} />
          <EnchantedTree x={285} y={120} scale={1.05} />
          <EnchantedTree x={355} y={155} scale={0.9} />
          <GlowMushroom x={115} y={182} scale={1.15} capColor="#EC4899" />
          <GlowMushroom x={245} y={178} scale={1} capColor="#2DD4BF" />
          <GlowMushroom x={335} y={186} scale={1.1} capColor="#A855F7" />
          <GlowMushroom x={485} y={158} scale={0.95} capColor="#EC4899" />
          <BerryBush x={45} y={195} scale={0.95} berryColor="#FDE047" />
          <BerryBush x={295} y={192} scale={0.9} berryColor="#5EEAD4" />

          {/* === BIOME 4: PINE TREES & SUNFLOWER BUSHES === */}
          <PineTree x={685} y={145} scale={1.05} snowy />
          <PineTree x={745} y={135} scale={1.12} snowy />
          <PineTree x={905} y={168} scale={1.05} snowy />
          <SunflowerBush x={465} y={248} scale={1.05} />
          <SunflowerBush x={645} y={245} scale={0.95} />
          <SunflowerBush x={735} y={252} scale={1} />

          {/* === BIOME 3: WEEPING WILLOWS & FERN BUSHES === */}
          <WillowTree x={140} y={295} scale={1.05} />
          <WillowTree x={250} y={282} scale={0.95} />
          <WillowTree x={485} y={295} scale={0.95} />
          <FernBush x={85} y={358} scale={1.1} />
          <FernBush x={215} y={350} scale={1} />
          <FernBush x={430} y={355} scale={1.05} />
          <FernBush x={555} y={345} scale={0.95} />

          {/* === BIOME 2: OAK TREES & GARDEN BUSHES === */}
          <OakTree x={620} y={420} scale={1.05} />
          <OakTree x={785} y={415} scale={1.1} />
          <BerryBush x={600} y={490} scale={1.05} berryColor="#A855F7" />
          <BerryBush x={755} y={498} scale={1} berryColor="#FB923C" />

          {/* === DECORATIVE HUMAN VILLAGE (Fence + Half of a Cozy House — No Levels, Pure Decor!) === */}
          <g aria-label="Human Village decoration">
            {/* Cozy chimney smoke puffs */}
            <circle cx="916" cy="408" r="6" fill="#FFFFFF" fillOpacity="0.85" stroke="#78716C" strokeWidth="1.5" />
            <circle cx="928" cy="396" r="8" fill="#FFFFFF" fillOpacity="0.8" stroke="#78716C" strokeWidth="1.5" />

            {/* Brick Chimney */}
            <rect x="904" y="418" width="16" height="28" rx="2" fill="#B91C1C" stroke="#292524" strokeWidth="2.2" />

            {/* Half of a Cozy Human House peeking from the right edge */}
            <rect x="880" y="458" width="84" height="88" fill="#FFFBEB" stroke="#292524" strokeWidth="2.6" />
            {/* Sloped Terracotta Roof (half-house cut off at edge) */}
            <polygon points="866,462 932,422 968,422 968,462" fill="#EA580C" stroke="#292524" strokeWidth="2.6" strokeLinejoin="round" />
            {/* Warm Glowing Human Window */}
            <rect x="896" y="476" width="28" height="26" rx="3" fill="#FEF08A" stroke="#292524" strokeWidth="2.2" />
            <line x1="910" y1="476" x2="910" y2="502" stroke="#292524" strokeWidth="2" />
            <line x1="896" y1="489" x2="924" y2="489" stroke="#292524" strokeWidth="2" />
            {/* Half Front Door on the far right */}
            <rect x="938" y="492" width="24" height="54" rx="4" fill="#92400E" stroke="#292524" strokeWidth="2.4" />
            <circle cx="946" cy="520" r="2.8" fill="#FACC15" stroke="#292524" strokeWidth="1.2" />

            {/* White Wooden Picket Fence bordering the Human Village */}
            <rect x="802" y="520" width="82" height="5" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
            <rect x="802" y="536" width="82" height="5" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
            {[806, 821, 836, 851, 866].map((fx) => (
              <path
                key={fx}
                d={`M${fx} 548 L${fx} 512 L${fx + 5} 505 L${fx + 10} 512 L${fx + 10} 548 Z`}
                fill="#FFFFFF"
                stroke="#292524"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            ))}

            {/* Cute Little Decorative Sign */}
            <rect x="814" y="541" width="96" height="17" rx="6" fill="#FEF3C7" stroke="#292524" strokeWidth="1.8" />
            <text x="862" y="553" textAnchor="middle" fontSize="10" fontWeight="800" fill="#78350F">
              Human Village
            </text>
          </g>

          {/* === BIOME 1: COURTYARD BERRY BUSHES & BACKYARD TREE === */}
          <OakTree x={45} y={428} scale={0.9} />
          <BerryBush x={156} y={512} scale={1} berryColor="#F43F5E" />
          <BerryBush x={295} y={500} scale={1.05} berryColor="#A855F7" />
          <BerryBush x={445} y={498} scale={0.95} berryColor="#F43F5E" />

          {/* Winding Golden & Enchanted Adventure Trail connecting all 12 spots */}
          {MAP_NODES.slice(0, -1).map((node, idx) => {
            const next = MAP_NODES[idx + 1];
            const pathUnlocked = currentLevel >= next.level;
            const isEnchantedPath = next.level >= 10;
            return (
              <line
                key={`${node.level}-${next.level}`}
                x1={node.x}
                y1={node.y}
                x2={next.x}
                y2={next.y}
                stroke={
                  pathUnlocked
                    ? isEnchantedPath
                      ? '#F0ABFC'
                      : '#D97706'
                    : '#A8A29E'
                }
                strokeWidth={pathUnlocked ? '7' : '4'}
                strokeDasharray={pathUnlocked ? 'none' : '8 8'}
                strokeLinecap="round"
              />
            );
          })}

          {/* 12 Interactive Landmark Nodes */}
          {MAP_NODES.map((node) => {
            const unlocked = currentLevel >= node.level;
            const isCurrent = activeLevel === node.level;
            const lvlObj = STUDIO_LEVELS[node.level];
            const lvlKeys = getLevelChallengeKeys(lvlObj);
            const lvlDone = lvlKeys.filter((k) => Boolean(completedChallenges[k])).length;
            const allSpotDone = lvlDone === lvlKeys.length;

            return (
              <g
                key={node.level}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  if (unlocked) {
                    soundEngine.playClick();
                    onTravelToLevel?.(node.level);
                  }
                }}
                className={unlocked ? 'cursor-pointer' : 'cursor-default'}
              >
                {isCurrent && (
                  <circle
                    cx="0"
                    cy="0"
                    r="34"
                    fill="#FDE047"
                    fillOpacity="0.65"
                    stroke="#292524"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                <circle
                  cx="0"
                  cy="0"
                  r="23"
                  fill={unlocked ? node.fill : '#F5F5F4'}
                  stroke={allSpotDone ? '#059669' : '#292524'}
                  strokeWidth={allSpotDone ? '3.5' : '2.8'}
                />

                <LandmarkIcon level={node.level} unlocked={unlocked} />

                {unlocked && allSpotDone && (
                  <g transform="translate(17, -17)">
                    <circle cx="0" cy="0" r="9" fill="#34D399" stroke="#292524" strokeWidth="2" />
                    <text x="0" y="3.5" textAnchor="middle" fontSize="11" fontWeight="900" fill="#292524">
                      ★
                    </text>
                  </g>
                )}

                <g transform="translate(0, 35)">
                  <rect
                    x="-62"
                    y="-11"
                    width="124"
                    height="22"
                    rx="9"
                    fill={unlocked ? '#FFFFFF' : '#E7E5E4'}
                    stroke="#292524"
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill={unlocked ? '#292524' : '#78716C'}
                  >
                    {unlocked ? node.shortName : `Lv.${node.level} ???`}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Discovered Spots + Friends Joined Cards (Click to Travel & Finish Challenges!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {MAP_NODES.map((node) => {
          const unlocked = currentLevel >= node.level;
          const isHere = activeLevel === node.level;
          const levelInfo = STUDIO_LEVELS[node.level];
          const lvlKeys = getLevelChallengeKeys(levelInfo);
          const lvlDone = lvlKeys.filter((k) => Boolean(completedChallenges[k])).length;
          const allSpotDone = lvlDone === lvlKeys.length;

          return (
            <div
              key={node.level}
              className={`rounded-2xl border-2 border-stone-800 p-2.5 flex items-center gap-2 transition-all ${
                !unlocked
                  ? 'bg-stone-100 text-stone-500 opacity-75'
                  : isHere
                    ? 'bg-amber-200 shadow-[3px_3px_0px_#292524]'
                    : allSpotDone
                      ? 'bg-emerald-50 shadow-[2px_2px_0px_#292524]'
                      : 'bg-white shadow-[2px_2px_0px_#292524]'
              }`}
            >
              <button
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (unlocked) {
                    soundEngine.playClick();
                    onTravelToLevel?.(node.level);
                  }
                }}
                className={`flex items-center gap-2.5 flex-1 min-w-0 text-left ${
                  unlocked ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                <FriendBadgePortrait node={node} unlocked={unlocked} />
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-sm text-stone-900 truncate">
                    {unlocked ? node.friendLabel : `Lv.${node.level} Friend`}
                  </p>
                  <p className="text-xs font-bold text-stone-600 truncate">
                    {unlocked ? node.shortName : `${levelInfo.xpRequired} XP`}
                  </p>
                  {unlocked && (
                    <p className="text-xs font-extrabold text-emerald-800 inline-flex items-center gap-1">
                      {allSpotDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {lvlDone}/{lvlKeys.length} Challenges
                    </p>
                  )}
                </div>
              </button>
              {unlocked && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectStoryLevel?.(node.level);
                  }}
                  title={`Read Level ${node.level} story`}
                  className="bg-white hover:bg-sky-100 border-2 border-stone-800 rounded-xl p-1.5 shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-amber-800" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
