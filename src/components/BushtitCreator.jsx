import React, { useState } from 'react';
import { Sparkles, Lock, Check, Shuffle } from 'lucide-react';
import { PLUMAGE_OPTIONS, GEAR_OPTIONS } from '../data/progressionData';
import { soundEngine } from '../utils/soundEngine';

const COZY_NAMES = [
  'Pip',
  'Mochi',
  'Pebble',
  'Tuffin',
  'Acorn',
  'Clover',
  'Bramble',
  'Cricket',
  'Nutmeg',
  'Juniper',
];

/**
 * Authentic American Bushtit (Psaltriparus minimus) in cozy Korean webtoon ink style:
 * - Fluffy, nearly neckless cotton-ball body in perched side-3/4 profile
 * - Iconic long, slender straight tail almost as long as the body
 * - Tiny stubby dark bill (not a big orange beak!)
 * - Soft warm crown cap blending into a pale cheek & fluffy belly
 */
export function BushtitAvatar({
  plumageId = 'classic-grey',
  gearId = 'none',
  size = 120,
  mood = 'happy',
  className = '',
}) {
  const plumage =
    PLUMAGE_OPTIONS.find((item) => item.id === plumageId) || PLUMAGE_OPTIONS[0];

  // Authentic Bushtit natural palettes anchored to each plumage choice
  const palettes = {
    'classic-grey': {
      cap: '#8B7D72',      // signature warm brownish-grey bushtit crown
      back: '#94A3B8',     // soft smoky ash-grey back
      wing: '#64748B',     // deeper slate-grey folded wing
      tail: '#64748B',
      belly: '#F5F0E6',    // fluffy pale buff-cream underside & cheek
      cheek: '#FDA4AF',
    },
    'cinnamon-chest': {
      cap: '#8C6248',
      back: '#A89F96',
      wing: '#786B61',
      tail: '#786B61',
      belly: '#FDE2C4',
      cheek: '#FB923C',
    },
    'twilight-lavender': {
      cap: '#7C6FA6',
      back: '#A78BFA',
      wing: '#6D54B5',
      tail: '#6D54B5',
      belly: '#F5F0FF',
      cheek: '#F472B6',
    },
    'sunlit-oat': {
      cap: '#A68358',
      back: '#D6B98C',
      wing: '#9E7D52',
      tail: '#9E7D52',
      belly: '#FEF7DF',
      cheek: '#FDBA74',
      bg: '#FEF3C7',
    },
    sunflower: {
      cap: '#78350F',
      back: '#FACC15',
      wing: '#92400E',
      tail: '#B45309',
      belly: '#FEF9C3',
      cheek: '#FB923C',
      bg: '#FEF08A',
    },
    enchanted: {
      cap: '#7E22CE',
      back: '#C084FC',
      wing: '#2DD4BF',
      tail: '#A855F7',
      belly: '#FAE8FF',
      cheek: '#FEF08A',
      bg: '#E9D5FF',
    },
    royal: {
      cap: '#312E81',
      back: '#4F46E5',
      wing: '#F59E0B',
      tail: '#3730A3',
      belly: '#FEF3C7',
      cheek: '#F472B6',
      bg: '#E0E7FF',
    },
    forest: {
      cap: '#166534',
      back: '#22C55E',
      wing: '#15803D',
      tail: '#166534',
      belly: '#DCFCE7',
      cheek: '#FDA4AF',
      bg: '#D1FAE5',
    },
    zombie: {
      cap: '#4D7C0F',
      back: '#86EFAC',
      wing: '#3F6212',
      tail: '#65A30D',
      belly: '#ECFCCB',
      cheek: '#C084FC',
      bg: '#ECFCCB',
    },
    corrupted: {
      cap: '#1E1B4B',
      back: '#312E81',
      wing: '#BE123C',
      tail: '#4C1D95',
      belly: '#4338CA',
      cheek: '#22D3EE',
      bg: '#DDD6FE',
    },
    angel: {
      cap: '#F8FAFC',
      back: '#FFFFFF',
      wing: '#BAE6FD',
      tail: '#E0F2FE',
      belly: '#FEF9C3',
      cheek: '#FBCFE8',
      bg: '#E0F2FE',
    },
    devil: {
      cap: '#991B1B',
      back: '#EF4444',
      wing: '#450A0A',
      tail: '#991B1B',
      belly: '#FCA5A5',
      cheek: '#FACC15',
      bg: '#FEE2E2',
    },
  };

  const p = palettes[plumage.id] || palettes['classic-grey'];
  const skinId = plumage.id;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 150"
      className={`shrink-0 overflow-visible ${className}`}
      role="img"
      aria-label={`Bushtit Explorer with ${plumage.name} plumage`}
    >
      {/* Cozy circular webtoon frame */}
      <circle cx="76" cy="76" r="62" fill={p.bg || '#FEF3C7'} stroke="#292524" strokeWidth="3.5" />
      <circle
        cx="76"
        cy="76"
        r="55"
        fill="none"
        stroke={skinId === 'corrupted' ? '#E11D48' : skinId === 'enchanted' ? '#A855F7' : '#F59E0B'}
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.6"
      />

      {/* Sunflower Petals Halo behind the bird! */}
      {skinId === 'sunflower' && (
        <g transform="translate(65, 56)">
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-30"
              rx="6.5"
              ry="12"
              transform={`rotate(${deg})`}
              fill="#FACC15"
              stroke="#292524"
              strokeWidth="2"
            />
          ))}
        </g>
      )}

      {/* Little courtyard twig perch */}
      <path
        d="M24 114 Q74 106 124 112"
        fill="none"
        stroke="#78350F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M24 114 Q74 106 124 112"
        fill="none"
        stroke="#292524"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Tiny twig leaf */}
      <path
        d="M114 110 Q124 98 134 104 Q126 114 114 110 Z"
        fill="#4ADE80"
        stroke="#292524"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* ICONIC BUSHTIT LONG SLENDER TAIL (almost as long as the body!) */}
      <path
        d="M95 82 L151 116 L145 123 L89 93 Z"
        fill={p.tail}
        stroke="#292524"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Center tail feather seam */}
      <line
        x1="97"
        y1="89"
        x2="146"
        y2="119"
        stroke="#292524"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Devil skin cute pointy arrow tail-tip! */}
      {skinId === 'devil' && (
        <polygon
          points="146,118 158,113 155,127 142,126"
          fill="#DC2626"
          stroke="#292524"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {/* Delicate thin bushtit legs gripping the twig */}
      <path
        d="M66 98 L63 111 M79 98 L77 110"
        stroke="#292524"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Tiny toes */}
      <path
        d="M59 111 L68 111 M73 110 L82 110"
        stroke="#292524"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* FLUFFY NECKLESS COTTON-BALL BODY + HEAD (continuous smooth bushtit profile!) */}
      <path
        d="M40 64
           C37 46 51 33 67 34
           C83 35 94 46 101 62
           C108 77 104 95 87 101
           C69 107 47 101 41 86
           C38 79 39 71 40 64 Z"
        fill={p.back}
        stroke="#292524"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />

      {/* Pale fluffy cheek & rounded belly (classic Bushtit light underside) */}
      <path
        d="M41 64
           C43 56 54 55 62 61
           C71 68 78 82 74 97
           C57 101 44 93 41 81
           C39 74 40 69 41 64 Z"
        fill={p.belly}
      />

      {/* Signature Bushtit warm brownish-grey crown cap */}
      <path
        d="M41 58
           C42 42 54 34 67 34
           C78 35 87 41 91 49
           C78 49 67 52 57 56
           C50 58 45 59 41 58 Z"
        fill={p.cap}
      />

      {/* Re-stroke outer body silhouette cleanly over cap/belly */}
      <path
        d="M40 64
           C37 46 51 33 67 34
           C83 35 94 46 101 62
           C108 77 104 95 87 101
           C69 107 47 101 41 86
           C38 79 39 71 40 64 Z"
        fill="none"
        stroke="#292524"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />

      {/* Neat tucked folded wing with soft feather lines */}
      <path
        d="M66 63
           C82 59 99 68 103 84
           C94 92 78 93 67 86
           C61 81 61 68 66 63 Z"
        fill={p.wing}
        stroke="#292524"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M72 72 Q86 72 95 80 M71 80 Q83 82 92 86"
        fill="none"
        stroke={p.belly}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* TINY STUBBY DARK BUSHTIT BILL */}
      <polygon
        points="40,57 29,60 40,64"
        fill="#292524"
        stroke="#292524"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Cute dark bead eye with subtle golden Bushtit ring & shiny glint */}
      {mood === 'excited' ? (
        <path
          d="M48 56 Q52 50 57 56"
          fill="none"
          stroke="#292524"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : skinId === 'corrupted' ? (
        <g>
          <circle cx="52" cy="54" r="6" fill="#0F172A" stroke="#22D3EE" strokeWidth="2" />
          <circle cx="52" cy="54" r="2.8" fill="#22D3EE" />
          <circle cx="51" cy="52.5" r="1.1" fill="#FFFFFF" />
        </g>
      ) : skinId === 'zombie' ? (
        <g>
          <circle cx="52" cy="54" r="6.4" fill="#FEF08A" stroke="#292524" strokeWidth="2.2" />
          <circle cx="51" cy="55" r="2.2" fill="#292524" />
        </g>
      ) : (
        <g>
          <circle cx="52" cy="54" r="5.3" fill="#292524" />
          <circle cx="52" cy="54" r="6.6" fill="none" stroke={p.belly} strokeWidth="1.2" opacity="0.7" />
          <circle cx="50.5" cy="52.3" r="1.9" fill="#FFFFFF" />
          <circle cx="53.6" cy="55.6" r="0.9" fill="#FFFFFF" />
        </g>
      )}

      {/* Soft blush cheek */}
      <ellipse cx="56" cy="63" rx="4.5" ry="2.8" fill={p.cheek} opacity="0.65" />

      {/* === SPECIAL SKIN FLAIR ACCESSORIES === */}
      {/* Angel: Glowing Golden Halo */}
      {skinId === 'angel' && (
        <g>
          <ellipse
            cx="65"
            cy="22"
            rx="19"
            ry="6"
            fill="none"
            stroke="#FACC15"
            strokeWidth="5"
          />
          <ellipse
            cx="65"
            cy="22"
            rx="19"
            ry="6"
            fill="none"
            stroke="#292524"
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Devil: Cute Little Crimson Horns */}
      {skinId === 'devil' && (
        <g>
          <path
            d="M52 38 Q46 24 56 26 Q56 32 60 36 Z"
            fill="#7F1D1D"
            stroke="#292524"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M74 37 Q82 23 86 29 Q81 35 79 40 Z"
            fill="#7F1D1D"
            stroke="#292524"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Royal: Tiny Jeweled Golden Crown */}
      {skinId === 'royal' && (
        <g transform="translate(65, 31) rotate(5)">
          <polygon
            points="-15,4 -13,-10 -5,-2 0,-13 5,-2 13,-10 15,4"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-2" r="2.6" fill="#EF4444" stroke="#292524" strokeWidth="1.2" />
          <circle cx="-9" cy="0" r="1.8" fill="#38BDF8" />
          <circle cx="9" cy="0" r="1.8" fill="#38BDF8" />
        </g>
      )}

      {/* Forest: Sprouting Twin Oak Leaves on Head */}
      {skinId === 'forest' && (
        <g transform="translate(65, 34)">
          <path d="M0 0 Q-12 -14 -20 -6 Q-10 4 0 0 Z" fill="#4ADE80" stroke="#292524" strokeWidth="2.2" />
          <path d="M0 0 Q10 -16 19 -8 Q10 2 0 0 Z" fill="#22C55E" stroke="#292524" strokeWidth="2.2" />
        </g>
      )}

      {/* Zombie: Cozy Cute Band-Aid Patch & Goofy Belly Stitch */}
      {skinId === 'zombie' && (
        <g>
          <rect
            x="72"
            y="69"
            width="16"
            height="7"
            rx="2.5"
            transform="rotate(-18 80 72)"
            fill="#FEF3C7"
            stroke="#292524"
            strokeWidth="1.8"
          />
          <path
            d="M49 82 Q57 86 64 81 M53 80 L52 86 M59 81 L60 86"
            fill="none"
            stroke="#292524"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Enchanted: Floating Starlight Sparkles */}
      {skinId === 'enchanted' && (
        <g>
          <path
            d="M36 32 L38 26 L40 32 L46 34 L40 36 L38 42 L36 36 L30 34 Z"
            fill="#FEF08A"
            stroke="#292524"
            strokeWidth="1.3"
          />
          <path
            d="M104 42 L106 37 L108 42 L113 44 L108 46 L106 51 L104 46 L99 44 Z"
            fill="#5EEAD4"
            stroke="#292524"
            strokeWidth="1.3"
          />
          <circle cx="96" cy="28" r="3" fill="#F0ABFC" stroke="#292524" strokeWidth="1.2" />
        </g>
      )}

      {/* Corrupted: Floating Neon Void Shards & Wing Lightning */}
      {skinId === 'corrupted' && (
        <g>
          <polygon points="34,34 40,24 44,35 38,42" fill="#F43F5E" stroke="#292524" strokeWidth="1.8" />
          <polygon points="106,46 112,35 116,48 110,54" fill="#22D3EE" stroke="#292524" strokeWidth="1.8" />
          <path
            d="M74 70 L82 76 L77 81 L88 86"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Unlocked Maker Gear 1: Firefly Miner Headlamp */}
      {gearId === 'headlamp' && (
        <g>
          <path
            d="M42 46 Q62 39 86 46"
            fill="none"
            stroke="#65A30D"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <polygon points="43,45 14,32 22,55" fill="#FEF08A" opacity="0.5" />
          <circle cx="45" cy="44" r="7.2" fill="#FDE047" stroke="#292524" strokeWidth="2.6" />
          <circle cx="44" cy="44" r="3.2" fill="#FFFFFF" />
        </g>
      )}

      {/* Unlocked Maker Gear 2: Acorn-Cap Beret */}
      {gearId === 'beret' && (
        <g transform="rotate(8 65 34)">
          <path
            d="M65 21 Q69 13 75 15"
            fill="none"
            stroke="#78350F"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M43 38 C45 20 84 20 86 38 Z"
            fill="#B45309"
            stroke="#292524"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M52 36 L58 27 M61 36 L67 26 M70 36 L76 27 M57 27 L66 36 M66 26 L75 36"
            stroke="#78350F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect
            x="41"
            y="35"
            width="47"
            height="5.5"
            rx="3"
            fill="#D97706"
            stroke="#292524"
            strokeWidth="2.4"
          />
        </g>
      )}

      {/* Unlocked Maker Gear 3: Dewdrop Loupe */}
      {gearId === 'loupe' && (
        <g>
          <path
            d="M42 52 Q66 47 88 52"
            fill="none"
            stroke="#D97706"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx="52"
            cy="54"
            r="9.5"
            fill="#BAE6FD"
            fillOpacity="0.55"
            stroke="#B45309"
            strokeWidth="3"
          />
          <circle cx="52" cy="54" r="9.5" fill="none" stroke="#292524" strokeWidth="1.3" />
          <path
            d="M47 50 Q50 47 54 49"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M39 42 L41 38 L43 42 L47 44 L43 46 L41 50 L39 46 L35 44 Z"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="1.2"
          />
        </g>
      )}
    </svg>
  );
}

export default function BushtitCreator({
  profile,
  currentLevel = 0,
  onSave,
  isModal = false,
  onClose,
}) {
  const [name, setName] = useState(profile?.name || 'Pip');
  const [plumage, setPlumage] = useState(profile?.plumage || 'classic-grey');
  const [gear, setGear] = useState(profile?.gear || 'none');

  const handleRandomName = () => {
    const others = COZY_NAMES.filter((n) => n !== name);
    const next = others[Math.floor(Math.random() * others.length)] || 'Pip';
    setName(next);
    soundEngine.playHint();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    soundEngine.playSuccess();
    soundEngine.playChirp();
    onSave({
      name: name.trim() || 'Pip',
      plumage,
      gear,
    });
  };

  return (
    <div
      className={`bg-amber-50 rounded-3xl border-2 border-stone-800 shadow-[6px_6px_0px_#292524] overflow-hidden ${
        isModal ? 'max-w-3xl w-full' : 'max-w-4xl mx-auto'
      }`}
    >
      <div className="bg-amber-200 border-b-2 border-stone-800 px-6 py-4 flex items-center justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Make Your Bushtit!
        </h2>
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="webtoon-btn bg-white hover:bg-stone-100 rounded-xl px-4 py-2 text-base font-bold text-stone-800 cursor-pointer"
          >
            Close
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Big Visual Bushtit Preview */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-gradient-to-b from-sky-100 via-amber-50 to-orange-100 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_#292524] p-6 webtoon-halftone">
          <div className="my-2 animate-gentle-bob">
            <BushtitAvatar plumageId={plumage} gearId={gear} size={190} />
          </div>
          <div className="mt-3 bg-white rounded-2xl border-2 border-stone-800 px-5 py-2 text-center shadow-[2px_2px_0px_#292524]">
            <p className="font-display text-2xl font-bold text-stone-900">
              {name.trim() || 'Pip'}
            </p>
          </div>
        </div>

        {/* Clean Visual Controls */}
        <div className="md:col-span-7 space-y-5">
          {/* 1. Name */}
          <div>
            <label
              htmlFor="explorer-name"
              className="block text-base font-extrabold text-stone-800 mb-2"
            >
              1. Name
            </label>
            <div className="flex gap-2">
              <input
                id="explorer-name"
                type="text"
                maxLength={18}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type a name..."
                className="flex-1 bg-white rounded-xl border-2 border-stone-800 px-4 py-3 font-display text-xl font-bold text-stone-900 shadow-[2px_2px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="button"
                onClick={handleRandomName}
                className="webtoon-btn bg-amber-100 hover:bg-amber-200 rounded-xl px-4 py-3 font-bold text-base text-stone-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-5 h-5" />
                Random
              </button>
            </div>
          </div>

          {/* 2. Bushtit Skins */}
          <div>
            <p className="text-base font-extrabold text-stone-800 mb-2">
              2. Bushtit Skin ({PLUMAGE_OPTIONS.length} Styles!)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {PLUMAGE_OPTIONS.map((option) => {
                const isSelected = plumage === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setPlumage(option.id);
                      soundEngine.playChirp();
                    }}
                    className={`rounded-xl border-2 border-stone-800 p-2.5 transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-200 shadow-[3px_3px_0px_#292524] -translate-y-0.5'
                        : 'bg-white hover:bg-amber-50 shadow-[2px_2px_0px_#292524]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full border-2 border-stone-800 shrink-0 ${option.swatchBg}`}
                      />
                      <span className="font-display font-bold text-sm text-stone-900 text-left truncate">
                        {option.name}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-stone-900 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Gear */}
          <div>
            <p className="text-base font-extrabold text-stone-800 mb-2">
              3. Gear
            </p>
            <div className="grid grid-cols-2 gap-3">
              {GEAR_OPTIONS.map((item) => {
                const isUnlocked = currentLevel >= item.unlockLevel;
                const isSelected = gear === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (isUnlocked) {
                        setGear(item.id);
                        soundEngine.playClick();
                      }
                    }}
                    className={`rounded-xl border-2 border-stone-800 p-3.5 transition-all flex items-center justify-between gap-2 ${
                      !isUnlocked
                        ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                        : isSelected
                          ? 'bg-teal-200 shadow-[3px_3px_0px_#292524] -translate-y-0.5 cursor-pointer'
                          : 'bg-white hover:bg-teal-50 shadow-[2px_2px_0px_#292524] cursor-pointer'
                    }`}
                  >
                    <span className="font-display font-bold text-base text-stone-900 text-left leading-tight">
                      {item.name}
                    </span>
                    {!isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold bg-stone-300 border border-stone-700 rounded-full px-2 py-0.5 shrink-0">
                        <Lock className="w-3.5 h-3.5" /> Lv.{item.unlockLevel}
                      </span>
                    ) : isSelected ? (
                      <Check className="w-5 h-5 text-stone-900 shrink-0" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="webtoon-btn w-full bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl py-3.5 px-7 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-6 h-6" />
            {isModal ? 'Save Bushtit!' : 'Start Exploring!'}
          </button>
        </div>
      </form>
    </div>
  );
}
