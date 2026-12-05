import React, { useState } from 'react';
import {
  Utensils,
  Droplets,
  Dumbbell,
  Sparkles,
  Heart,
  Coins,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { BushtitAvatar, getBushtitEvolution } from './BushtitCreator';
import { getSkinStagePower } from '../data/progressionData';
import { soundEngine } from '../utils/soundEngine';

const FOOD_PACKS = [
  {
    id: 'crumbs',
    name: 'Planter Crumbs Pouch',
    tag: 'Starter Pouch',
    cost: 0,
    energy: 10,
    xp: 5,
    color: 'bg-stone-100',
    reaction: 'Peck-peck! Cozy starter seeds!',
  },
  {
    id: 'grub-cup',
    name: 'Wiggly Grub Cup',
    tag: 'Real Bushtit Snack!',
    cost: 8,
    energy: 22,
    xp: 10,
    color: 'bg-lime-100',
    reaction: 'WIGGLE-GULP! Bushtits love crunchy garden bugs!',
  },
  {
    id: 'peppermint-cookie',
    name: 'Peppermint Holly Cookie',
    tag: '🎄 Holiday Snack!',
    cost: 15,
    energy: 35,
    xp: 25,
    color: 'bg-red-100',
    reaction: 'MINTY-CRUNCH! Festive red, green & white holiday cookie!',
  },
  {
    id: 'acorn-tart',
    name: 'Acorn-Cap Berry Tart',
    tag: 'Big XP Boost!',
    cost: 18,
    energy: 35,
    xp: 35,
    color: 'bg-rose-100',
    reaction: 'SWEET PIE! Huge +35 XP boost toward the next biome!',
  },
  {
    id: 'silk-roll',
    name: 'Willow-Mint Silk Roll',
    tag: 'Lucky Treasure!',
    cost: 25,
    energy: 45,
    xp: 20,
    luckyCoins: 10,
    luckyJewel: 'Dewdrop Silk Pearl',
    color: 'bg-teal-100',
    reaction: 'LUCKY FIND! Found a shiny Dewdrop Silk Pearl & +10 bonus coins!',
  },
  {
    id: 'crystal-pop',
    name: 'Void Chili-Crystal Pop',
    tag: 'Mega Evolution Surge!',
    cost: 35,
    energy: 80,
    xp: 20,
    color: 'bg-indigo-100',
    reaction: 'ZAP-BOOM!! Massive +80⚡ energy surge for faster evolution!',
  },
  {
    id: 'enchanted-feast',
    name: 'Enchanted Mushroom Feast',
    tag: 'Royal All-in-One!',
    cost: 55,
    energy: 110,
    xp: 65,
    refillCrumbs: 3,
    color: 'bg-fuchsia-100',
    reaction: 'ROYAL FEAST!! +110⚡, +65 XP, and +3 Planter Crumbs refilled!',
  },
];

function FoodPackArt({ id }) {
  switch (id) {
    case 'crumbs': // Stitched burlap seed pouch tied with grass twine
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <path d="M22 10 L34 10 L31 18 L25 18 Z" fill="#D97706" stroke="#292524" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M14 28 C14 19 21 16 28 16 C35 16 42 19 42 28 C44 41 37 48 28 48 C19 48 12 41 14 28 Z" fill="#E7C998" stroke="#292524" strokeWidth="2.6" />
          <path d="M21 18 Q28 21 35 18" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="31" r="2.5" fill="#78350F" />
          <circle cx="32" cy="33" r="2.5" fill="#92400E" />
          <circle cx="28" cy="39" r="2.5" fill="#78350F" />
        </svg>
      );
    case 'grub-cup': // Terracotta thimble cup with cute smiling green inchworm
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          {/* Cute arched green inchworm */}
          <path d="M18 24 Q28 6 38 22" fill="none" stroke="#84CC16" strokeWidth="9" strokeLinecap="round" />
          <path d="M18 24 Q28 6 38 22" fill="none" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0 99" />
          <circle cx="38" cy="20" r="6" fill="#A3E635" stroke="#292524" strokeWidth="2.2" />
          <circle cx="40" cy="19" r="1.4" fill="#292524" />
          {/* Terracotta cup */}
          <path d="M14 26 L42 26 L38 48 L18 48 Z" fill="#EA580C" stroke="#292524" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="11" y="22" width="34" height="6" rx="3" fill="#F97316" stroke="#292524" strokeWidth="2.4" />
        </svg>
      );
    case 'peppermint-cookie': // Red, Green & White Holiday Cookie with Holly & Peppermint Swirl!
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <circle cx="28" cy="29" r="19" fill="#FFFFFF" stroke="#292524" strokeWidth="2.6" />
          <path d="M28 10 A19 19 0 0 1 44 19 L28 29 Z" fill="#EF4444" />
          <path d="M47 29 A19 19 0 0 1 37 45 L28 29 Z" fill="#EF4444" />
          <path d="M19 45 A19 19 0 0 1 10 29 L28 29 Z" fill="#EF4444" />
          <circle cx="28" cy="29" r="19" fill="none" stroke="#292524" strokeWidth="2.6" />
          <circle cx="28" cy="29" r="6" fill="#FFFFFF" stroke="#292524" strokeWidth="2" />
          {/* Green holly leaves & red berry on top */}
          <ellipse cx="22" cy="13" rx="6" ry="3" transform="rotate(-20 22 13)" fill="#16A34A" stroke="#292524" strokeWidth="1.6" />
          <ellipse cx="34" cy="13" rx="6" ry="3" transform="rotate(20 34 13)" fill="#16A34A" stroke="#292524" strokeWidth="1.6" />
          <circle cx="28" cy="13" r="3.2" fill="#DC2626" stroke="#292524" strokeWidth="1.5" />
        </svg>
      );
    case 'acorn-tart': // Mini golden berry pie baked inside an acorn cap
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <path d="M10 30 L46 30 C44 43 37 48 28 48 C19 48 12 43 10 30 Z" fill="#B45309" stroke="#292524" strokeWidth="2.6" />
          <ellipse cx="28" cy="29" rx="18" ry="8" fill="#FDE047" stroke="#292524" strokeWidth="2.5" />
          <circle cx="21" cy="27" r="4.5" fill="#F43F5E" stroke="#292524" strokeWidth="1.8" />
          <circle cx="31" cy="25" r="4.5" fill="#6366F1" stroke="#292524" strokeWidth="1.8" />
          <circle cx="36" cy="30" r="4" fill="#F43F5E" stroke="#292524" strokeWidth="1.8" />
          <circle cx="26" cy="31" r="3.5" fill="#F59E0B" />
        </svg>
      );
    case 'silk-roll': // Swirly mint-leaf sushi roll wrapped in shimmering dewdrop silk
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <rect x="10" y="20" width="36" height="24" rx="12" fill="#10B981" stroke="#292524" strokeWidth="2.6" />
          <circle cx="28" cy="32" r="10" fill="#FEF9C3" stroke="#292524" strokeWidth="2.2" />
          <path d="M28 26 C32 26 34 30 32 34 C30 37 25 37 24 33 C23 30 26 28 29 30" fill="none" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="14" cy="18" r="4" fill="#BAE6FD" stroke="#292524" strokeWidth="1.8" />
          <circle cx="42" cy="16" r="3" fill="#FFFFFF" stroke="#292524" strokeWidth="1.6" />
        </svg>
      );
    case 'crystal-pop': // Neon-magenta & cyan jagged crystal lollipop with lightning
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <line x1="28" y1="34" x2="28" y2="50" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="28,6 42,18 36,36 20,36 14,18" fill="#E11D48" stroke="#292524" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="28,11 35,20 31,32 25,32 21,20" fill="#22D3EE" opacity="0.85" />
          <path d="M42 10 L47 14 L43 17 L48 22" fill="none" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    default: // Enchanted Glow-Mushroom Feast platter
      return (
        <svg width="52" height="52" viewBox="0 0 56 56" className="shrink-0">
          <ellipse cx="28" cy="44" rx="22" ry="7" fill="#FACC15" stroke="#292524" strokeWidth="2.4" />
          <rect x="23" y="26" width="10" height="17" rx="4" fill="#FEF9C3" stroke="#292524" strokeWidth="2.2" />
          <path d="M12 28 C12 12 44 12 44 28 Z" fill="#D946EF" stroke="#292524" strokeWidth="2.6" />
          <circle cx="22" cy="20" r="3" fill="#FEF08A" />
          <circle cx="33" cy="19" r="2.6" fill="#5EEAD4" />
          <circle cx="28" cy="24" r="2.2" fill="#FFFFFF" />
          <path d="M12 12 L14 8 L16 12 L20 14 L16 16 L14 20 L12 16 L8 14 Z" fill="#FEF08A" stroke="#292524" strokeWidth="1.2" />
        </svg>
      );
  }
}

