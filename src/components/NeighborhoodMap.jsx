import React from 'react';
import { Lock, Compass, BookOpen, Heart } from 'lucide-react';
import { STUDIO_LEVELS, FRIENDS_AND_ENEMIES } from '../data/progressionData';
import { BushtitAvatar } from './BushtitCreator';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

const MAP_NODES = [
  {
    level: 0,
    shortName: 'Cracked Planter',
    mathTag: 'Squares & Area',
    friendLabel: 'Glow-Germs',
    friendAvatarType: 'ally',
    friendSpeaker: 'Sparrow',
    x: 110,
    y: 350,
    fill: '#FDBA74',
  },
  {
    level: 1,
    shortName: 'Rain Barrel Lab',
    mathTag: 'Fourths & Arrays',
    friendLabel: 'Downy Woodpecker',
    friendAvatarType: 'ally',
    friendSpeaker: 'Downy Woodpecker',
    x: 245,
    y: 315,
    fill: '#5EEAD4',
  },
  {
    level: 2,
    shortName: 'Courtyard Wall',
    mathTag: 'Sixths & Change',
    friendLabel: 'Chickadee & Toby',
    friendAvatarType: 'bushtit',
    plumage: 'classic-grey',
    gear: 'none',
    x: 385,
    y: 265,
    fill: '#FDA4AF',
  },
  {
    level: 3,
    shortName: 'Porch Steps',
    mathTag: 'Time & Profit',
    friendLabel: 'Mr. Barnaby & Mina',
    friendAvatarType: 'ally',
    friendSpeaker: 'Mr. Barnaby',
    x: 525,
    y: 295,
    fill: '#BEF264',
  },
  {
    level: 4,
    shortName: 'Oak Branch',
    mathTag: 'Eighths',
    friendLabel: 'Prof. Pippin & Bramble',
    friendAvatarType: 'ally',
    friendSpeaker: 'Professor Pippin',
    x: 655,
    y: 205,
    fill: '#A5B4FC',
  },
  {
    level: 5,
    shortName: 'Glass Sunroom',
    mathTag: 'Royal Vaults',
    friendLabel: 'Duchess Athena & Pippa',
    friendAvatarType: 'ally',
    friendSpeaker: 'Duchess Athena',
    x: 475,
    y: 120,
    fill: '#FDE047',
  },
  {
    level: 6,
    shortName: 'Starlight Dome',
    mathTag: 'Decimals & Sharing',
    friendLabel: 'Whole Bushtit Flock',
    friendAvatarType: 'bushtit',
    plumage: 'sunlit-oat',
    gear: 'loupe',
    x: 685,
    y: 75,
    fill: '#D8B4FE',
  },
];

function FriendBadgePortrait({ node, unlocked }) {
  if (!unlocked) {
    return (
      <div className="w-11 h-11 rounded-full bg-stone-200 border-2 border-dashed border-stone-500 flex items-center justify-center shrink-0">
        <Lock className="w-4 h-4 text-stone-500" />
      </div>
    );
  }
  if (node.friendAvatarType === 'bushtit') {
    return (
      <BushtitAvatar
        plumageId={node.plumage}
        gearId={node.gear}
        size={46}
      />
    );
  }
  return <AllyAvatar speaker={node.friendSpeaker} size={44} />;
}

