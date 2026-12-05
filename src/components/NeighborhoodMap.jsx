import React from 'react';
import { Lock, Compass, BookOpen, Heart, Trees } from 'lucide-react';
import { STUDIO_LEVELS } from '../data/progressionData';
import { BushtitAvatar } from './BushtitCreator';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

const BIOMES = [
  { id: 'courtyard', label: '1. Courtyard & Berry Bushes', levels: [0, 1, 2], pillBg: 'bg-amber-200' },
  { id: 'oak', label: '2. Oak Grove & Sunroom', levels: [3, 4, 5], pillBg: 'bg-lime-200' },
  { id: 'willow', label: '3. Willow Creek Woods', levels: [6, 7], pillBg: 'bg-cyan-200' },
  { id: 'pine', label: '4. Meadow & Pine-Peak Ridge', levels: [8, 9], pillBg: 'bg-emerald-200' },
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
    y: 430,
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
    x: 215,
    y: 405,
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
    x: 345,
    y: 380,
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
    x: 505,
    y: 415,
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
    x: 680,
    y: 365,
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
    x: 810,
    y: 280,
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
    x: 595,
    y: 235,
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
    x: 325,
    y: 235,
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
    x: 475,
    y: 120,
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
    x: 755,
    y: 105,
    fill: '#6EE7B7',
  },
];

/* --- Reusable Webtoon SVG Trees & Bushes for the 4 Biomes --- */
function OakTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-7" y="4" width="14" height="32" rx="4" fill="#92400E" stroke="#292524" strokeWidth="2.4" />
      <circle cx="-18" cy="-2" r="19" fill="#4ADE80" stroke="#292524" strokeWidth="2.4" />
      <circle cx="18" cy="-2" r="19" fill="#22C55E" stroke="#292524" strokeWidth="2.4" />
      <circle cx="0" cy="-16" r="23" fill="#86EFAC" stroke="#292524" strokeWidth="2.4" />
      <circle cx="-6" cy="-12" r="4" fill="#FEF08A" opacity="0.6" />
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
      {/* Drooping willow fronds */}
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
      {/* Two cheerful sunflowers */}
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
        <circle cx="0" cy="0" r="16" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.4" strokeDasharray="4 3" />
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
          <path d="M-12 -3 L12 -3 L9 13 L-9 13 Z" fill="#EA580C" stroke="#292524" strokeWidth="2.2" />
          <rect x="-14" y="-8" width="28" height="6" rx="2.5" fill="#F97316" stroke="#292524" strokeWidth="2.2" />
          <path d="M0 -8 Q-4 -18 -10 -15 M0 -8 Q5 -18 10 -14" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 1:
      return (
        <g>
          <rect x="-11" y="-13" width="22" height="26" rx="4" fill="#0D9488" stroke="#292524" strokeWidth="2.2" />
          <line x1="-11" y1="-4" x2="11" y2="-4" stroke="#292524" strokeWidth="2" />
          <line x1="-11" y1="5" x2="11" y2="5" stroke="#292524" strokeWidth="2" />
        </g>
      );
    case 2:
      return (
        <g>
          <rect x="-13" y="-3" width="26" height="16" rx="3" fill="#FEF3C7" stroke="#292524" strokeWidth="2.2" />
          <path d="M-16 -3 L-11 -13 L11 -13 L16 -3 Z" fill="#FB7185" stroke="#292524" strokeWidth="2.2" />
        </g>
      );
    case 3:
      return (
        <g>
          <rect x="-14" y="5" width="28" height="8" rx="2" fill="#D97706" stroke="#292524" strokeWidth="2.2" />
          <rect x="-10" y="-3" width="20" height="8" rx="2" fill="#F59E0B" stroke="#292524" strokeWidth="2.2" />
          <rect x="-6" y="-11" width="12" height="8" rx="2" fill="#FBBF24" stroke="#292524" strokeWidth="2.2" />
        </g>
      );
    case 4:
      return (
        <g>
          <path d="M-15 3 Q0 -5 15 2" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="-5" cy="9" r="5" fill="#FDE047" stroke="#292524" strokeWidth="2" />
          <circle cx="7" cy="8" r="5" fill="#C084FC" stroke="#292524" strokeWidth="2" />
        </g>
      );
    case 5:
      return (
        <g>
          <rect x="-13" y="-13" width="26" height="26" rx="4" fill="#BAE6FD" stroke="#292524" strokeWidth="2.2" />
          <line x1="0" y1="-13" x2="0" y2="13" stroke="#292524" strokeWidth="2.2" />
          <line x1="-13" y1="0" x2="13" y2="0" stroke="#292524" strokeWidth="2.2" />
        </g>
      );
    case 6:
      return (
        <g>
          <path d="M-15 10 C-15 -12 15 -12 15 10 Z" fill="#C084FC" stroke="#292524" strokeWidth="2.2" />
          <circle cx="0" cy="-12" r="4" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
        </g>
      );
    case 7: // Willow Creek Bridge
      return (
        <g>
          <path d="M-16 6 Q0 -10 16 6" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <path d="M-16 11 Q-6 7 0 11 Q6 15 16 11" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 8: // Sunflower Trail
      return (
        <g>
          <circle cx="0" cy="-2" r="12" fill="#FACC15" stroke="#292524" strokeWidth="2.2" />
          <circle cx="0" cy="-2" r="5.5" fill="#78350F" stroke="#292524" strokeWidth="1.6" />
        </g>
      );
    default: // Pine-Peak Crown
      return (
        <g>
          <polygon points="0,-16 -14,12 14,12" fill="#059669" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="0,-16 -6,-2 0,1 6,-2" fill="#F8FAFC" stroke="#292524" strokeWidth="1.4" />
        </g>
      );
  }
}