const LIQUIDS = [
  { id: 'strawberry', name: 'Strawberry Dew', color: '#FB7185', bg: 'bg-rose-200' },
  { id: 'honey', name: 'Honey Nectar', color: '#FBBF24', bg: 'bg-amber-200' },
  { id: 'mint', name: 'Mint Brook', color: '#34D399', bg: 'bg-emerald-200' },
  { id: 'blueberry', name: 'Sky Blueberry', color: '#38BDF8', bg: 'bg-sky-200' },
  { id: 'enchanted', name: 'Enchanted Grape', color: '#C084FC', bg: 'bg-purple-200' },
];

const MAX_JAR_PARTS = 8;

function makeDrill(mode) {
  const actualMode =
    mode === 'mix'
      ? ['alg', 'geo', 'round', 'frac', 'mul2', 'div', 'add'][Math.floor(Math.random() * 7)]
      : mode;

  // 0A. Algebra (Find x! 2-step equations, mystery division, & magic parentheses)
  if (actualMode === 'alg') {
    const kind = Math.floor(Math.random() * 4);
    if (kind === 0) {
      const a = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
      const x = 3 + Math.floor(Math.random() * 10);
      const b = 3 + Math.floor(Math.random() * 13);
      const c = a * x + b;
      return {
        tag: 'Algebra • Find x',
        prompt: `${a}x + ${b} = ${c}   (x = ?)`,
        answer: x,
        tip: `Undo + ${b} first: ${c} − ${b} = ${a * x}. Now divide by ${a}: ${a * x} ÷ ${a} = ${x}!`,
      };
    }
    if (kind === 1) {
      const a = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
      const x = 4 + Math.floor(Math.random() * 9);
      const maxB = Math.min(12, a * x - 4);
      const b = 2 + Math.floor(Math.random() * Math.max(1, maxB - 1));
      const c = a * x - b;
      return {
        tag: 'Algebra • Find x',
        prompt: `${a}x − ${b} = ${c}   (x = ?)`,
        answer: x,
        tip: `Undo − ${b} by adding: ${c} + ${b} = ${a * x}. Now divide by ${a}: ${a * x} ÷ ${a} = ${x}!`,
      };
    }
    if (kind === 2) {
      const a = [3, 4, 5, 6, 7, 8, 9][Math.floor(Math.random() * 7)];
      const b = 4 + Math.floor(Math.random() * 9);
      const x = a * b;
      return {
        tag: 'Algebra • Mystery Number',
        prompt: `x ÷ ${a} = ${b}   (x = ?)`,
        answer: x,
        tip: `Undo dividing by ${a} by multiplying! ${b} × ${a} = ${x}!`,
      };
    }
    const a = [2, 3, 4][Math.floor(Math.random() * 3)];
    const x = 2 + Math.floor(Math.random() * 9);
    const b = 2 + Math.floor(Math.random() * 6);
    const c = a * (x + b);
    return {
      tag: 'Algebra • Magic Parentheses',
      prompt: `${a}(x + ${b}) = ${c}   (x = ?)`,
      answer: x,
      tip: `First divide both sides by ${a}: ${c} ÷ ${a} = ${x + b}. Now subtract ${b}: ${x + b} − ${b} = ${x}!`,
    };
  }

  // 0B. Geometry (Triangle Angles, Triangle Area, 3D Volume, Regular Polygons)
  if (actualMode === 'geo') {
    const kind = Math.floor(Math.random() * 4);
    if (kind === 0) {
      const aChoices = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90];
      const a = aChoices[Math.floor(Math.random() * aChoices.length)];
      const bChoices = [25, 30, 35, 40, 45, 50, 55, 60].filter((v) => a + v <= 150);
      const b = bChoices[Math.floor(Math.random() * bChoices.length)];
      const ans = 180 - a - b;
      return {
        tag: 'Geometry • Triangle Angles',
        prompt: `Triangle angles: ${a}°, ${b}°, and ?°`,
        answer: ans,
        tip: `Every triangle's 3 angles add up to 180°! ${a}° + ${b}° = ${a + b}°, and 180° − ${a + b}° = ${ans}°!`,
      };
    }
    if (kind === 1) {
      const base = [4, 6, 8, 10, 12][Math.floor(Math.random() * 5)];
      const height = 3 + Math.floor(Math.random() * 7);
      const rect = base * height;
      const ans = rect / 2;
      return {
        tag: 'Geometry • Triangle Area',
        prompt: `Triangle: base ${base}, height ${height} → Area?`,
        answer: ans,
        tip: `A triangle is HALF of a rectangle! Rectangle = ${base} × ${height} = ${rect}, and half of ${rect} is ${ans}!`,
      };
    }
    if (kind === 2) {
      const l = 3 + Math.floor(Math.random() * 4);
      const w = 2 + Math.floor(Math.random() * 4);
      const h = 2 + Math.floor(Math.random() * 3);
      const ans = l * w * h;
      return {
        tag: 'Geometry • 3D Volume',
        prompt: `3D Box: ${l} × ${w} × ${h} → Cubes inside?`,
        answer: ans,
        tip: `Bottom layer = ${l} × ${w} = ${l * w} cubes. Multiply by ${h} layers tall: ${l * w} × ${h} = ${ans} cubes!`,
      };
    }
    const shapes = [
      { name: 'Pentagon', sides: 5 },
      { name: 'Hexagon', sides: 6 },
      { name: 'Octagon', sides: 8 },
    ];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const sideLen = 3 + Math.floor(Math.random() * 10);
    const perimeter = shape.sides * sideLen;
    if (Math.random() < 0.5) {
      return {
        tag: `Geometry • ${shape.name}`,
        prompt: `${shape.name} (${shape.sides} equal sides) of ${sideLen} → Perimeter?`,
        answer: perimeter,
        tip: `A ${shape.name.toLowerCase()} has ${shape.sides} equal sides: ${shape.sides} × ${sideLen} = ${perimeter}!`,
      };
    }
    return {
      tag: `Geometry • ${shape.name}`,
      prompt: `${shape.name} (${shape.sides} equal sides), perimeter ${perimeter} → 1 side?`,
      answer: sideLen,
      tip: `Split the perimeter ${perimeter} equally across ${shape.sides} sides: ${perimeter} ÷ ${shape.sides} = ${sideLen}!`,
    };
  }

  // 1. Rounding (nearest 10 or nearest 100)
  if (actualMode === 'round') {
    const toHundred = Math.random() < 0.5;
    if (toHundred) {
      let n = 112 + Math.floor(Math.random() * 860);
      if (n % 100 === 0) n += 37;
      const tensDigit = Math.floor((n % 100) / 10);
      const ans = Math.round(n / 100) * 100;
      return {
        tag: 'Rounding (Nearest 100)',
        prompt: `Round ${n} to the nearest 100`,
        answer: ans,
        tip: `Look at the tens digit (${tensDigit}). Since ${tensDigit} is ${
          tensDigit >= 5 ? '5 or more, round UP' : '4 or less, round DOWN'
        } to ${ans}!`,
      };
    }
    let n = 14 + Math.floor(Math.random() * 84);
    if (n % 10 === 0) n += 6;
    const onesDigit = n % 10;
    const ans = Math.round(n / 10) * 10;
    return {
      tag: 'Rounding (Nearest 10)',
      prompt: `Round ${n} to the nearest 10`,
      answer: ans,
      tip: `Look at the ones digit (${onesDigit}). Since ${onesDigit} is ${
        onesDigit >= 5 ? '5 or more, round UP' : '4 or less, round DOWN'
      } to ${ans}!`,
    };
  }

  // 2. Fractions (fraction of a number OR equivalent fraction missing numerator)
  if (actualMode === 'frac') {
    const isEquivalent = Math.random() < 0.45;
    if (isEquivalent) {
      const pairs = [
        { num: 1, den: 2, targetDen: 8 },
        { num: 1, den: 2, targetDen: 10 },
        { num: 1, den: 2, targetDen: 12 },
        { num: 1, den: 4, targetDen: 8 },
        { num: 3, den: 4, targetDen: 8 },
        { num: 3, den: 4, targetDen: 12 },
        { num: 1, den: 3, targetDen: 12 },
        { num: 2, den: 3, targetDen: 12 },
        { num: 2, den: 3, targetDen: 9 },
        { num: 2, den: 5, targetDen: 10 },
        { num: 3, den: 5, targetDen: 10 },
        { num: 4, den: 5, targetDen: 10 },
      ];
      const pick = pairs[Math.floor(Math.random() * pairs.length)];
      const factor = pick.targetDen / pick.den;
      const ans = pick.num * factor;
      return {
        tag: 'Equivalent Fractions',
        prompt: `${pick.num}/${pick.den} = ?/${pick.targetDen}`,
        answer: ans,
        tip: `To turn ${pick.den} into ${pick.targetDen}, multiply by ${factor}. Do the same on top: ${pick.num} × ${factor} = ${ans}!`,
      };
    }

    const den = [2, 3, 4, 5, 6, 8][Math.floor(Math.random() * 6)];
    const num = 1 + Math.floor(Math.random() * (den - 1));
    const unitVal = 2 + Math.floor(Math.random() * 9);
    const total = den * unitVal;
    const ans = num * unitVal;
    return {
      tag: 'Fraction of a Number',
      prompt: `What is ${num}/${den} of ${total}?`,
      answer: ans,
      tip:
        num === 1
          ? `Divide ${total} by ${den}: ${total} ÷ ${den} = ${ans}!`
          : `First find 1/${den} of ${total} (${total} ÷ ${den} = ${unitVal}), then multiply by ${num}: ${unitVal} × ${num} = ${ans}!`,
    };
  }

  // 3. Two-Digit Multiplication (2-digit × 2-digit & 2-digit × 1-digit)
  if (actualMode === 'mul2') {
    const isTwoByTwo = Math.random() < 0.65;
    if (isTwoByTwo) {
      const a = 12 + Math.floor(Math.random() * 24);
      const b = 11 + Math.floor(Math.random() * 14);
      const tens = Math.floor(b / 10) * 10;
      const ones = b % 10;
      return {
        tag: '2-Digit Multiplication',
        prompt: `${a} × ${b}`,
        answer: a * b,
        tip: `Split ${b} into ${tens} + ${ones}: (${a} × ${tens} = ${a * tens}) + (${a} × ${ones} = ${a * ones}) = ${a * b}!`,
      };
    }
    const a = 14 + Math.floor(Math.random() * 75);
    const b = 3 + Math.floor(Math.random() * 7);
    const tens = Math.floor(a / 10) * 10;
    const ones = a % 10;
    return {
      tag: '2-Digit Multiplication',
      prompt: `${a} × ${b}`,
      answer: a * b,
      tip: `Split ${a} into ${tens} + ${ones}: (${tens} × ${b} = ${tens * b}) + (${ones} × ${b} = ${ones * b}) = ${a * b}!`,
    };
  }

  // 4. Division (clean 2-digit & 3-digit division including ÷12)
  if (actualMode === 'div') {
    const divisor = [3, 4, 5, 6, 7, 8, 9, 12][Math.floor(Math.random() * 8)];
    const quotient = 4 + Math.floor(Math.random() * 16);
    const dividend = divisor * quotient;
    const tip =
      quotient > 10
        ? `Split ${dividend} into ${divisor * 10} + ${dividend - divisor * 10}: (${divisor * 10} ÷ ${divisor} = 10) + (${dividend - divisor * 10} ÷ ${divisor} = ${quotient - 10}) = ${quotient}!`
        : `Think backwards: ${divisor} × ? = ${dividend} (Answer: ${quotient}!)`;
    return {
      tag: 'Division (÷)',
      prompt: `${dividend} ÷ ${divisor}`,
      answer: quotient,
      tip,
    };
  }

  // 5. Addition & Subtraction
  const isSub = Math.random() < 0.45;
  if (isSub) {
    const a = 35 + Math.floor(Math.random() * 60);
    const b = 8 + Math.floor(Math.random() * 25);
    return {
      tag: 'Subtraction',
      prompt: `${a} − ${b}`,
      answer: a - b,
      tip: `Subtract the tens first, then the ones: ${a} − ${b} = ${a - b}!`,
    };
  }
  const a = 18 + Math.floor(Math.random() * 55);
  const b = 12 + Math.floor(Math.random() * 42);
  return {
    tag: 'Addition',
    prompt: `${a} + ${b}`,
    answer: a + b,
    tip: `Add the tens first, then the ones: ${a} + ${b} = ${a + b}!`,
  };
}