function LandmarkIcon({ level, unlocked }) {
  if (!unlocked) {
    return (
      <g>
        <circle cx="0" cy="0" r="18" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.5" strokeDasharray="4 3" />
        <text
          x="0"
          y="7"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="#78716C"
        >
          ?
        </text>
      </g>
    );
  }

  switch (level) {
    case 0:
      return (
        <g>
          <path d="M-14 -4 L14 -4 L10 15 L-10 15 Z" fill="#EA580C" stroke="#292524" strokeWidth="2.5" />
          <rect x="-17" y="-10" width="34" height="7" rx="3" fill="#F97316" stroke="#292524" strokeWidth="2.5" />
          <path d="M0 -10 Q-5 -22 -12 -18 M0 -10 Q6 -22 12 -17" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 1:
      return (
        <g>
          <rect x="-13" y="-15" width="26" height="30" rx="5" fill="#0D9488" stroke="#292524" strokeWidth="2.5" />
          <line x1="-13" y1="-5" x2="13" y2="-5" stroke="#292524" strokeWidth="2.2" />
          <line x1="-13" y1="6" x2="13" y2="6" stroke="#292524" strokeWidth="2.2" />
          <circle cx="-4" cy="-16" r="4" fill="#5EEAD4" stroke="#292524" strokeWidth="1.8" />
        </g>
      );
    case 2:
      return (
        <g>
          <rect x="-15" y="-4" width="30" height="19" rx="3" fill="#FEF3C7" stroke="#292524" strokeWidth="2.5" />
          <path d="M-19 -4 L-13 -16 L13 -16 L19 -4 Z" fill="#FB7185" stroke="#292524" strokeWidth="2.5" />
        </g>
      );
    case 3:
      return (
        <g>
          <rect x="-16" y="6" width="32" height="9" rx="2" fill="#D97706" stroke="#292524" strokeWidth="2.4" />
          <rect x="-12" y="-3" width="24" height="9" rx="2" fill="#F59E0B" stroke="#292524" strokeWidth="2.4" />
          <rect x="-8" y="-12" width="16" height="9" rx="2" fill="#FBBF24" stroke="#292524" strokeWidth="2.4" />
        </g>
      );
    case 4:
      return (
        <g>
          <path d="M-18 4 Q0 -6 18 2" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="-6" cy="10" r="6" fill="#FDE047" stroke="#292524" strokeWidth="2.2" />
          <circle cx="8" cy="9" r="6" fill="#C084FC" stroke="#292524" strokeWidth="2.2" />
        </g>
      );
    case 5:
      return (
        <g>
          <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#BAE6FD" stroke="#292524" strokeWidth="2.5" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#292524" strokeWidth="2.4" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#292524" strokeWidth="2.4" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M-17 12 C-17 -14 17 -14 17 12 Z" fill="#C084FC" stroke="#292524" strokeWidth="2.5" />
          <path
            d="M0 -18 L2.5 -12 L9 -11 L4 -7 L5.5 0 L0 -3.5 L-5.5 0 L-4 -7 L-9 -11 L-2.5 -12 Z"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="1.6"
          />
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
      {/* Map & Friends Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="bg-amber-200 border-2 border-stone-800 rounded-xl p-2 shadow-[2px_2px_0px_#292524]">
            <Compass className="w-5 h-5 text-stone-900" />
          </span>
          <div>
            <h4 className="font-display text-xl font-bold text-stone-900">
              Neighborhood Math Map
            </h4>
            <p className="text-sm font-bold text-stone-600">
              {discoveredCount}/{totalSpots} Spots Found ({percentComplete}%) •{' '}
              <span className="text-rose-700">
                {discoveredCount}/{totalSpots} Friends Joined!
              </span>
            </p>
          </div>
        </div>

        <div className="w-full sm:w-52 h-4 bg-stone-200 rounded-full border-2 border-stone-800 overflow-hidden">
          <div
            style={{ width: `${percentComplete}%` }}
            className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-violet-400 transition-all duration-500"
          />
        </div>
      </div>

      {/* Illustrated Interactive SVG Neighborhood Map */}
      <div className="relative rounded-3xl border-[3px] border-stone-800 shadow-[4px_4px_0px_#292524] overflow-hidden bg-gradient-to-b from-indigo-100 via-sky-50 to-emerald-100">
        <svg
          viewBox="0 0 800 420"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Neighborhood map with ${discoveredCount} of ${totalSpots} spots discovered`}
        >
          {/* Sky & Clouds */}
          <circle cx="95" cy="70" r="32" fill="#FEF08A" stroke="#292524" strokeWidth="2.5" />
          <path
            d="M190 78 Q205 56 230 66 Q248 54 268 72 Q284 74 282 90 L186 90 Q176 84 190 78 Z"
            fill="#FFFFFF"
            stroke="#292524"
            strokeWidth="2.2"
          />

          {/* Courtyard Hills */}
          <path
            d="M0 305 Q180 260 390 295 Q610 330 800 265 L800 420 L0 420 Z"
            fill="#DCFCE7"
            stroke="#292524"
            strokeWidth="2.5"
          />
          <path
            d="M0 355 Q230 330 460 365 Q650 395 800 340 L800 420 L0 420 Z"
            fill="#FEF3C7"
            stroke="#292524"
            strokeWidth="2.2"
          />

          {/* Sunroom Silhouette */}
          <path
            d="M415 265 L415 95 L535 95 L535 280"
            fill="#FFFBEB"
            fillOpacity="0.65"
            stroke="#78716C"
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          {/* Winding Trail */}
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

          {/* Landmark Nodes */}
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
                    r="38"
                    fill="#FDE047"
                    fillOpacity="0.55"
                    stroke="#292524"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                <circle
                  cx="0"
                  cy="0"
                  r="28"
                  fill={unlocked ? node.fill : '#F5F5F4'}
                  stroke="#292524"
                  strokeWidth="3"
                />

                <LandmarkIcon level={node.level} unlocked={unlocked} />

                <g transform="translate(0, 42)">
                  <rect
                    x="-64"
                    y="-12"
                    width="128"
                    height="24"
                    rx="10"
                    fill={unlocked ? '#FFFFFF' : '#E7E5E4'}
                    stroke="#292524"
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill={unlocked ? '#292524' : '#78716C'}
                  >
                    {unlocked ? node.shortName : `Level ${node.level} ???`}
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
              Here: {currentNode.shortName}
            </p>
            <p className="text-xs font-extrabold text-amber-800">
              {currentNode.mathTag}
            </p>
          </div>
        </div>

        {/* Growing Circle of Friends Badge */}
        <div className="hidden sm:flex absolute top-3 right-3 bg-rose-100/95 border-2 border-stone-800 rounded-2xl px-3.5 py-2 shadow-[3px_3px_0px_#292524] items-center gap-2">
          <Heart className="w-5 h-5 text-rose-600 fill-rose-500" />
          <span className="font-display font-bold text-sm text-stone-900">
            Friends Met: {discoveredCount} / {totalSpots}
          </span>
        </div>
      </div>

      {/* Discovered Spots + Friends Joined Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {MAP_NODES.map((node) => {
          const unlocked = currentLevel >= node.level;
          const levelInfo = STUDIO_LEVELS[node.level];
          const friendInfo = FRIENDS_AND_ENEMIES[node.level]?.friend;
          return (
            <button
              key={node.level}
              type="button"
              disabled={!unlocked}
              onClick={() => unlocked && onSelectStoryLevel?.(node.level)}
              className={`text-left rounded-2xl border-2 border-stone-800 p-3 flex items-center gap-3 transition-all ${
                unlocked
                  ? 'bg-white hover:bg-amber-50 shadow-[2px_2px_0px_#292524] cursor-pointer'
                  : 'bg-stone-100 text-stone-500 cursor-not-allowed opacity-75'
              }`}
            >
              <FriendBadgePortrait node={node} unlocked={unlocked} />
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-sm text-stone-900 truncate">
                  {unlocked ? node.friendLabel : `Lv.${node.level} New Friend`}
                </p>
                <p className="text-xs font-bold text-stone-600 truncate">
                  {unlocked ? node.mathTag : `Unlock at ${levelInfo.xpRequired} XP`}
                </p>
                {unlocked && friendInfo && (
                  <p className="text-xs font-extrabold text-emerald-800 truncate">
                    ♥ {node.shortName}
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