export default function NeighborhoodMap({
  currentLevel = 0,
  profile,
  onSelectStoryLevel,
}) {
  const discoveredCount = Math.min(STUDIO_LEVELS.length, currentLevel + 1);
  const totalSpots = STUDIO_LEVELS.length;
  const percentComplete = Math.round((discoveredCount / totalSpots) * 100);
  const currentNode = MAP_NODES[currentLevel] || MAP_NODES[0];

  return (
    <div className="space-y-4">
      {/* Map & Biomes Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="bg-emerald-200 border-2 border-stone-800 rounded-xl p-2 shadow-[2px_2px_0px_#292524]">
            <Compass className="w-5 h-5 text-stone-900" />
          </span>
          <div>
            <h4 className="font-display text-xl font-bold text-stone-900">
              Bushtit World &amp; Biome Map
            </h4>
            <p className="text-sm font-bold text-stone-600">
              {discoveredCount}/{totalSpots} Spots Found ({percentComplete}%) •{' '}
              <span className="text-rose-700">{discoveredCount}/{totalSpots} Friends!</span>
            </p>
          </div>
        </div>

        <div className="w-full sm:w-52 h-4 bg-stone-200 rounded-full border-2 border-stone-800 overflow-hidden">
          <div
            style={{ width: `${percentComplete}%` }}
            className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-violet-400 transition-all duration-500"
          />
        </div>
      </div>

      {/* 4 Biome Legend Badges */}
      <div className="flex flex-wrap gap-2">
        {BIOMES.map((b) => {
          const unlocked = currentLevel >= b.levels[0];
          return (
            <span
              key={b.id}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold border-2 border-stone-800 rounded-full px-3 py-1 ${
                unlocked ? b.pillBg : 'bg-stone-200 text-stone-500'
              }`}
            >
              <Trees className="w-3.5 h-3.5" />
              {b.label}
            </span>
          );
        })}
      </div>

      {/* Illustrated 4-Biome SVG Map with Trees, Bushes & Winding Trail */}
      <div className="relative rounded-3xl border-[3px] border-stone-800 shadow-[4px_4px_0px_#292524] overflow-hidden bg-gradient-to-b from-sky-200 via-emerald-50 to-amber-100">
        <svg
          viewBox="0 0 920 500"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Bushtit Biome Map with ${discoveredCount} of ${totalSpots} spots discovered`}
        >
          {/* Sky: Warm Sun, Clouds & Pine-Peak Mountains */}
          <circle cx="88" cy="64" r="30" fill="#FEF08A" stroke="#292524" strokeWidth="2.5" />
          <path
            d="M170 68 Q186 48 212 56 Q230 44 250 62 Q266 64 264 80 L166 80 Q156 74 170 68 Z"
            fill="#FFFFFF"
            stroke="#292524"
            strokeWidth="2.2"
          />

          {/* Biome 4 Background: Pine-Peak Mountain Ridge & Golden Meadow (Top) */}
          <path
            d="M520 185 L650 38 L765 135 L845 55 L920 155 L920 220 L520 220 Z"
            fill="#CBD5E1"
            stroke="#292524"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="650,38 625,75 652,66 675,78" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
          <polygon points="845,55 824,88 846,80 868,90" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />

          {/* Golden Meadow Rolling Hill */}
          <path
            d="M0 185 Q240 120 480 165 Q710 210 920 155 L920 295 L0 295 Z"
            fill="#FEF08A"
            stroke="#292524"
            strokeWidth="2.4"
          />

          {/* Biome 3 Background: Willow Creek Woods & Sparkling Stream (Middle) */}
          <path
            d="M0 245 Q230 205 460 245 Q690 285 920 225 L920 385 L0 385 Z"
            fill="#BBF7D0"
            stroke="#292524"
            strokeWidth="2.4"
          />
          {/* Winding Sparkling Willow Creek */}
          <path
            d="M-10 278 Q155 245 290 275 Q430 305 565 258 Q695 215 930 250"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M-10 278 Q155 245 290 275 Q430 305 565 258 Q695 215 930 250"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="8"
            strokeDasharray="16 14"
            strokeLinecap="round"
          />

          {/* Biome 1 & 2 Background: Sunny Courtyard & Oak Grove (Bottom) */}
          <path
            d="M0 365 Q230 335 460 365 Q700 395 920 345 L920 500 L0 500 Z"
            fill="#DCFCE7"
            stroke="#292524"
            strokeWidth="2.4"
          />
          <path
            d="M0 425 Q210 400 410 430 L410 500 L0 500 Z"
            fill="#FEF3C7"
            stroke="#292524"
            strokeWidth="2.2"
          />

          {/* === ILLUSTRATED BIOME TREES & BUSHES === */}
          {/* Biome 4: Evergreen Pine Trees & Sunflower Bushes */}
          <PineTree x={615} y={118} scale={0.95} snowy />
          <PineTree x={680} y={96} scale={1.1} snowy />
          <PineTree x={845} y={135} scale={1.05} snowy />
          <PineTree x={885} y={170} scale={0.85} />
          <SunflowerBush x={360} y={145} scale={1.05} />
          <SunflowerBush x={420} y={170} scale={0.9} />
          <SunflowerBush x={555} y={160} scale={0.95} />

          {/* Biome 3: Weeping Willow Trees & Fern Bushes along the Creek */}
          <WillowTree x={145} y={230} scale={1.05} />
          <WillowTree x={245} y={215} scale={0.9} />
          <WillowTree x={445} y={225} scale={0.95} />
          <FernBush x={90} y={288} scale={1.1} />
          <FernBush x={215} y={282} scale={1} />
          <FernBush x={395} y={285} scale={1.05} />
          <FernBush x={520} y={272} scale={0.95} />

          {/* Biome 2: Leafy Oak Trees & Garden Bushes */}
          <OakTree x={600} y={355} scale={1.05} />
          <OakTree x={755} y={345} scale={1.1} />
          <OakTree x={865} y={375} scale={0.95} />
          <BerryBush x={580} y={425} scale={1.05} berryColor="#A855F7" />
          <BerryBush x={745} y={435} scale={1.1} berryColor="#FB923C" />

          {/* Biome 1: Courtyard Berry Bushes & Backyard Tree */}
          <OakTree x={45} y={365} scale={0.9} />
          <BerryBush x={152} y={448} scale={1} berryColor="#F43F5E" />
          <BerryBush x={282} y={435} scale={1.05} berryColor="#A855F7" />
          <BerryBush x={422} y={432} scale={0.95} berryColor="#F43F5E" />

          {/* Winding Golden Adventure Trail connecting all 10 spots */}
          {MAP_NODES.slice(0, -1).map((node, idx) => {
            const next = MAP_NODES[idx + 1];
            const pathUnlocked = currentLevel >= next.level;
            return (
              <line
                key={`${node.level}-${next.level}`}
                x1={node.x}
                y1={node.y}
                x2={next.x}
                y2={next.y}
                stroke={pathUnlocked ? '#D97706' : '#A8A29E'}
                strokeWidth={pathUnlocked ? '7' : '4'}
                strokeDasharray={pathUnlocked ? 'none' : '8 8'}
                strokeLinecap="round"
              />
            );
          })}

          {/* 10 Interactive Landmark Nodes */}
          {MAP_NODES.map((node) => {
            const unlocked = currentLevel >= node.level;
            const isCurrent = currentLevel === node.level;

            return (
              <g
                key={node.level}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  if (unlocked) {
                    soundEngine.playClick();
                    onSelectStoryLevel?.(node.level);
                  }
                }}
                className={unlocked ? 'cursor-pointer' : 'cursor-default'}
              >
                {isCurrent && (
                  <circle
                    cx="0"
                    cy="0"
                    r="35"
                    fill="#FDE047"
                    fillOpacity="0.6"
                    stroke="#292524"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                <circle
                  cx="0"
                  cy="0"
                  r="24"
                  fill={unlocked ? node.fill : '#F5F5F4'}
                  stroke="#292524"
                  strokeWidth="2.8"
                />

                <LandmarkIcon level={node.level} unlocked={unlocked} />

                <g transform="translate(0, 36)">
                  <rect
                    x="-58"
                    y="-11"
                    width="116"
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

        {/* Your Bushtit Location Badge */}
        <div className="absolute top-3 left-3 bg-white/95 border-2 border-stone-800 rounded-2xl px-3 py-1.5 shadow-[3px_3px_0px_#292524] flex items-center gap-2">
          <BushtitAvatar
            plumageId={profile?.plumage || 'classic-grey'}
            gearId={profile?.gear || 'none'}
            size={44}
          />
          <div className="leading-tight">
            <p className="font-display font-bold text-sm text-stone-900">
              {currentNode.biome}: {currentNode.shortName}
            </p>
            <p className="text-xs font-extrabold text-amber-800">{currentNode.mathTag}</p>
          </div>
        </div>

        {/* Friends Counter Badge */}
        <div className="hidden sm:flex absolute top-3 right-3 bg-rose-100/95 border-2 border-stone-800 rounded-2xl px-3.5 py-2 shadow-[3px_3px_0px_#292524] items-center gap-2">
          <Heart className="w-5 h-5 text-rose-600 fill-rose-500" />
          <span className="font-display font-bold text-sm text-stone-900">
            Friends: {discoveredCount} / {totalSpots}
          </span>
        </div>
      </div>

      {/* Discovered Spots + Friends Joined Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {MAP_NODES.map((node) => {
          const unlocked = currentLevel >= node.level;
          const levelInfo = STUDIO_LEVELS[node.level];
          return (
            <button
              key={node.level}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                if (unlocked) {
                  soundEngine.playClick();
                  onSelectStoryLevel?.(node.level);
                }
              }}
              className={`text-left rounded-2xl border-2 border-stone-800 p-2.5 flex items-center gap-2.5 transition-all ${
                unlocked
                  ? 'bg-white hover:bg-amber-50 shadow-[2px_2px_0px_#292524] cursor-pointer'
                  : 'bg-stone-100 text-stone-500 cursor-not-allowed opacity-75'
              }`}
            >
              <FriendBadgePortrait node={node} unlocked={unlocked} />
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-xs sm:text-sm text-stone-900 truncate">
                  {unlocked ? node.friendLabel : `Lv.${node.level} Friend`}
                </p>
                <p className="text-xs font-bold text-stone-600 truncate">
                  {unlocked ? node.shortName : `${levelInfo.xpRequired} XP`}
                </p>
                {unlocked && (
                  <p className="text-xs font-extrabold text-emerald-800 truncate">
                    {node.biome}
                  </p>
                )}
              </div>
              {unlocked && <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