export default function TrainingZone({
  profile,
  coins = 0,
  energy = 60,
  freeFoodLeft = 12,
  onFeedPack,
  onServeDrink,
  onDrillSolved,
}) {
  const [subTab, setSubTab] = useState('pour');

  // Food Packs state
  const [foodMessage, setFoodMessage] = useState(null);
  const [birdMood, setBirdMood] = useState('happy');

  // Liquid Pouring state
  const [jarLayers, setJarLayers] = useState([]);
  const [pouringLiquid, setPouringLiquid] = useState(null);
  const [pourMessage, setPourMessage] = useState(null);

  // Quick Training Drill state
  const [drillMode, setDrillMode] = useState('mix');
  const [drill, setDrill] = useState(() => makeDrill('mix'));
  const [drillInput, setDrillInput] = useState('');
  const [drillFeedback, setDrillFeedback] = useState(null);
  const [showDrillHint, setShowDrillHint] = useState(false);
  const [repsDone, setRepsDone] = useState(0);

  const triggerExcitedBird = () => {
    setBirdMood('excited');
    window.setTimeout(() => setBirdMood('happy'), 1800);
  };

  const currentEvo = getBushtitEvolution(energy, profile?.plumage || 'classic-grey');
  const stagePower = getSkinStagePower(profile?.plumage || 'classic-grey', energy);
  const maxEvolutionEnergy = 200;
  const energyBarPercent = Math.min(100, Math.round((energy / maxEvolutionEnergy) * 100));

  // --- Food Pack Handler ---
  const handleFeed = (pack) => {
    if (pack.cost === 0 && freeFoodLeft <= 0) {
      soundEngine.playGentleOops();
      setFoodMessage({
        type: 'coach',
        text: 'You used all your Planter Crumbs! Solve any math problem in Times Tables, Quick Training, or the Quarry to earn +1 more!',
      });
      return;
    }

    if (coins < pack.cost) {
      soundEngine.playGentleOops();
      setFoodMessage({
        type: 'coach',
        text: `You need ${pack.cost} Acorn Coins for ${pack.name} (you have ${coins}). Earn coins in Times Tables, Quick Training, or the Quarry!`,
      });
      return;
    }

    const nextEnergy = Math.min(300, energy + pack.energy);
    const nextEvo = getBushtitEvolution(nextEnergy, profile?.plumage || 'classic-grey');
    const nextStagePower = getSkinStagePower(profile?.plumage || 'classic-grey', nextEnergy);
    const didEvolve = nextEvo.tier > currentEvo.tier;

    if (didEvolve || pack.id === 'enchanted-feast') {
      soundEngine.playLevelUpCeremony();
    } else if (pack.luckyCoins) {
      soundEngine.playCoin();
      soundEngine.playSuccess();
    } else {
      soundEngine.playChirp();
      soundEngine.playSuccess();
    }
    triggerExcitedBird();
    onFeedPack(pack);
    setFoodMessage({
      type: 'success',
      text: didEvolve
        ? `⚡ EVOLVED TO ${nextEvo.stageLabel.toUpperCase()} (${nextEvo.stageRank.toUpperCase()}): ${nextEvo.title}!! Unlocked new ability: ${nextStagePower.active.name} (${nextStagePower.active.desc})`
        : `${pack.reaction} (+${pack.energy}⚡, +${pack.xp} XP)`,
    });
  };

  // --- Liquid Pouring Handlers ---
  const handlePourLiquid = (liquid) => {
    if (jarLayers.length >= MAX_JAR_PARTS) {
      soundEngine.playGentleOops();
      setPourMessage({
        type: 'coach',
        text: 'Your glass jar is brim-full (8/8)! Serve it to your Bushtit or Empty the jar!',
      });
      return;
    }

    const nextCount = jarLayers.length + 1;
    soundEngine.playPour(true, nextCount);
    setPouringLiquid(liquid);
    setPourMessage(null);
    setJarLayers((prev) => [...prev, liquid]);

    window.setTimeout(() => {
      setPouringLiquid((curr) => (curr?.id === liquid.id ? null : curr));
    }, 420);
  };

  const handleEmptyJar = () => {
    soundEngine.playClick();
    setJarLayers([]);
    setPourMessage(null);
  };

  const handleServeJar = () => {
    if (jarLayers.length === 0) {
      soundEngine.playGentleOops();
      setPourMessage({ type: 'coach', text: 'Tap a bottle to pour some glowing liquid first!' });
      return;
    }

    const syrupCost = 5;
    if (coins < syrupCost) {
      soundEngine.playGentleOops();
      setPourMessage({
        type: 'coach',
        text: `You need ${syrupCost} Acorn Coins to serve a fresh Glow Smoothie (you have ${coins}). Solve a math problem to earn coins!`,
      });
      return;
    }

    const uniqueColors = new Set(jarLayers.map((l) => l.id)).size;
    const isFull = jarLayers.length === MAX_JAR_PARTS;
    const bonusXp = isFull ? 15 : 8;
    const gainEnergy = isFull ? 25 : 15;
    const nextEnergy = Math.min(300, energy + gainEnergy);
    const nextEvo = getBushtitEvolution(nextEnergy, profile?.plumage || 'classic-grey');
    const nextStagePower = getSkinStagePower(profile?.plumage || 'classic-grey', nextEnergy);
    const didEvolve = nextEvo.tier > currentEvo.tier;

    if (didEvolve) {
      soundEngine.playLevelUpCeremony();
    } else {
      soundEngine.playChirp();
      soundEngine.playSuccess();
    }
    triggerExcitedBird();

    onServeDrink({
      xp: bonusXp,
      coins: -syrupCost,
      energy: gainEnergy,
      drinkName: `${uniqueColors}-Color Glow Smoothie`,
    });

    setPourMessage({
      type: 'success',
      text: didEvolve
        ? `⚡ EVOLVED TO ${nextEvo.stageLabel.toUpperCase()} (${nextEvo.stageRank.toUpperCase()}): ${nextEvo.title}!! Unlocked new ability: ${nextStagePower.active.name}! (+${gainEnergy}⚡)`
        : `SLURP-CHIRP! ${profile?.name || 'Your Bushtit'} loved your ${jarLayers.length}/8 smoothie! (−${syrupCost} Coins, +${gainEnergy}⚡, +${bonusXp} XP!)`,
    });
    setJarLayers([]);
  };

  // --- Quick Training Handlers ---
  const handleSwitchDrillMode = (nextMode) => {
    soundEngine.playClick();
    setDrillMode(nextMode);
    setDrill(makeDrill(nextMode));
    setDrillInput('');
    setDrillFeedback(null);
    setShowDrillHint(false);
  };

  const handleDrillSubmit = (e) => {
    e.preventDefault();
    const num = Number(drillInput.trim());
    if (!drillInput.trim() || Number.isNaN(num)) {
      soundEngine.playGentleOops();
      setDrillFeedback({ type: 'coach', text: 'Type a number first!' });
      return;
    }

    if (num === drill.answer) {
      soundEngine.playCoin();
      soundEngine.playChirp();
      triggerExcitedBird();
      const nextReps = repsDone + 1;
      setRepsDone(nextReps);
      onDrillSolved({ xp: 15, coins: 8 });
      setDrillFeedback({
        type: 'success',
        text: `AWESOME! ${drill.prompt} → ${drill.answer}! (+15 XP, +8 Coins, +1 Food Pack • Reps: ${nextReps})`,
      });
      setDrill(makeDrill(drillMode));
      setDrillInput('');
      setShowDrillHint(false);
      return;
    }

    soundEngine.playGentleOops();
    setDrillFeedback({
      type: 'coach',
      text: `Close! Hint: ${drill.tip}`,
    });
  };

  // Group consecutive jar layers for smooth rendering
  const fillFractionLabel =
    jarLayers.length === 0
      ? 'Empty (0/8)'
      : jarLayers.length === 4
        ? '4/8 (Half Full — 1/2!)'
        : jarLayers.length === 2
          ? '2/8 (Quarter Full — 1/4!)'
          : jarLayers.length === 6
            ? '6/8 (Three-Quarters — 3/4!)'
            : jarLayers.length === 8
              ? '8/8 (Full Jar — 1 Whole!)'
              : `${jarLayers.length}/8 Full`;

  return (
    <div className="space-y-5">
      {/* Sub-Tabs for the 3 Training Zone Activities */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setSubTab('pour');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${subTab === 'pour' ? 'bg-cyan-300 text-stone-900' : 'bg-white text-stone-700'
            }`}
        >
          <Droplets className="w-5 h-5" />
          Liquid Pouring
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setSubTab('food');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${subTab === 'food' ? 'bg-amber-300 text-stone-900' : 'bg-white text-stone-700'
            }`}
        >
          <Utensils className="w-5 h-5" />
          Food Packs
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setSubTab('drill');
          }}
          className={`webtoon-btn rounded-2xl px-5 py-3 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer ${subTab === 'drill' ? 'bg-emerald-300 text-stone-900' : 'bg-white text-stone-700'
            }`}
        >
          <Dumbbell className="w-5 h-5" />
          Quick Training
        </button>
      </div>

      {/* === 1. LIQUID POURING STATION === */}
      {subTab === 'pour' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 5 Glowing Pitcher Bottles */}
          <div className="lg:col-span-7 webtoon-card bg-white rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Liquid Pouring Station
              </h3>
              <span className="bg-cyan-100 border-2 border-stone-800 rounded-full px-3.5 py-1 text-sm font-extrabold">
                Tap a Bottle to Pour!
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LIQUIDS.map((liq) => {
                const isActivePour = pouringLiquid?.id === liq.id;
                return (
                  <button
                    key={liq.id}
                    type="button"
                    onClick={() => handlePourLiquid(liq)}
                    className={`webtoon-btn rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer ${liq.bg} ${isActivePour ? '-rotate-3 scale-[1.02]' : ''
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Cute Pitcher Bottle SVG */}
                      <svg
                        width="44"
                        height="44"
                        viewBox="0 0 48 48"
                        className={`shrink-0 transition-transform duration-200 ${isActivePour ? 'rotate-45' : ''
                          }`}
                      >
                        <rect
                          x="18"
                          y="4"
                          width="12"
                          height="8"
                          rx="3"
                          fill="#FFFFFF"
                          stroke="#292524"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M16 12 L32 12 L38 24 L38 40 C38 43 35 45 32 45 L16 45 C13 45 10 43 10 40 L10 24 Z"
                          fill={liq.color}
                          stroke="#292524"
                          strokeWidth="2.6"
                          strokeLinejoin="round"
                        />
                        <circle cx="20" cy="30" r="3" fill="#FFFFFF" opacity="0.65" />
                        <circle cx="28" cy="36" r="2" fill="#FFFFFF" opacity="0.65" />
                      </svg>
                      <div className="text-left">
                        <p className="font-display font-bold text-lg text-stone-900 leading-tight">
                          {liq.name}
                        </p>
                        <p className="text-sm font-extrabold text-stone-700">+1/8 Pour</p>
                      </div>
                    </div>
                    <Droplets className="w-6 h-6 text-stone-900 shrink-0" />
                  </button>
                );
              })}
            </div>

            {pourMessage && (
              <div
                className={`rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${pourMessage.type === 'success'
                  ? 'bg-emerald-200 text-stone-900'
                  : 'bg-amber-100 text-stone-800'
                  }`}
              >
                <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
                <span>{pourMessage.text}</span>
              </div>
            )}
          </div>

          {/* Right: Animated Pouring Glass Jar + Your Bushtit */}
          <div className="lg:col-span-5 webtoon-card bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 rounded-3xl p-5 flex flex-col items-center space-y-4">
            <div className="w-full flex items-center justify-between gap-2">
              <span className="font-display font-bold text-lg text-stone-900">
                {fillFractionLabel}
              </span>
              <button
                type="button"
                onClick={handleEmptyJar}
                className="webtoon-btn bg-white hover:bg-stone-100 rounded-xl px-3.5 py-1.5 text-sm font-extrabold text-stone-800 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Empty
              </button>
            </div>

            {/* Glass Jar with Live Pouring Stream */}
            <div className="relative pt-10 pb-2 flex flex-col items-center">
              {/* Animated Pouring Stream when a bottle is clicked! */}
              {pouringLiquid && (
                <div
                  style={{ backgroundColor: pouringLiquid.color }}
                  className="absolute top-0 w-4 h-28 rounded-full border-2 border-stone-800 animate-pulse z-20"
                />
              )}

              <div className="relative w-48 h-64 bg-white/85 rounded-b-[2.4rem] rounded-t-xl border-[3px] border-stone-800 shadow-[5px_5px_0px_#292524] overflow-hidden flex flex-col-reverse">
                {jarLayers.map((liq, idx) => (
                  <div
                    key={`${liq.id}-${idx}`}
                    style={{
                      height: `${100 / MAX_JAR_PARTS}%`,
                      backgroundColor: liq.color,
                    }}
                    className="w-full transition-all duration-200 border-t border-stone-800/30 flex items-center justify-center"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-white/60 animate-float-germ" />
                  </div>
                ))}

                {/* 8 Tick Marks */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between z-10">
                  {Array.from({ length: MAX_JAR_PARTS }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 border-b border-dashed border-stone-800/30 relative"
                    >
                      <span className="absolute left-1 bottom-0.5 text-xs font-extrabold text-stone-700/70">
                        {MAX_JAR_PARTS - i}/8
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleServeJar}
              className="webtoon-btn w-full bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-6 h-6" />
              Serve Smoothie (5 Coins)
            </button>
          </div>
        </div>
      )}

      {/* === 2. FOOD PACKS STATION === */}
      {subTab === 'food' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Bushtit Energy & Evolution Card */}
          <div className="lg:col-span-5 webtoon-card bg-gradient-to-b from-violet-100 via-amber-50 to-orange-100 rounded-3xl p-6 flex flex-col items-center text-center space-y-4">
            <span className="bg-fuchsia-200 border-2 border-stone-800 rounded-full px-4 py-1 text-sm font-extrabold text-stone-900 shadow-[2px_2px_0px_#292524]">
              ⚡ {currentEvo.stageLabel} ({currentEvo.stageRank}): {currentEvo.title}
            </span>

            <div className="animate-gentle-bob">
              <BushtitAvatar
                plumageId={profile?.plumage || 'classic-grey'}
                gearId={profile?.gear || 'none'}
                eyeColorId={profile?.eyeColor || 'default'}
                energy={energy}
                size={180}
                mood={birdMood}
              />
            </div>

            <div className="w-full bg-white border-2 border-stone-800 rounded-2xl p-4 shadow-[3px_3px_0px_#292524] space-y-2">
              <div className="flex items-center justify-between text-base font-extrabold text-stone-900">
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                  Power Energy
                </span>
                <span>{energy} ⚡</span>
              </div>
              <div className="w-full h-4 bg-stone-200 rounded-full border-2 border-stone-800 overflow-hidden">
                <div
                  style={{ width: `${energyBarPercent}%` }}
                  className="h-full bg-gradient-to-r from-amber-400 via-fuchsia-400 to-cyan-400 transition-all duration-500"
                />
              </div>
              <p className="text-xs font-extrabold text-stone-600">
                {currentEvo.tier === 1
                  ? `Reach 100⚡ to evolve into Stage 2 (Medium Stage!)`
                  : currentEvo.tier === 2
                    ? `Reach 200⚡ to evolve into Stage 3 (Full Stage!)`
                    : `MAX FULL STAGE (STAGE 3) UNLOCKED!!`}
              </p>

              {/* Active Stage Ability + Next Stage Unlock Preview */}
              <div className="pt-2 border-t border-stone-200 text-left space-y-1.5">
                <div className="bg-amber-100 border border-stone-800 rounded-xl px-3 py-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-purple-900">
                    Active {stagePower.stageLabel} Ability: {stagePower.active.name}
                  </p>
                  <p className="text-xs font-bold text-stone-800">{stagePower.active.desc}</p>
                </div>
                {currentEvo.tier < 3 && (
                  <div className="bg-stone-100 border border-dashed border-stone-600 rounded-xl px-3 py-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-stone-700">
                      Next at {currentEvo.tier === 1 ? 'Stage 2 (100⚡)' : 'Stage 3 (200⚡)'}:{' '}
                      {stagePower.stages[currentEvo.tier].name}
                    </p>
                    <p className="text-xs font-bold text-stone-600">
                      {stagePower.stages[currentEvo.tier].desc}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {foodMessage && (
              <div
                className={`w-full rounded-2xl border-2 border-stone-800 p-3.5 text-base font-bold shadow-[3px_3px_0px_#292524] ${foodMessage.type === 'success' ? 'bg-emerald-200' : 'bg-amber-100'
                  }`}
              >
                {foodMessage.text}
              </div>
            )}
          </div>

          {/* Right: Tasty Food Packs Shelf */}
          <div className="lg:col-span-7 webtoon-card bg-white rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Bushtit Food Packs
              </h3>
              <span className="bg-amber-200 border-2 border-stone-800 rounded-full px-3.5 py-1 text-sm font-extrabold inline-flex items-center gap-1">
                <Coins className="w-4 h-4" /> {coins} Coins
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FOOD_PACKS.map((pack) => {
                const isFreePack = pack.cost === 0;
                const isOut = isFreePack && freeFoodLeft <= 0;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => handleFeed(pack)}
                    className={`webtoon-btn text-left rounded-2xl p-4 space-y-2 cursor-pointer ${isOut ? 'bg-stone-200 opacity-75' : pack.color
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <FoodPackArt id={pack.id} />
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`border-2 border-stone-800 rounded-full px-3 py-0.5 text-sm font-extrabold ${isOut
                            ? 'bg-rose-200 text-rose-900'
                            : isFreePack
                              ? 'bg-emerald-200 text-stone-900'
                              : 'bg-white text-stone-900'
                            }`}
                        >
                          {isFreePack ? `${freeFoodLeft}/15 Left` : `${pack.cost} Coins`}
                        </span>
                        <span className="text-[11px] font-extrabold text-stone-700 bg-white/80 border border-stone-800 rounded-md px-2 py-0.5">
                          {pack.tag}
                        </span>
                      </div>
                    </div>
                    <p className="font-display text-lg font-bold text-stone-900 leading-tight">
                      {pack.name}
                    </p>
                    <div className="flex flex-wrap gap-1.5 text-xs font-extrabold">
                      <span className="bg-white border border-stone-800 rounded-lg px-2 py-0.5 text-rose-700">
                        +{pack.energy}⚡
                      </span>
                      <span className="bg-white border border-stone-800 rounded-lg px-2 py-0.5 text-emerald-800">
                        +{pack.xp} XP
                      </span>
                      {pack.luckyCoins && (
                        <span className="bg-amber-200 border border-stone-800 rounded-lg px-2 py-0.5 text-stone-900">
                          +Pearl &amp; Coins!
                        </span>
                      )}
                      {pack.refillCrumbs && (
                        <span className="bg-emerald-200 border border-stone-800 rounded-lg px-2 py-0.5 text-stone-900">
                          +{pack.refillCrumbs} Crumbs!
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === 3. QUICK TRAINING DRILLS === */}
      {subTab === 'drill' && (
        <div className="webtoon-card bg-white rounded-3xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="bg-emerald-200 border-2 border-stone-800 rounded-xl p-2 shadow-[2px_2px_0px_#292524]">
                <Zap className="w-5 h-5 text-stone-900" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  Quick Math Training
                </h3>
                <p className="text-sm font-extrabold text-emerald-800">
                  Training Reps: {repsDone} • +15 XP, +8 Coins &amp; +1 Food Pack!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'mix', label: 'All Mix' },
                { id: 'alg', label: 'Algebra (x)' },
                { id: 'geo', label: 'Geometry' },
                { id: 'round', label: 'Rounding' },
                { id: 'frac', label: 'Fractions' },
                { id: 'mul2', label: '2-Digit ×' },
                { id: 'div', label: 'Division ÷' },
                { id: 'add', label: '+ / −' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSwitchDrillMode(m.id)}
                  className={`webtoon-btn rounded-xl px-3.5 py-1.5 font-display font-bold text-sm cursor-pointer ${drillMode === m.id ? 'bg-emerald-300 text-stone-900' : 'bg-white text-stone-700'
                    }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50 border-[3px] border-stone-800 rounded-3xl p-6 text-center shadow-[4px_4px_0px_#292524] space-y-2">
            <span className="inline-block bg-white border-2 border-stone-800 rounded-full px-3.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-emerald-900">
              {drill.tag}
            </span>
            <p
              className={`font-display font-bold text-stone-900 leading-snug ${
                drill.prompt.length > 24 ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'
              }`}
            >
              {drill.prompt}
            </p>
          </div>

          <form onSubmit={handleDrillSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="number"
              inputMode="numeric"
              value={drillInput}
              onChange={(e) => setDrillInput(e.target.value)}
              placeholder="Type number..."
              className="flex-1 bg-white rounded-2xl border-2 border-stone-800 px-5 py-3.5 font-display text-2xl font-bold text-stone-900 shadow-[3px_3px_0px_#292524] focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button
              type="submit"
              className="webtoon-btn bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl px-8 py-3.5 rounded-2xl cursor-pointer"
            >
              Check!
            </button>
          </form>

          <div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setShowDrillHint((v) => !v);
              }}
              className="text-base font-extrabold text-amber-800 hover:text-amber-950 underline decoration-2 underline-offset-2 cursor-pointer"
            >
              {showDrillHint ? 'Hide Strategy Hint' : 'Need a Strategy Hint?'}
            </button>
            {showDrillHint && (
              <div className="mt-2 bg-yellow-100 border-2 border-stone-800 rounded-2xl p-3.5 text-base font-bold text-stone-900">
                {drill.tip}
              </div>
            )}
          </div>

          {drillFeedback && (
            <div
              className={`rounded-2xl border-2 border-stone-800 p-4 text-base font-bold flex items-start gap-2.5 shadow-[3px_3px_0px_#292524] ${drillFeedback.type === 'success' ? 'bg-emerald-200' : 'bg-amber-100'
                }`}
            >
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-stone-900" />
              <span>{drillFeedback.text}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
