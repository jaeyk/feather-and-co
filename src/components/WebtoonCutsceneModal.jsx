import React, { useEffect } from 'react';
import { Sparkles, BookOpen, ArrowRight, PartyPopper, Volume2 } from 'lucide-react';
import { BushtitAvatar } from './BushtitCreator';
import { AllyAvatar } from './BirdAvatars';
import { soundEngine } from '../utils/soundEngine';

const CONFETTI_PIECES = [
  { left: '6%', color: '#FACC15', delay: '0s' },
  { left: '16%', color: '#FB7185', delay: '0.35s' },
  { left: '28%', color: '#34D399', delay: '0.7s' },
  { left: '42%', color: '#38BDF8', delay: '0.15s' },
  { left: '56%', color: '#C084FC', delay: '0.55s' },
  { left: '68%', color: '#F59E0B', delay: '0.25s' },
  { left: '80%', color: '#F472B6', delay: '0.85s' },
  { left: '91%', color: '#4ADE80', delay: '0.45s' },
];

function PanelArtwork({ scene, speaker, profile, energy = 40 }) {
  const isReunionScene = scene?.startsWith('reunion-');
  const showExplorer =
    isReunionScene ||
    speaker === 'Explorer' ||
    speaker === 'Narrator' ||
    scene === 'planter' ||
    scene === 'tools' ||
    scene === 'flagstone' ||
    scene === 'lab-open' ||
    scene === 'market-open' ||
    scene === 'porch' ||
    scene === 'night-market' ||
    scene === 'window' ||
    scene === 'gallery';

  const showClover = speaker === 'Clover' || scene === 'reunion-hug' || scene === 'reunion-party';
  const showAlly = !showClover && speaker !== 'Explorer' && speaker !== 'Narrator';

  return (
    <div className="flex items-center justify-center gap-4 py-2">
      {showExplorer && (
        <div className="animate-gentle-bob">
          <BushtitAvatar
            plumageId={profile?.plumage || 'classic-grey'}
            gearId={profile?.gear || 'none'}
            eyeColorId={profile?.eyeColor || 'default'}
            energy={energy}
            size={104}
            mood={isReunionScene || scene === 'gallery' || scene === 'market-open' ? 'excited' : 'happy'}
          />
        </div>
      )}

      {showClover && (
        <>
          <span className="text-3xl animate-bounce" aria-hidden="true">
            💛
          </span>
          <div className="animate-gentle-bob" style={{ animationDelay: '0.35s' }}>
            <BushtitAvatar
              plumageId="sunflower"
              gearId="beret"
              energy={220}
              size={104}
              mood="excited"
            />
          </div>
        </>
      )}

      {showAlly && (
        <div className="animate-gentle-bob" style={{ animationDelay: '0.4s' }}>
          <AllyAvatar speaker={speaker} size={94} />
        </div>
      )}

      {scene === 'planter' && (
        <svg width="84" height="84" viewBox="0 0 80 80" aria-hidden="true">
          <path
            d="M16 32 L64 32 L57 68 L23 68 Z"
            fill="#EA580C"
            stroke="#292524"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect
            x="12"
            y="24"
            width="56"
            height="10"
            rx="4"
            fill="#F97316"
            stroke="#292524"
            strokeWidth="3"
          />
          <path
            d="M42 34 L36 48 L43 56"
            fill="none"
            stroke="#292524"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M40 24 Q36 10 26 14" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 24 Q46 10 55 15" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {scene === 'flagstone' && (
        <svg width="84" height="84" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="8" y="42" width="28" height="24" rx="5" fill="#D6D3D1" stroke="#292524" strokeWidth="2.5" />
          <rect x="44" y="42" width="28" height="24" rx="5" fill="#E7E5E4" stroke="#292524" strokeWidth="2.5" />
          <polygon
            points="40,14 52,32 45,54 35,54 28,32"
            fill="#38BDF8"
            stroke="#292524"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="22" r="6" fill="#A7F3D0" stroke="#292524" strokeWidth="2" />
          <circle cx="58" cy="20" r="4" fill="#FDE047" stroke="#292524" strokeWidth="1.8" />
        </svg>
      )}

      {scene === 'barrel' && (
        <svg width="84" height="84" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="18" y="18" width="44" height="50" rx="8" fill="#0D9488" stroke="#292524" strokeWidth="3" />
          <line x1="18" y1="32" x2="62" y2="32" stroke="#292524" strokeWidth="2.8" />
          <line x1="18" y1="54" x2="62" y2="54" stroke="#292524" strokeWidth="2.8" />
          <circle cx="34" cy="24" r="6" fill="#5EEAD4" stroke="#292524" strokeWidth="2" />
          <circle cx="48" cy="22" r="5" fill="#FDE047" stroke="#292524" strokeWidth="2" />
        </svg>
      )}

      {scene === 'hawk' && (
        <svg width="92" height="84" viewBox="0 0 90 80" aria-hidden="true">
          <path
            d="M8 42 Q26 16 45 34 Q64 16 82 42 Q64 38 45 48 Q26 38 8 42 Z"
            fill="#57534E"
            stroke="#292524"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="45" cy="40" r="5" fill="#F59E0B" stroke="#292524" strokeWidth="2" />
        </svg>
      )}

      {scene === 'night-market' && (
        <svg width="84" height="84" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M12 22 Q40 34 68 22" fill="none" stroke="#292524" strokeWidth="2.8" />
          <circle cx="24" cy="34" r="10" fill="#FDE047" stroke="#292524" strokeWidth="2.5" />
          <circle cx="56" cy="34" r="10" fill="#C084FC" stroke="#292524" strokeWidth="2.5" />
          <path d="M40 12 L43 19 L50 20 L44 25 L46 32 L40 28 L34 32 L36 25 L30 20 L37 19 Z" fill="#FACC15" stroke="#292524" strokeWidth="1.8" />
        </svg>
      )}

      {scene === 'window' && (
        <svg width="84" height="84" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="14" y="14" width="52" height="52" rx="6" fill="#BAE6FD" stroke="#292524" strokeWidth="3" />
          <line x1="40" y1="14" x2="40" y2="66" stroke="#292524" strokeWidth="3" />
          <line x1="14" y1="40" x2="66" y2="40" stroke="#292524" strokeWidth="3" />
          <polygon points="44,44 62,44 58,62" fill="#FEF08A" stroke="#292524" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}

export default function WebtoonCutsceneModal({
  levelData,
  profile,
  energy = 40,
  isLevelUp = false,
  onClose,
}) {
  useEffect(() => {
    if (!levelData) return;
    if (isLevelUp) {
      soundEngine.playLevelUpCeremony();
    } else {
      soundEngine.playHint();
    }
  }, [levelData, isLevelUp]);

  if (!levelData) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${levelData.title} Webtoon Episode`}
    >
      <div className="my-auto w-full max-w-2xl bg-amber-50 rounded-3xl border-[3px] border-stone-900 shadow-[8px_8px_0px_#292524] overflow-hidden max-h-[92vh] flex flex-col">
        <div
          className={`relative overflow-hidden border-b-[3px] border-stone-900 px-5 py-4 flex items-center justify-between gap-3 shrink-0 ${
            isLevelUp
              ? 'bg-gradient-to-r from-amber-300 via-yellow-200 to-rose-200'
              : 'bg-amber-300'
          }`}
        >
          {isLevelUp &&
            CONFETTI_PIECES.map((piece, idx) => (
              <span
                key={idx}
                style={{
                  left: piece.left,
                  backgroundColor: piece.color,
                  animationDelay: piece.delay,
                }}
                className="pointer-events-none absolute top-0 w-3 h-3 rounded-sm border border-stone-900 animate-confetti"
              />
            ))}

          <div className="relative z-10 flex items-center gap-3">
            <span className="bg-white border-2 border-stone-900 rounded-xl p-2 shadow-[2px_2px_0px_#292524]">
              {isLevelUp ? (
                <PartyPopper className="w-6 h-6 text-rose-600" />
              ) : (
                <BookOpen className="w-6 h-6 text-stone-900" />
              )}
            </span>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-stone-800">
                {isLevelUp ? 'LEVEL UP CEREMONY!' : 'CHAPTER STORY'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                {levelData.badge}
              </h2>
            </div>
          </div>

          {isLevelUp && (
            <button
              type="button"
              onClick={() => soundEngine.playLevelUpCeremony()}
              className="relative z-10 webtoon-btn bg-white hover:bg-amber-100 rounded-xl px-3 py-2 text-sm font-extrabold text-stone-900 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Volume2 className="w-4 h-4 text-amber-700" />
              Fanfare!
            </button>
          )}
        </div>

        {/* 3-Panel Vertical Webtoon Strip */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 bg-stone-100">
          {isLevelUp && (
            <div className="animate-comic-reveal bg-gradient-to-r from-emerald-200 via-amber-100 to-sky-200 border-[3px] border-stone-900 rounded-2xl p-4 shadow-[4px_4px_0px_#292524] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
                <div>
                  <p className="font-display text-lg font-bold text-stone-900">
                    New Map Spot Unlocked: {levelData.location}!
                  </p>
                  <p className="text-sm font-extrabold text-stone-700">
                    New Friend: {levelData.allyName} • Gear: {levelData.starterGear}
                  </p>
                </div>
              </div>
            </div>
          )}
          {levelData.comicPanels.map((panel, index) => (
            <article
              key={panel.panelNumber}
              style={{ animationDelay: `${index * 140}ms` }}
              className={`animate-comic-reveal relative rounded-2xl border-[3px] border-stone-900 shadow-[5px_5px_0px_#292524] bg-gradient-to-br ${panel.bgGradient} overflow-hidden`}
            >
              <div className="flex items-center justify-between gap-2 px-4 pt-3">
                <span className="inline-block bg-stone-900 text-amber-200 text-sm font-extrabold px-3 py-0.5 rounded-md">
                  Panel {panel.panelNumber}
                </span>
                <span className="font-display font-extrabold text-base italic tracking-wide bg-yellow-300 text-stone-900 border-2 border-stone-900 rounded-lg px-3 py-0.5 -rotate-3 shadow-[2px_2px_0px_#292524]">
                  {panel.sfx}
                </span>
              </div>

              <div className="px-4 py-2 webtoon-halftone">
                <PanelArtwork
                  scene={panel.scene}
                  speaker={panel.speaker}
                  profile={profile}
                  energy={energy}
                />
              </div>

              <div className="px-4 pb-4">
                <div className="bg-white border-2 border-stone-900 rounded-2xl p-4 shadow-[3px_3px_0px_#292524]">
                  <p className="text-sm font-extrabold text-amber-800 mb-1">
                    {panel.speaker === 'Explorer'
                      ? profile?.name || 'Your Bushtit'
                      : panel.speaker === 'Clover'
                        ? 'Clover (Your Lost Best Friend!)'
                        : panel.speaker}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-stone-900 leading-relaxed">
                    {panel.dialogue}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-amber-50 border-t-[3px] border-stone-900 px-5 py-4 flex justify-end shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="webtoon-btn w-full sm:w-auto bg-emerald-400 hover:bg-emerald-300 text-stone-900 font-display font-bold text-xl px-8 py-3 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
          >
            Let’s Play! <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
