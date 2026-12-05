import React, { useState } from 'react';
import { Sparkles, Lock, Check, Shuffle } from 'lucide-react';
import {
  PLUMAGE_OPTIONS,
  GEAR_OPTIONS,
  EYE_COLOR_OPTIONS,
  getSkinStagePower,
} from '../data/progressionData';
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

const SKIN_FORM_NAMES = {
  rainbow: ['Rainbow', 'Prism-Wing Rainbow', 'Supreme Rainbow Aurora'],
  christmas: ['Christmas', 'Holly-Light Christmas', 'Santa’s Aurora Legend'],
  reindeer: ['Reindeer', 'Sleigh-Dash Reindeer', 'Northern-Lights Blitzen'],
  corrupted: ['Corrupted', 'Void-Wing Corrupted', 'Corrupted Overlord'],
  angel: ['Angel', 'Radiant Angel', 'Seraphim Arch-Angel'],
  devil: ['Devil', 'Inferno Devil', 'Shadow-Flame Lord'],
  enchanted: ['Enchanted', 'Starlight Fairy', 'Mythic Forest Spirit'],
  royal: ['Royal', 'Royal Knight', 'Emperor Bushtit'],
  sunflower: ['Sunflower', 'Sunburst Bloom', 'Solar Titan'],
  forest: ['Forest', 'Moss-Wing Guardian', 'Ancient Grove Spirit'],
  zombie: ['Zombie', 'Franken-Bushtit', 'Mega Monster Bushtit'],
  skeleton: ['Skeleton', 'Bone-Wing Skeleton', 'Phantom Bone King'],
  adopted: ['Adopted', 'Beloved House-Bird', 'Golden-Collar Champion'],
  technology: ['Technology', 'Cyber-Jet Bushtit', 'Quantum Mecha-Bushtit'],
};

export function getBushtitEvolution(energy = 40, plumageId = 'classic-grey') {
  const tier = energy >= 200 ? 3 : energy >= 100 ? 2 : 1;
  const names = SKIN_FORM_NAMES[plumageId] || ['Cozy', 'Sky-Soarer', 'Mythic Sky Legend'];
  return {
    tier,
    stageLabel: `Stage ${tier}`,
    formLabel: `Stage ${tier}`,
    stageRank: tier === 3 ? 'Full Stage' : tier === 2 ? 'Medium Stage' : 'Starter Stage',
    title: names[tier - 1],
    nextEnergy: tier === 1 ? 100 : tier === 2 ? 200 : 300,
  };
}

/**
 * Authentic American Bushtit (Psaltriparus minimus) in cozy Korean webtoon ink style:
 * - Fluffy, nearly neckless cotton-ball body in perched side-3/4 profile
 * - Iconic long, slender straight tail almost as long as the body
 * - Tiny stubby dark bill (not a big orange beak!)
 * - Soft warm crown cap blending into a pale cheek & fluffy belly
 * - Energy Evolution Forms: Form 1 (base) -> Form 2 (powerful spread wings + aura) -> Form 3 (mega wings + mythic crown/shards)
 */
