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
    },
  };

  const p = palettes[plumage.id] || palettes['classic-grey'];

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
      <circle cx="76" cy="76" r="62" fill="#FEF3C7" stroke="#292524" strokeWidth="3.5" />
      <circle
        cx="76"
        cy="76"
        r="55"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.55"
      />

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

          {/* 2. Feathers */}
          <div>
            <p className="text-base font-extrabold text-stone-800 mb-2">
              2. Feathers
            </p>
            <div className="grid grid-cols-2 gap-3">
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
                    className={`rounded-xl border-2 border-stone-800 p-3.5 transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-200 shadow-[3px_3px_0px_#292524] -translate-y-0.5'
                        : 'bg-white hover:bg-amber-50 shadow-[2px_2px_0px_#292524]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-full border-2 border-stone-800 shrink-0 ${option.swatchBg}`}
                      />
                      <span className="font-display font-bold text-base text-stone-900 text-left">
                        {option.name}
                      </span>
                    </div>
                    {isSelected && <Check className="w-5 h-5 text-stone-900 shrink-0" />}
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
