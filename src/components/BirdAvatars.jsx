import React from 'react';

export function AllyAvatar({ speaker = 'Downy Woodpecker', size = 56, className = '' }) {
  const key = speaker.toLowerCase();

  // Downy Woodpecker
  if (key.includes('downy') || key.includes('woodpecker')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Downy Woodpecker"
      >
        <circle cx="40" cy="40" r="36" fill="#FEF3C7" stroke="#292524" strokeWidth="3" />
        {/* Body */}
        <ellipse cx="42" cy="52" rx="18" ry="16" fill="#FAFAF9" stroke="#292524" strokeWidth="2.5" />
        {/* Black wing with white spots */}
        <path d="M46 40 C58 42 62 56 52 64 C44 62 42 50 46 40Z" fill="#292524" stroke="#292524" strokeWidth="2" />
        <circle cx="52" cy="50" r="2.2" fill="#FAFAF9" />
        <circle cx="54" cy="56" r="2" fill="#FAFAF9" />
        {/* Head */}
        <circle cx="38" cy="31" r="14" fill="#292524" stroke="#292524" strokeWidth="2.5" />
        {/* White cheek stripe */}
        <path d="M27 31 Q38 35 48 30 Q45 41 34 41 Q27 39 27 31Z" fill="#FAFAF9" />
        {/* Red crown patch */}
        <path d="M42 18 C48 18 52 23 50 27 C46 27 42 24 42 18Z" fill="#EF4444" stroke="#292524" strokeWidth="2" />
        {/* Eye */}
        <circle cx="34" cy="29" r="3" fill="#292524" />
        <circle cx="33" cy="28" r="1.1" fill="#FFFFFF" />
        {/* Sharp prospector beak */}
        <polygon points="24,30 12,33 25,36" fill="#78716C" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Blush */}
        <ellipse cx="36" cy="35" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.8" />
      </svg>
    );
  }

  // Anna's Hummingbird
  if (key.includes('hummingbird') || key.includes('anna')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Anna's Hummingbird"
      >
        <circle cx="40" cy="40" r="36" fill="#FCE7F3" stroke="#292524" strokeWidth="3" />
        {/* Fluttering wings */}
        <ellipse cx="56" cy="36" rx="14" ry="7" transform="rotate(-24 56 36)" fill="#6EE7B7" stroke="#292524" strokeWidth="2.2" />
        <ellipse cx="58" cy="46" rx="11" ry="5" transform="rotate(10 58 46)" fill="#34D399" stroke="#292524" strokeWidth="2.2" />
        {/* Body */}
        <ellipse cx="42" cy="50" rx="14" ry="15" fill="#10B981" stroke="#292524" strokeWidth="2.5" />
        <ellipse cx="38" cy="53" rx="8" ry="10" fill="#D1FAE5" />
        {/* Iridescent rose head */}
        <circle cx="38" cy="30" r="13" fill="#EC4899" stroke="#292524" strokeWidth="2.5" />
        <path d="M31 20 Q41 16 49 23" fill="none" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
        {/* Eye */}
        <circle cx="33" cy="29" r="3" fill="#292524" />
        <circle cx="32" cy="28" r="1.1" fill="#FFFFFF" />
        {/* Long slender nectar beak */}
        <path d="M26 30 L8 33 L26 34 Z" fill="#292524" stroke="#292524" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  // Black-Capped Chickadee
  if (key.includes('chickadee')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Black-Capped Chickadee"
      >
        <circle cx="40" cy="40" r="36" fill="#FFEDD5" stroke="#292524" strokeWidth="3" />
        {/* Plump round body */}
        <ellipse cx="42" cy="51" rx="19" ry="16" fill="#D6D3D1" stroke="#292524" strokeWidth="2.5" />
        <ellipse cx="38" cy="54" rx="12" ry="11" fill="#FEF3C7" />
        {/* Head */}
        <circle cx="38" cy="32" r="14" fill="#FFFFFF" stroke="#292524" strokeWidth="2.5" />
        {/* Iconic black cap */}
        <path d="M24 30 C25 18 50 16 52 30 C44 26 33 26 24 30Z" fill="#292524" />
        {/* Cute black bib */}
        <path d="M29 40 Q35 48 43 41 Q36 38 29 40Z" fill="#292524" />
        {/* Eye */}
        <circle cx="33" cy="29" r="2.8" fill="#292524" />
        <circle cx="32" cy="28" r="1" fill="#FFFFFF" />
        {/* Tiny triangular beak */}
        <polygon points="24,31 17,34 25,36" fill="#44403C" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="37" cy="34" rx="3" ry="1.8" fill="#FDA4AF" />
      </svg>
    );
  }

  // Mr. Barnaby the Box Turtle
  if (key.includes('barnaby') || key.includes('turtle')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Mr. Barnaby the Box Turtle"
      >
        <circle cx="40" cy="40" r="36" fill="#ECFCCB" stroke="#292524" strokeWidth="3" />
        {/* Domed shell */}
        <path d="M26 56 C26 32 62 32 62 56 Z" fill="#78350F" stroke="#292524" strokeWidth="2.5" />
        <path d="M34 55 C36 42 52 42 54 55" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        <circle cx="44" cy="43" r="4" fill="#F59E0B" stroke="#292524" strokeWidth="1.5" />
        {/* Head */}
        <circle cx="23" cy="42" r="11" fill="#65A30D" stroke="#292524" strokeWidth="2.5" />
        {/* Tiny reading glasses */}
        <circle cx="20" cy="40" r="3.5" fill="#FEF9C3" stroke="#292524" strokeWidth="1.8" />
        <circle cx="20" cy="40" r="1.4" fill="#292524" />
        {/* Friendly smile */}
        <path d="M15 46 Q20 50 25 47" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" />
        {/* Feet */}
        <ellipse cx="34" cy="58" rx="5" ry="3.5" fill="#65A30D" stroke="#292524" strokeWidth="2" />
        <ellipse cx="54" cy="58" rx="5" ry="3.5" fill="#65A30D" stroke="#292524" strokeWidth="2" />
      </svg>
    );
  }

  // Professor Pippin (Western Screech-Owl with spectacles)
  if (key.includes('pippin') || key.includes('professor')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Professor Pippin"
      >
        <circle cx="40" cy="40" r="36" fill="#E0E7FF" stroke="#292524" strokeWidth="3" />
        {/* Body */}
        <ellipse cx="40" cy="54" rx="18" ry="15" fill="#78716C" stroke="#292524" strokeWidth="2.5" />
        <ellipse cx="40" cy="56" rx="11" ry="11" fill="#E7E5E4" />
        {/* Ear tufts */}
        <polygon points="24,25 22,12 33,21" fill="#57534E" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="56,25 58,12 47,21" fill="#57534E" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Owl head */}
        <circle cx="40" cy="33" r="16" fill="#78716C" stroke="#292524" strokeWidth="2.5" />
        {/* Spectacles */}
        <circle cx="33" cy="32" r="6" fill="#FEF08A" stroke="#292524" strokeWidth="2.2" />
        <circle cx="47" cy="32" r="6" fill="#FEF08A" stroke="#292524" strokeWidth="2.2" />
        <line x1="39" y1="32" x2="41" y2="32" stroke="#292524" strokeWidth="2.2" />
        <circle cx="33" cy="32" r="2.4" fill="#292524" />
        <circle cx="47" cy="32" r="2.4" fill="#292524" />
        {/* Beak */}
        <polygon points="37,37 43,37 40,42" fill="#F59E0B" stroke="#292524" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Little bow tie */}
        <polygon points="34,47 40,50 34,53" fill="#6366F1" stroke="#292524" strokeWidth="1.6" />
        <polygon points="46,47 40,50 46,53" fill="#6366F1" stroke="#292524" strokeWidth="1.6" />
      </svg>
    );
  }

  // Duchess Athena (Great Horned Owl with golden tiara)
  if (key.includes('athena') || key.includes('duchess')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className={`shrink-0 ${className}`}
        aria-label="Duchess Athena"
      >
        <circle cx="40" cy="40" r="36" fill="#FEF9C3" stroke="#292524" strokeWidth="3" />
        {/* Royal feathers body */}
        <ellipse cx="40" cy="56" rx="20" ry="15" fill="#92400E" stroke="#292524" strokeWidth="2.5" />
        <path d="M29 52 Q40 64 51 52" fill="#FDE68A" stroke="#292524" strokeWidth="2" />
        {/* Majestic horns */}
        <polygon points="24,27 16,12 34,21" fill="#78350F" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="56,27 64,12 46,21" fill="#78350F" stroke="#292524" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Head */}
        <circle cx="40" cy="35" r="16" fill="#B45309" stroke="#292524" strokeWidth="2.5" />
        {/* Facial disc */}
        <circle cx="33" cy="34" r="6" fill="#FEF3C7" stroke="#292524" strokeWidth="2" />
        <circle cx="47" cy="34" r="6" fill="#FEF3C7" stroke="#292524" strokeWidth="2" />
        <circle cx="33" cy="34" r="2.8" fill="#F59E0B" />
        <circle cx="33" cy="34" r="1.5" fill="#292524" />
        <circle cx="47" cy="34" r="2.8" fill="#F59E0B" />
        <circle cx="47" cy="34" r="1.5" fill="#292524" />
        {/* Golden crown */}
        <polygon
          points="31,20 34,11 40,17 46,11 49,20"
          fill="#FACC15"
          stroke="#292524"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="17" r="1.6" fill="#F43F5E" />
        {/* Beak */}
        <polygon points="37,39 43,39 40,45" fill="#292524" />
      </svg>
    );
  }

  // Fallback friendly Sparrow / Notebook bird
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={`shrink-0 ${className}`}
      aria-label={speaker}
    >
      <circle cx="40" cy="40" r="36" fill="#FEF3C7" stroke="#292524" strokeWidth="3" />
      <ellipse cx="42" cy="48" rx="18" ry="15" fill="#D97706" stroke="#292524" strokeWidth="2.5" />
      <circle cx="36" cy="33" r="13" fill="#F59E0B" stroke="#292524" strokeWidth="2.5" />
      <circle cx="32" cy="31" r="2.8" fill="#292524" />
      <circle cx="31" cy="30" r="1" fill="#FFFFFF" />
      <polygon points="23,32 15,35 24,37" fill="#FBBF24" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