export function BushtitAvatar({
  plumageId = 'classic-grey',
  gearId = 'none',
  eyeColorId = 'default',
  energy = 40,
  size = 120,
  mood = 'happy',
  className = '',
}) {
  const plumage =
    PLUMAGE_OPTIONS.find((item) => item.id === plumageId) || PLUMAGE_OPTIONS[0];
  const customEye =
    EYE_COLOR_OPTIONS.find((item) => item.id === eyeColorId) || EYE_COLOR_OPTIONS[0];
  const hasCustomEye = Boolean(customEye && customEye.iris);
  const formTier = energy >= 200 ? 3 : energy >= 100 ? 2 : 1;

  // Authentic Bushtit natural & fantasy palettes anchored to each skin choice
  const palettes = {
    rainbow: {
      cap: '#F43F5E',
      back: 'url(#bushtit-rainbow-grad)',
      wing: 'url(#bushtit-rainbow-wing)',
      tail: 'url(#bushtit-rainbow-grad)',
      belly: '#FFFBEB',
      cheek: '#FACC15',
      bg: '#E0F2FE',
    },
    christmas: {
      cap: '#DC2626',
      back: '#16A34A',
      wing: '#DC2626',
      tail: '#EF4444',
      belly: '#FFFFFF',
      cheek: '#FDA4AF',
      bg: '#DCFCE7',
    },
    reindeer: {
      cap: '#92400E',
      back: '#B45309',
      wing: '#78350F',
      tail: '#92400E',
      belly: '#FEF3C7',
      cheek: '#FB7185',
      bg: '#FEF3C7',
    },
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
    skeleton: {
      cap: '#F8FAFC',
      back: '#1E293B',
      wing: '#0F172A',
      tail: '#E2E8F0',
      belly: '#0F172A',
      cheek: '#CBD5E1',
      bg: '#E2E8F0',
    },
    adopted: {
      cap: '#A16207',
      back: '#D6B98C',
      wing: '#92400E',
      tail: '#92400E',
      belly: '#FFFBEB',
      cheek: '#FDA4AF',
      bg: '#FFE4E6',
    },
    technology: {
      cap: '#64748B',
      back: '#CBD5E1',
      wing: '#0284C7',
      tail: '#475569',
      belly: '#E0F2FE',
      cheek: '#22D3EE',
      bg: '#CFFAFE',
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
      {/* Rainbow SVG Gradients */}
      <defs>
        <linearGradient id="bushtit-rainbow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="25%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#4ADE80" />
          <stop offset="75%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="bushtit-rainbow-wing" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
      </defs>

      {/* Cozy circular webtoon frame */}
      <circle cx="76" cy="76" r="62" fill={p.bg || '#FEF3C7'} stroke="#292524" strokeWidth="3.5" />

      {/* Rainbow Bushtit: Glowing 5-Band Rainbow Arc & Fluffy Clouds behind bird! */}
      {skinId === 'rainbow' && (
        <g>
          <path d="M26 92 A48 48 0 0 1 124 92" fill="none" stroke="#FB7185" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M31 92 A43 43 0 0 1 119 92" fill="none" stroke="#FBBF24" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M36 92 A38 38 0 0 1 114 92" fill="none" stroke="#4ADE80" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M41 92 A33 33 0 0 1 109 92" fill="none" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M46 92 A28 28 0 0 1 104 92" fill="none" stroke="#C084FC" strokeWidth="5.5" strokeLinecap="round" />
          {/* Fluffy clouds at rainbow ends */}
          <circle cx="28" cy="96" r="8" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
          <circle cx="36" cy="98" r="7" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
          <circle cx="120" cy="96" r="8" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
          <circle cx="112" cy="98" r="7" fill="#FFFFFF" stroke="#292524" strokeWidth="1.8" />
        </g>
      )}
      <circle
        cx="76"
        cy="76"
        r="55"
        fill="none"
        stroke={skinId === 'corrupted' ? '#E11D48' : skinId === 'enchanted' ? '#A855F7' : '#F59E0B'}
        strokeWidth={formTier === 3 ? '3.5' : formTier === 2 ? '2.5' : '1.5'}
        strokeDasharray={formTier === 3 ? '8 4' : '4 6'}
        opacity={formTier >= 2 ? '0.9' : '0.6'}
      />

      {/* === FORM 2 & FORM 3 SKIN-SPECIFIC EVOLUTIONS (Behind Body) === */}
      {formTier >= 2 && (
        <g>
          {/* Radiant Evolution Energy Glow */}
          <circle
            cx="72"
            cy="72"
            r={formTier === 3 ? '51' : '45'}
            fill={
              skinId === 'corrupted'
                ? '#F43F5E'
                : skinId === 'devil'
                  ? '#EF4444'
                  : skinId === 'angel'
                    ? '#FEF08A'
                    : skinId === 'enchanted'
                      ? '#D946EF'
                      : skinId === 'forest'
                        ? '#4ADE80'
                        : skinId === 'zombie'
                          ? '#A3E635'
                          : skinId === 'technology'
                            ? '#22D3EE'
                            : '#FDE047'
            }
            opacity={formTier === 3 ? '0.26' : '0.16'}
          />

          {/* 1. DEVIL: Huge Jagged Demon Bat-Wings + Mini Flame Trident in Form 3 */}
          {skinId === 'devil' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 L10 24 L24 50 L10 64 L28 74 L20 88 L48 80 Z'
                    : 'M52 68 L22 40 L30 56 L22 68 L48 78 Z'
                }
                fill="#7F1D1D"
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 L142 22 L128 48 L142 62 L124 74 L132 88 L98 78 Z'
                    : 'M94 66 L128 38 L120 56 L128 68 L98 76 Z'
                }
                fill="#DC2626"
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path d="M46 70 L24 46 M98 66 L126 42" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
              {formTier === 3 && (
                /* Playful Mini Flame Trident beside Devil Bushtit */
                <g transform="translate(124, 38) rotate(14)">
                  <line x1="0" y1="0" x2="0" y2="54" stroke="#7F1D1D" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M-9 2 L-9 -12 M0 2 L0 -16 M9 2 L9 -12 M-9 2 L9 2" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
                </g>
              )}
            </g>
          )}

          {/* 2. CORRUPTED: Void Crystal Wings + Glitch Lightning */}
          {skinId === 'corrupted' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 L18 34 L28 54 L16 64 L32 72 L24 84 L48 80 Z'
                    : 'M52 68 L24 44 L32 58 L24 68 L48 78 Z'
                }
                fill="#4C1D95"
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 L132 32 L122 52 L136 62 L118 72 L126 84 L98 78 Z'
                    : 'M94 66 L126 42 L118 58 L126 68 L98 76 Z'
                }
                fill="#BE123C"
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path d="M46 70 L28 52 M98 66 L120 48" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {/* 3. ZOMBIE -> FRANKENSTEIN MONSTER! (NO wings — Neck Bolts, Goofy Hammer in Head & Lightning Zaps!) */}
          {skinId === 'zombie' && (
            <g>
              {/* Frankenstein metal neck bolts sticking out both sides */}
              <rect x="26" y="64" width="16" height="8" rx="2" fill="#94A3B8" stroke="#292524" strokeWidth="2.2" />
              <rect x="23" y="61" width="6" height="14" rx="2" fill="#CBD5E1" stroke="#292524" strokeWidth="2" />
              <rect x="94" y="62" width="16" height="8" rx="2" fill="#94A3B8" stroke="#292524" strokeWidth="2.2" />
              <rect x="107" y="59" width="6" height="14" rx="2" fill="#CBD5E1" stroke="#292524" strokeWidth="2" />
              {/* Goofy cartoon mallet/hammer sticking playfully out of Frankenstein Bushtit's head! */}
              <g transform="translate(76, 30) rotate(22)">
                <rect x="-3" y="-14" width="6" height="22" rx="2" fill="#B45309" stroke="#292524" strokeWidth="2.2" />
                <rect x="-14" y="-24" width="28" height="13" rx="4" fill="#64748B" stroke="#292524" strokeWidth="2.4" />
                <line x1="-8" y1="-20" x2="8" y2="-20" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              </g>
              {/* Form 3: Crackling Green-Yellow Frankenstein Lightning Bolts! */}
              {formTier === 3 && (
                <g>
                  <path d="M18 44 L28 52 L22 57 L34 65" fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M126 42 L116 52 L123 57 L112 66" fill="none" stroke="#A3E635" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="20" cy="40" r="4" fill="#FEF08A" stroke="#292524" strokeWidth="1.5" />
                  <circle cx="128" cy="39" r="4" fill="#BEF264" stroke="#292524" strokeWidth="1.5" />
                </g>
              )}
            </g>
          )}

          {/* 4. TECHNOLOGY -> MECHA JET-PACK BOOSTERS & HOLO-SHIELD! */}
          {skinId === 'technology' && (
            <g>
              {/* Twin Silver Rocket Jet-Pack Boosters */}
              <rect x="92" y="54" width="16" height="28" rx="6" fill="#64748B" stroke="#292524" strokeWidth="2.4" />
              <rect x="96" y="58" width="8" height="10" rx="2" fill="#22D3EE" />
              {/* Glowing Plasma Jet Flame */}
              <polygon
                points={formTier === 3 ? '94,82 106,82 100,114' : '95,82 105,82 100,102'}
                fill="#38BDF8"
                stroke="#292524"
                strokeWidth="2"
              />
              <polygon points="97,82 103,82 100,98" fill="#FEF08A" />
              {formTier === 3 && (
                /* Form 3: Holographic Energy Shield Ring */
                <circle
                  cx="70"
                  cy="70"
                  r="52"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="3"
                  strokeDasharray="12 6"
                />
              )}
            </g>
          )}

          {/* 5. FOREST -> BRANCHING TREE-ANTLERS & BLOOMING VINES! (No generic wings!) */}
          {skinId === 'forest' && (
            <g>
              {/* Left & Right Branching Mossy Tree-Antlers */}
              <path
                d="M52 38 Q38 22 30 12 M42 26 L26 24 M46 30 L44 14"
                fill="none"
                stroke="#78350F"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M78 38 Q92 22 100 12 M88 26 L104 24 M84 30 L86 14"
                fill="none"
                stroke="#78350F"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle cx="30" cy="12" r="5" fill="#4ADE80" stroke="#292524" strokeWidth="1.8" />
              <circle cx="100" cy="12" r="5" fill="#4ADE80" stroke="#292524" strokeWidth="1.8" />
              {formTier === 3 && (
                /* Form 3: Pink Forest Blossoms & Glowing Berries on Antlers */
                <g>
                  <circle cx="26" cy="24" r="5" fill="#FB7185" stroke="#292524" strokeWidth="1.6" />
                  <circle cx="104" cy="24" r="5" fill="#FB7185" stroke="#292524" strokeWidth="1.6" />
                  <circle cx="44" cy="14" r="4" fill="#FEF08A" stroke="#292524" strokeWidth="1.5" />
                  <circle cx="86" cy="14" r="4" fill="#FEF08A" stroke="#292524" strokeWidth="1.5" />
                </g>
              )}
            </g>
          )}

          {/* 6. SUNFLOWER -> BLAZING SUN-RAY MANE & ORBITING BUMBLEBEES! */}
          {skinId === 'sunflower' && (
            <g>
              {formTier === 3 && (
                <g transform="translate(65, 58)">
                  {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((deg) => (
                    <polygon
                      key={deg}
                      points="-5,-38 0,-52 5,-38"
                      transform={`rotate(${deg})`}
                      fill="#FB923C"
                      stroke="#292524"
                      strokeWidth="1.6"
                    />
                  ))}
                </g>
              )}
              {/* Cute Little Orbiting Bumblebee */}
              <g transform="translate(114, 42)">
                <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
                <line x1="-2" y1="-5" x2="-2" y2="5" stroke="#292524" strokeWidth="2.2" />
                <line x1="3" y1="-4.5" x2="3" y2="4.5" stroke="#292524" strokeWidth="2.2" />
                <ellipse cx="-1" cy="-6" rx="4" ry="2.5" fill="#FFFFFF" stroke="#292524" strokeWidth="1.2" />
              </g>
            </g>
          )}

          {/* 7. ROYAL -> VELVET EMPEROR CAPE & GOLDEN SCEPTER! */}
          {skinId === 'royal' && (
            <g>
              {/* Plush Ermine-Trimmed Royal Velvet Cape */}
              <path
                d="M78 56 Q116 54 128 96 Q102 104 78 96 Z"
                fill="#4338CA"
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M78 96 Q102 104 128 96"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {formTier === 3 && (
                /* Floating Golden Ruby Scepter */
                <g transform="translate(26, 44) rotate(-14)">
                  <line x1="0" y1="0" x2="0" y2="44" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="0" cy="-4" r="8" fill="#FACC15" stroke="#292524" strokeWidth="2.2" />
                  <circle cx="0" cy="-4" r="3.5" fill="#EF4444" />
                </g>
              )}
            </g>
          )}

          {/* 8. ADOPTED -> COZY PET CUSHION, RIBBON BOW & LOVE HEARTS! */}
          {skinId === 'adopted' && (
            <g>
              {/* Fluffy Pink Pet Bed Cushion on the branch */}
              <ellipse cx="70" cy="108" rx="40" ry="11" fill="#FBCFE8" stroke="#292524" strokeWidth="2.4" />
              <ellipse cx="70" cy="106" rx="28" ry="6" fill="#FCE7F3" />
              {/* Cute Bow on Top of Head */}
              <g transform="translate(68, 32)">
                <polygon points="0,0 -11,-7 -11,7" fill="#FB7185" stroke="#292524" strokeWidth="2" />
                <polygon points="0,0 11,-7 11,7" fill="#FB7185" stroke="#292524" strokeWidth="2" />
                <circle cx="0" cy="0" r="3.5" fill="#FEF08A" stroke="#292524" strokeWidth="1.6" />
              </g>
              {formTier === 3 && (
                /* Extra Floating Love Hearts */
                <g>
                  <path d="M24 52 C24 47 30 46 31 50 C32 46 38 47 38 52 C38 57 31 61 31 62 C31 61 24 57 24 52 Z" fill="#F43F5E" stroke="#292524" strokeWidth="1.8" />
                  <path d="M108 60 C108 56 113 55 114 58 C115 55 120 56 120 60 C120 64 114 67 114 68 C114 67 108 64 108 60 Z" fill="#FB7185" stroke="#292524" strokeWidth="1.6" />
                </g>
              )}
            </g>
          )}

          {/* 9. SKELETON -> BONE WINGS & FLOATING BLUE SPIRIT FLAMES! */}
          {skinId === 'skeleton' && (
            <g>
              <path
                d={formTier === 3 ? 'M50 68 L20 38 M48 73 L18 58 M48 78 L24 76' : 'M50 68 L26 48 M48 74 L26 64'}
                stroke="#F8FAFC"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d={formTier === 3 ? 'M96 66 L128 36 M98 72 L130 56 M98 78 L124 74' : 'M96 66 L122 46 M98 72 L122 62'}
                stroke="#F8FAFC"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {formTier === 3 && (
                /* Floating Ghostly Blue Spirit Flames */
                <g>
                  <path d="M26 30 Q30 18 34 30 Q30 34 26 30 Z" fill="#38BDF8" stroke="#292524" strokeWidth="1.6" />
                  <path d="M114 28 Q118 16 122 28 Q118 32 114 28 Z" fill="#38BDF8" stroke="#292524" strokeWidth="1.6" />
                </g>
              )}
            </g>
          )}

          {/* 10. ENCHANTED -> BUTTERFLY FAIRY WINGS & FLOATING MAGIC WAND! */}
          {skinId === 'enchanted' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 C22 34 14 60 32 74 C22 84 32 94 48 82 Z'
                    : 'M52 68 C26 42 22 64 36 74 C28 82 36 90 48 80 Z'
                }
                fill="#2DD4BF"
                stroke="#292524"
                strokeWidth="2.5"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 C126 30 136 58 116 74 C128 84 116 94 98 80 Z'
                    : 'M94 66 C120 40 126 62 112 74 C120 82 112 90 98 78 Z'
                }
                fill="#F0ABFC"
                stroke="#292524"
                strokeWidth="2.5"
              />
              {formTier === 3 && (
                /* Floating Starlight Magic Wand */
                <g transform="translate(24, 34) rotate(-25)">
                  <line x1="0" y1="6" x2="0" y2="34" stroke="#7E22CE" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="0,-6 3,1 10,2 5,7 6,14 0,10 -6,14 -5,7 -10,2 -3,1" fill="#FEF08A" stroke="#292524" strokeWidth="1.6" />
                </g>
              )}
            </g>
          )}

          {/* 11. ANGEL -> SERAPHIM DOUBLE FEATHER WINGS! */}
          {skinId === 'angel' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 C24 30 12 44 22 62 C16 68 22 76 34 76 C28 84 36 88 48 80 Z'
                    : 'M52 68 C30 42 20 52 28 66 C24 72 32 80 48 78 Z'
                }
                fill="#FFFFFF"
                stroke="#292524"
                strokeWidth="2.6"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 C122 28 136 42 126 62 C134 68 126 76 114 76 C120 84 112 88 98 80 Z'
                    : 'M94 66 C118 40 128 50 118 64 C124 72 116 80 98 78 Z'
                }
                fill="#FEF9C3"
                stroke="#292524"
                strokeWidth="2.6"
              />
              {formTier === 3 && (
                <>
                  <path d="M54 56 C36 22 26 28 36 48" fill="#BAE6FD" stroke="#292524" strokeWidth="2" />
                  <path d="M90 54 C110 20 122 26 110 48" fill="#BAE6FD" stroke="#292524" strokeWidth="2" />
                </>
              )}
            </g>
          )}

          {/* 12. CHRISTMAS -> EVERGREEN HOLLY-WREATH & TWINKLE-LIGHT WINGS! */}
          {skinId === 'christmas' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 C22 30 12 48 22 64 C16 72 24 80 34 78 C28 86 38 90 48 80 Z'
                    : 'M52 68 C28 42 18 54 26 68 C24 76 34 82 48 78 Z'
                }
                fill="#16A34A"
                stroke="#292524"
                strokeWidth="2.6"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 C124 28 136 46 126 64 C134 72 124 80 114 78 C120 86 110 90 98 80 Z'
                    : 'M94 66 C118 40 128 52 120 66 C122 76 112 82 98 78 Z'
                }
                fill="#15803D"
                stroke="#292524"
                strokeWidth="2.6"
              />
              {/* Glowing Christmas Fairy Lights along the wings */}
              <circle cx="30" cy="58" r="3.4" fill="#EF4444" stroke="#292524" strokeWidth="1.2" />
              <circle cx="38" cy="68" r="3.2" fill="#FACC15" stroke="#292524" strokeWidth="1.2" />
              <circle cx="118" cy="56" r="3.4" fill="#FACC15" stroke="#292524" strokeWidth="1.2" />
              <circle cx="110" cy="68" r="3.2" fill="#EF4444" stroke="#292524" strokeWidth="1.2" />
              {formTier === 3 && (
                /* Snowfall Ribbon & Golden Christmas Star Halo */
                <path
                  d="M20 90 Q74 118 130 90"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                />
              )}
            </g>
          )}

          {/* 13. REINDEER -> FROSTED SLEIGH-DASH SKY WINGS & NORTHERN LIGHTS AURORA! */}
          {skinId === 'reindeer' && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 C18 32 10 52 24 66 C16 74 26 84 36 80 C30 88 40 90 48 80 Z'
                    : 'M52 68 C26 42 18 56 28 68 C24 76 34 82 48 78 Z'
                }
                fill={formTier === 3 ? '#34D399' : '#FEF3C7'}
                stroke="#292524"
                strokeWidth="2.6"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 C128 30 138 50 124 66 C132 74 122 84 112 80 C118 88 108 90 98 80 Z'
                    : 'M94 66 C120 40 128 54 118 66 C122 76 112 82 98 78 Z'
                }
                fill={formTier === 3 ? '#38BDF8' : '#FDE68A'}
                stroke="#292524"
                strokeWidth="2.6"
              />
              {/* Festive Gold Sleigh Harness Ribbons */}
              <path d="M44 74 Q28 70 20 56 M102 72 Q118 68 126 54" fill="none" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="24" cy="60" r="3.4" fill="#FACC15" stroke="#292524" strokeWidth="1.3" />
              <circle cx="122" cy="58" r="3.4" fill="#FACC15" stroke="#292524" strokeWidth="1.3" />
            </g>
          )}

          {/* 14. RAINBOW & CLASSIC SKINS -> SWIRLING WIND GUSTS & PRISMATIC / FEATHER WINGS */}
          {!['devil', 'corrupted', 'zombie', 'technology', 'forest', 'sunflower', 'royal', 'adopted', 'skeleton', 'enchanted', 'angel', 'christmas', 'reindeer'].includes(skinId) && (
            <g>
              <path
                d={
                  formTier === 3
                    ? 'M52 68 C28 34 16 46 24 62 C18 68 24 76 34 76 C28 84 36 88 48 80 Z'
                    : 'M52 68 C32 44 22 52 28 66 C24 72 32 80 48 78 Z'
                }
                fill={p.wing}
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d={
                  formTier === 3
                    ? 'M94 66 C120 32 134 44 124 62 C132 68 124 76 114 76 C120 84 112 88 98 80 Z'
                    : 'M94 66 C116 42 126 50 118 64 C124 72 116 80 98 78 Z'
                }
                fill={p.wing}
                stroke="#292524"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {formTier === 3 && (
                <path
                  d="M22 92 Q76 118 130 92"
                  fill="none"
                  stroke={skinId === 'rainbow' ? '#FACC15' : '#38BDF8'}
                  strokeWidth="3.2"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                />
              )}
            </g>
          )}
        </g>
      )}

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

      {/* Cute expressive Bushtit eye with custom eye color support! */}
      {mood === 'excited' ? (
        <path
          d="M48 56 Q52 50 57 56"
          fill="none"
          stroke={hasCustomEye && customEye.id !== 'rainbow-gem' ? customEye.iris : '#292524'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ) : skinId === 'technology' ? (
        <g>
          <rect x="43" y="48" width="20" height="11" rx="5" fill="#0F172A" stroke="#292524" strokeWidth="2.2" />
          <rect x="46" y="51" width="14" height="5" rx="2.5" fill={hasCustomEye ? customEye.iris : '#22D3EE'} />
          <circle cx="50" cy="53.5" r="1.4" fill="#FFFFFF" />
        </g>
      ) : skinId === 'skeleton' ? (
        <g>
          <circle cx="52" cy="54" r="6.2" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
          <circle cx="52" cy="54" r={hasCustomEye ? '3.4' : '2.2'} fill={hasCustomEye ? customEye.iris : '#38BDF8'} />
          {hasCustomEye && <circle cx="50.8" cy="52.5" r="1.1" fill="#FFFFFF" />}
        </g>
      ) : skinId === 'corrupted' ? (
        <g>
          <circle
            cx="52"
            cy="54"
            r="6"
            fill="#0F172A"
            stroke={hasCustomEye ? customEye.ring || customEye.iris : '#22D3EE'}
            strokeWidth="2"
          />
          <circle cx="52" cy="54" r="3.2" fill={hasCustomEye ? customEye.iris : '#22D3EE'} />
          <circle cx="51" cy="52.5" r="1.2" fill="#FFFFFF" />
        </g>
      ) : hasCustomEye ? (
        <g>
          <circle cx="52" cy="54" r="6.2" fill="#292524" />
          <circle cx="52" cy="54" r="4.9" fill={customEye.iris} />
          <circle cx="52" cy="54" r="4.9" fill="none" stroke={customEye.ring || '#FFFFFF'} strokeWidth="0.9" opacity="0.7" />
          <circle cx="52" cy="54.2" r="2.2" fill="#1C1917" />
          <circle cx="50.1" cy="52.1" r="1.8" fill="#FFFFFF" />
          <circle cx="53.9" cy="55.8" r="0.9" fill="#FFFFFF" />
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

      {/* === SPECIAL SKIN FLAIR ACCESSORIES (Every single skin has its own visual feature!) === */}
      {/* Rainbow: Prismatic Star Gleams */}
      {skinId === 'rainbow' && (
        <g>
          <path d="M30 42 L32 36 L34 42 L40 44 L34 46 L32 52 L30 46 L24 44 Z" fill="#FEF08A" stroke="#292524" strokeWidth="1.3" />
          <circle cx="96" cy="36" r="3.5" fill="#FB7185" stroke="#292524" strokeWidth="1.2" />
          <circle cx="106" cy="46" r="3" fill="#38BDF8" stroke="#292524" strokeWidth="1.2" />
        </g>
      )}

      {/* Classic Grey: Sparkling Morning Dewdrop Gem on Wing */}
      {skinId === 'classic-grey' && (
        <g transform="translate(82, 74)">
          <path d="M0 -7 Q6 1 0 7 Q-6 1 0 -7 Z" fill="#38BDF8" stroke="#292524" strokeWidth="1.8" />
          <circle cx="-1.5" cy="0" r="1.5" fill="#FFFFFF" />
        </g>
      )}

      {/* Cinnamon Chest: Cozy Terracotta Heart Swirl on Belly */}
      {skinId === 'cinnamon-chest' && (
        <path
          d="M55 82 C55 78 60 77 61 81 C62 77 67 78 67 82 C67 86 61 89 61 90 C61 89 55 86 55 82 Z"
          fill="#EA580C"
          stroke="#292524"
          strokeWidth="1.6"
        />
      )}

      {/* Twilight Lavender: Floating Crescent Moon above Head */}
      {skinId === 'twilight-lavender' && (
        <g transform="translate(92, 34)">
          <circle cx="0" cy="0" r="8.5" fill="#FEF08A" stroke="#292524" strokeWidth="1.8" />
          <circle cx="3.5" cy="-2" r="7" fill="#FEF3C7" />
        </g>
      )}

      {/* Sunlit Oat: Golden Wheat Sprig tucked by Crown */}
      {skinId === 'sunlit-oat' && (
        <g transform="translate(82, 42) rotate(22)">
          <line x1="0" y1="8" x2="0" y2="-10" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="-4" cy="-3" rx="3.5" ry="2" transform="rotate(-30 -4 -3)" fill="#FACC15" stroke="#292524" strokeWidth="1.3" />
          <ellipse cx="4" cy="-5" rx="3.5" ry="2" transform="rotate(30 4 -5)" fill="#FACC15" stroke="#292524" strokeWidth="1.3" />
          <ellipse cx="0" cy="-11" rx="2.5" ry="3.5" fill="#FDE047" stroke="#292524" strokeWidth="1.3" />
        </g>
      )}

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

      {/* Devil: Cute Little Crimson Horns (grow bigger & fire-tipped in Form 2/3!) */}
      {skinId === 'devil' && (
        <g>
          <path
            d={
              formTier >= 2
                ? 'M50 38 Q38 14 54 16 Q56 26 60 36 Z'
                : 'M52 38 Q46 24 56 26 Q56 32 60 36 Z'
            }
            fill={formTier === 3 ? '#F59E0B' : '#7F1D1D'}
            stroke="#292524"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d={
              formTier >= 2
                ? 'M74 37 Q88 13 94 21 Q84 31 79 40 Z'
                : 'M74 37 Q82 23 86 29 Q81 35 79 40 Z'
            }
            fill={formTier === 3 ? '#F59E0B' : '#7F1D1D'}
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
          {/* Form 2 & 3 Corrupted Upgrades: Void Horns & Floating Crystal Crown! */}
          {formTier >= 2 && (
            <path
              d="M52 36 L44 18 L58 31 M76 36 L86 18 L70 31"
              fill="#E11D48"
              stroke="#292524"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
          {formTier === 3 && (
            <g>
              <polygon
                points="65,8 71,21 65,28 59,21"
                fill="#22D3EE"
                stroke="#292524"
                strokeWidth="2.2"
              />
              <circle cx="24" cy="84" r="4" fill="#F43F5E" stroke="#292524" strokeWidth="1.5" />
              <circle cx="128" cy="84" r="4" fill="#22D3EE" stroke="#292524" strokeWidth="1.5" />
            </g>
          )}
        </g>
      )}

      {/* Skeleton: Cute Ribcage Bones on Chest & Bone Wing Stripes */}
      {skinId === 'skeleton' && (
        <g>
          <line x1="56" y1="68" x2="56" y2="91" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
          <path d="M47 72 Q56 76 64 72 M46 79 Q56 83 65 79 M48 86 Q56 89 63 86" fill="none" stroke="#F8FAFC" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M72 72 L92 78 M72 80 L89 84" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Adopted: Cozy Human Pet Collar with Shiny Golden Heart Tag & Love Heart! */}
      {skinId === 'adopted' && (
        <g>
          <path
            d="M41 70 Q60 79 84 71"
            fill="none"
            stroke="#EF4444"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M41 70 Q60 79 84 71"
            fill="none"
            stroke="#292524"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Shiny Golden Heart Name-Tag Bell */}
          <circle cx="56" cy="80" r="6" fill="#FACC15" stroke="#292524" strokeWidth="2" />
          <circle cx="56" cy="80" r="2" fill="#FEF9C3" />
          {/* Floating Human-Love Heart */}
          <path
            d="M92 38 C92 33 98 32 99 36 C100 32 106 33 106 38 C106 43 99 47 99 48 C99 47 92 43 92 38 Z"
            fill="#FB7185"
            stroke="#292524"
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Christmas: Cozy Santa Hat, Candy-Cane Wing & Tail Stripes, Holly Berry Chest & Falling Snowflakes! */}
      {skinId === 'christmas' && (
        <g>
          {/* Santa Hat perched on crown */}
          <path
            d="M44 42 C50 20 76 16 92 32 C84 36 74 40 44 42 Z"
            fill="#DC2626"
            stroke="#292524"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect
            x="41"
            y="38"
            width="46"
            height="9"
            rx="4.5"
            fill="#FFFFFF"
            stroke="#292524"
            strokeWidth="2.2"
          />
          <circle cx="94" cy="31" r="6" fill="#FFFFFF" stroke="#292524" strokeWidth="2.2" />
          {/* Candy-cane white stripes on red wing */}
          <path d="M74 68 L84 84 M85 68 L94 82" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          {/* Holly leaves & bright red berry on white belly */}
          <ellipse cx="52" cy="82" rx="5.5" ry="2.8" transform="rotate(-22 52 82)" fill="#16A34A" stroke="#292524" strokeWidth="1.5" />
          <ellipse cx="62" cy="82" rx="5.5" ry="2.8" transform="rotate(22 62 82)" fill="#16A34A" stroke="#292524" strokeWidth="1.5" />
          <circle cx="57" cy="82" r="3" fill="#EF4444" stroke="#292524" strokeWidth="1.4" />
          {/* Twinkling snowflakes */}
          <circle cx="30" cy="40" r="3" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="110" cy="44" r="3.4" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="102" cy="96" r="2.6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
        </g>
      )}

      {/* Reindeer: Majestic Antlers, Glowing Red Rudolph Nose, Cute Ears & Jingle-Bell Collar! */}
      {skinId === 'reindeer' && (
        <g>
          {/* Left & Right Reindeer Antlers (glow golden-aurora in Form 3!) */}
          <path
            d="M54 36 C48 22 40 16 34 14 M46 25 L36 24 M49 20 L48 11"
            fill="none"
            stroke={formTier === 3 ? '#FACC15' : '#78350F'}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M78 38 C86 24 96 18 104 16 M89 27 L99 26 M86 22 L89 12"
            fill="none"
            stroke={formTier === 3 ? '#FACC15' : '#78350F'}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cute Reindeer Ears */}
          <ellipse cx="44" cy="41" rx="6" ry="3.2" transform="rotate(-30 44 41)" fill="#B45309" stroke="#292524" strokeWidth="2" />
          <ellipse cx="86" cy="42" rx="6" ry="3.2" transform="rotate(25 86 42)" fill="#B45309" stroke="#292524" strokeWidth="2" />
          {/* Glowing Ruby-Red Rudolph Nose on Tip of Bill! */}
          <circle cx="30" cy="60" r="6.2" fill="#EF4444" stroke="#292524" strokeWidth="2" />
          <circle cx="28.3" cy="58.2" r="2" fill="#FFFFFF" />
          {/* Festive Red Sleigh Collar with Gold Jingle Bell */}
          <path d="M41 71 Q60 80 84 72" fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          <path d="M41 71 Q60 80 84 72" fill="none" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="56" cy="80" r="5.5" fill="#FACC15" stroke="#292524" strokeWidth="2" />
          <line x1="53" y1="81" x2="59" y2="81" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}

      {/* Technology: Blinking Cyber Antenna & Glowing Circuit Wing Lines */}
      {skinId === 'technology' && (
        <g>
          <line x1="66" y1="34" x2="66" y2="17" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="66" cy="15" r="5" fill="#22D3EE" stroke="#292524" strokeWidth="2" />
          <circle cx="65" cy="14" r="1.8" fill="#FFFFFF" />
          {/* Glowing circuit trace on folded wing */}
          <path d="M70 72 L82 72 L87 79 L95 79" fill="none" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="95" cy="79" r="2.4" fill="#22D3EE" stroke="#292524" strokeWidth="1.2" />
        </g>
      )}

      {/* Universal Form 3 Ultimate Starlight Orbitals (for non-corrupted skins) */}
      {formTier === 3 && skinId !== 'corrupted' && (
        <g>
          <path
            d="M22 28 L25 20 L28 28 L36 31 L28 34 L25 42 L22 34 L14 31 Z"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="1.6"
          />
          <path
            d="M124 26 L127 18 L130 26 L138 29 L130 32 L127 40 L124 32 L116 29 Z"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="1.6"
          />
          <circle cx="65" cy="14" r="4.5" fill="#FEF08A" stroke="#292524" strokeWidth="1.8" />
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

      {/* Trader Accessory 1: Starlight Scarf */}
      {gearId === 'scarf' && (
        <g>
          <path
            d="M40 72 Q62 80 86 72 L84 82 Q62 90 42 82 Z"
            fill="#9333EA"
            stroke="#292524"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M76 76 L94 94 L84 98 L70 82 Z"
            fill="#A855F7"
            stroke="#292524"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="58" cy="80" r="2.5" fill="#FEF08A" />
          <circle cx="82" cy="89" r="2.2" fill="#FEF08A" />
        </g>
      )}

      {/* Trader Accessory 2: Star-Prism Shades */}
      {gearId === 'shades' && (
        <g>
          <line x1="56" y1="53" x2="86" y2="50" stroke="#292524" strokeWidth="2.6" strokeLinecap="round" />
          <polygon
            points="52,42 55,49 63,50 57,55 59,63 52,58 45,63 47,55 41,50 49,49"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="52" cy="53" r="3" fill="#FFFFFF" opacity="0.55" />
        </g>
      )}

      {/* Trader Accessory 3: Fairy Flower Crown */}
      {gearId === 'flower-crown' && (
        <g>
          <path
            d="M43 42 Q64 32 87 42"
            fill="none"
            stroke="#16A34A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="49" cy="40" r="5.5" fill="#FB7185" stroke="#292524" strokeWidth="1.8" />
          <circle cx="49" cy="40" r="2" fill="#FEF08A" />
          <circle cx="64" cy="36" r="6" fill="#FDE047" stroke="#292524" strokeWidth="1.8" />
          <circle cx="64" cy="36" r="2.2" fill="#F97316" />
          <circle cx="79" cy="40" r="5.5" fill="#2DD4BF" stroke="#292524" strokeWidth="1.8" />
          <circle cx="79" cy="40" r="2" fill="#FFFFFF" />
        </g>
      )}

      {/* Trader Accessory 4: Hero Explorer Cape */}
      {gearId === 'hero-cape' && (
        <g>
          <path
            d="M74 66 Q106 60 124 88 Q104 98 84 94 Q78 80 74 66 Z"
            fill="#EF4444"
            stroke="#292524"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M44 70 Q64 78 82 68"
            fill="none"
            stroke="#FACC15"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="64" cy="74" r="4" fill="#FACC15" stroke="#292524" strokeWidth="2" />
        </g>
      )}

      {/* Trader Accessory 5: Wizard Star Hat */}
      {gearId === 'wizard-hat' && (
        <g transform="rotate(7 65 36)">
          <ellipse cx="64" cy="38" rx="28" ry="6.5" fill="#4338CA" stroke="#292524" strokeWidth="2.6" />
          <path
            d="M46 37 L63 4 L82 37 Z"
            fill="#4F46E5"
            stroke="#292524"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M49 34 Q64 37 79 34" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="63" cy="21" r="3" fill="#FEF08A" />
          <circle cx="57" cy="28" r="2" fill="#5EEAD4" />
        </g>
      )}

      {/* Trader Accessory 6: Cozy Music Headphones */}
      {gearId === 'headphones' && (
        <g>
          <path
            d="M43 48 C46 28 82 28 85 50"
            fill="none"
            stroke="#0D9488"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M43 48 C46 28 82 28 85 50"
            fill="none"
            stroke="#292524"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <rect x="61" y="47" width="13" height="19" rx="6" fill="#2DD4BF" stroke="#292524" strokeWidth="2.4" />
          <rect x="64" y="51" width="6" height="11" rx="3" fill="#FEF08A" />
        </g>
      )}

      {/* Holiday Wearable 1: Winter Knit Hat (Red, Green & White with Fluffy Pom-Pom!) */}
      {gearId === 'winter-hat' && (
        <g transform="rotate(6 64 36)">
          {/* Cozy red knit dome */}
          <path
            d="M42 40 C44 16 84 16 86 40 Z"
            fill="#EF4444"
            stroke="#292524"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Festive green & white stripe across hat */}
          <path
            d="M46 31 Q64 27 82 31"
            fill="none"
            stroke="#16A34A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M49 25 Q64 22 79 25"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {/* Fluffy white ribbed cuff */}
          <rect
            x="39"
            y="36"
            width="50"
            height="9"
            rx="4.5"
            fill="#FFFFFF"
            stroke="#292524"
            strokeWidth="2.4"
          />
          {/* Fluffy white pom-pom on top */}
          <circle cx="64" cy="15" r="7.5" fill="#FFFFFF" stroke="#292524" strokeWidth="2.4" />
        </g>
      )}

      {/* Holiday Wearable 2: Fluffy Winter Earmuffs (Red, Green Holly & Snow-White!) */}
      {gearId === 'earmuffs' && (
        <g>
          {/* Red winter headband */}
          <path
            d="M42 48 C46 26 84 26 87 50"
            fill="none"
            stroke="#DC2626"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M42 48 C46 26 84 26 87 50"
            fill="none"
            stroke="#292524"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Giant snow-white fluffy earmuff puff on cheek */}
          <circle cx="68" cy="57" r="11" fill="#FFFFFF" stroke="#292524" strokeWidth="2.5" />
          <circle cx="68" cy="57" r="6" fill="#FEE2E2" />
          {/* Tiny green holly leaf & red berry clip */}
          <ellipse cx="75" cy="48" rx="5" ry="2.6" transform="rotate(-25 75 48)" fill="#16A34A" stroke="#292524" strokeWidth="1.4" />
          <circle cx="71" cy="49" r="2.4" fill="#EF4444" stroke="#292524" strokeWidth="1.2" />
        </g>
      )}

      {/* Holiday Wearable 3: Reindeer Headband (Antlers, Green Holly & Shiny Red Rudolph Nose!) */}
      {gearId === 'reindeer-headband' && (
        <g>
          {/* Red headband */}
          <path
            d="M42 44 Q64 34 86 44"
            fill="none"
            stroke="#DC2626"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* Left & right bouncy brown reindeer antlers */}
          <path
            d="M52 38 L44 16 M47 26 L38 22 M49 30 L56 22"
            fill="none"
            stroke="#92400E"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M76 38 L84 16 M81 26 L90 22 M79 30 L72 22"
            fill="none"
            stroke="#92400E"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Green holly leaves & red berries at center */}
          <ellipse cx="59" cy="37" rx="5.5" ry="2.8" transform="rotate(-15 59 37)" fill="#16A34A" stroke="#292524" strokeWidth="1.5" />
          <ellipse cx="69" cy="37" rx="5.5" ry="2.8" transform="rotate(15 69 37)" fill="#16A34A" stroke="#292524" strokeWidth="1.5" />
          <circle cx="64" cy="37" r="3" fill="#EF4444" stroke="#292524" strokeWidth="1.4" />
          {/* Playful glowing red Rudolph nose on beak tip! */}
          <circle cx="30" cy="60" r="4.5" fill="#EF4444" stroke="#292524" strokeWidth="1.8" />
          <circle cx="29" cy="58.5" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Holiday Wearable 4: Christmas Tree Outfit (Evergreen Costume + Red/White/Gold Ornaments + Star!) */}
      {gearId === 'christmas-tree-outfit' && (
        <g>
          {/* Tiered Evergreen Christmas Tree Poncho over body */}
          <path
            d="M41 78 L72 58 L104 82 L94 96 Q70 105 42 94 Z"
            fill="#15803D"
            stroke="#292524"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M45 68 L70 50 L98 70 Q72 78 45 68 Z"
            fill="#16A34A"
            stroke="#292524"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* White snowy tinsel garland zigzag */}
          <path
            d="M48 76 Q60 82 72 74 Q84 82 96 76"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Red, White & Gold Christmas Ornaments */}
          <circle cx="56" cy="84" r="4" fill="#EF4444" stroke="#292524" strokeWidth="1.6" />
          <circle cx="74" cy="88" r="4" fill="#FACC15" stroke="#292524" strokeWidth="1.6" />
          <circle cx="88" cy="84" r="4" fill="#FFFFFF" stroke="#292524" strokeWidth="1.6" />
          <circle cx="66" cy="65" r="3.5" fill="#EF4444" stroke="#292524" strokeWidth="1.5" />
          <circle cx="82" cy="67" r="3.2" fill="#FEF08A" stroke="#292524" strokeWidth="1.5" />
          {/* Evergreen Tree Hat & Golden Star Topper on Head! */}
          <polygon
            points="64,12 46,38 82,38"
            fill="#16A34A"
            stroke="#292524"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon
            points="64,3 66.5,9.5 73.5,10 68,14.5 69.8,21 64,17 58.2,21 60,14.5 54.5,10 61.5,9.5"
            fill="#FACC15"
            stroke="#292524"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export default function BushtitCreator({
  profile,
  currentLevel = 0,
  currentEnergy = 40,
  unlockedAccessories = [],
  onSave,
  isModal = false,
  onClose,
}) {
  const [name, setName] = useState(profile?.name || 'Pip');
  const [plumage, setPlumage] = useState(profile?.plumage || 'classic-grey');
  const [eyeColor, setEyeColor] = useState(profile?.eyeColor || 'default');
  const [gear, setGear] = useState(profile?.gear || 'none');
  const [previewEnergy, setPreviewEnergy] = useState(currentEnergy);
  const previewEvo = getBushtitEvolution(previewEnergy, plumage);
  const previewStagePower = getSkinStagePower(plumage, previewEnergy);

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
      eyeColor,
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
        {/* Big Visual Bushtit Preview + Stage 1/2/3 Preview Switcher */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-gradient-to-b from-sky-100 via-amber-50 to-orange-100 rounded-2xl border-2 border-stone-800 shadow-[4px_4px_0px_#292524] p-5 webtoon-halftone">
          <span className="bg-violet-200 border-2 border-stone-800 rounded-full px-3 py-0.5 text-xs font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]">
            {previewEvo.stageLabel} ({previewEvo.stageRank}): {previewEvo.title}
          </span>
          <div className="my-2 animate-gentle-bob">
            <BushtitAvatar
              plumageId={plumage}
              gearId={gear}
              eyeColorId={eyeColor}
              energy={previewEnergy}
              size={190}
            />
          </div>
          <div className="mt-1 bg-white rounded-2xl border-2 border-stone-800 px-5 py-1.5 text-center shadow-[2px_2px_0px_#292524]">
            <p className="font-display text-2xl font-bold text-stone-900">
              {name.trim() || 'Pip'}
            </p>
          </div>
          {/* Preview Stage 1 / Stage 2 (Medium) / Stage 3 (Full) buttons */}
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {[
              { tier: 1, label: 'Stage 1', val: 40 },
              { tier: 2, label: 'Stage 2 (Medium)', val: 120 },
              { tier: 3, label: 'Stage 3 (Full)', val: 220 },
            ].map((s) => (
              <button
                key={s.tier}
                type="button"
                onClick={() => {
                  soundEngine.playHint();
                  setPreviewEnergy(s.val);
                }}
                className={`rounded-lg border-2 border-stone-800 px-2.5 py-1 text-xs font-extrabold cursor-pointer ${
                  previewEvo.tier === s.tier
                    ? 'bg-amber-300 text-stone-900 shadow-[2px_2px_0px_#292524]'
                    : 'bg-white text-stone-700 hover:bg-amber-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Live Stage 1 / Medium / Full Stage Abilities Showcase */}
          <div className="mt-3 w-full space-y-1.5 text-left">
            {previewStagePower.stages.map((st) => {
              const isSelectedStage = st.stage === previewEvo.tier;
              return (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setPreviewEnergy(st.stage === 3 ? 220 : st.stage === 2 ? 120 : 40);
                  }}
                  className={`w-full rounded-xl border-2 border-stone-800 px-3 py-1.5 text-left transition-all cursor-pointer ${
                    isSelectedStage
                      ? st.stage === 3
                        ? 'bg-fuchsia-200 shadow-[2px_2px_0px_#292524]'
                        : st.stage === 2
                          ? 'bg-amber-200 shadow-[2px_2px_0px_#292524]'
                          : 'bg-emerald-100 shadow-[2px_2px_0px_#292524]'
                      : 'bg-white/85 hover:bg-white'
                  }`}
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-purple-950">
                    {st.stage === 1
                      ? '🌱 Stage 1'
                      : st.stage === 2
                        ? '⚡ Stage 2 (Medium)'
                        : '👑 Stage 3 (Full)'}
                    : {st.name}
                  </p>
                  <p className="text-xs font-bold text-stone-800 leading-snug">{st.desc}</p>
                </button>
              );
            })}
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

          {/* 3. Eye Color Picker */}
          <div>
            <p className="text-base font-extrabold text-stone-800 mb-2">
              3. Eye Color ({EYE_COLOR_OPTIONS.length} Choices!)
            </p>
            <div className="flex flex-wrap gap-2">
              {EYE_COLOR_OPTIONS.map((opt) => {
                const isSelected = eyeColor === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setEyeColor(opt.id);
                      soundEngine.playClick();
                    }}
                    className={`rounded-xl border-2 border-stone-800 px-3 py-1.5 transition-all inline-flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-200 shadow-[3px_3px_0px_#292524] -translate-y-0.5'
                        : 'bg-white hover:bg-sky-50 shadow-[2px_2px_0px_#292524]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 border-stone-800 shrink-0 ${opt.swatchBg}`}
                    />
                    <span className="font-display font-bold text-xs sm:text-sm text-stone-900">
                      {opt.name}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-stone-900 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Gear & Trader Accessories */}
          <div>
            <p className="text-base font-extrabold text-stone-800 mb-2">
              4. Gear &amp; Accessories
            </p>
            <div className="grid grid-cols-2 gap-2.5 max-h-44 overflow-y-auto pr-1">
              {GEAR_OPTIONS.map((item) => {
                const isUnlocked = item.traderExclusive
                  ? unlockedAccessories.includes(item.id)
                  : currentLevel >= item.unlockLevel;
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
                    className={`rounded-xl border-2 border-stone-800 p-3 transition-all flex items-center justify-between gap-2 ${
                      !isUnlocked
                        ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                        : isSelected
                          ? 'bg-teal-200 shadow-[3px_3px_0px_#292524] -translate-y-0.5 cursor-pointer'
                          : 'bg-white hover:bg-teal-50 shadow-[2px_2px_0px_#292524] cursor-pointer'
                    }`}
                  >
                    <span className="font-display font-bold text-sm text-stone-900 text-left leading-tight">
                      {item.name}
                    </span>
                    {!isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold bg-stone-300 border border-stone-700 rounded-full px-2 py-0.5 shrink-0">
                        <Lock className="w-3.5 h-3.5" />{' '}
                        {item.traderExclusive ? 'Trader' : `Lv.${item.unlockLevel}`}
                      </span>
                    ) : isSelected ? (
                      <Check className="w-4 h-4 text-stone-900 shrink-0" />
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
