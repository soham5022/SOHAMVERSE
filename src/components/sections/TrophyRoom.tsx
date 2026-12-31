import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ACHIEVEMENTS_LIST, AchievementItem } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import {
  KineticReveal,
  KineticScrubDrift,
  KineticWordDrop,
  ScrollCameraFrame,
} from '../fx/KineticText';
import { AchievementsActors, InteractiveTitleBuddy } from '../characters/CartoonSectionActors';
import { TrophyRoomBackdrop } from './BespokeBackdrops';
import { soundEngine } from '../../audio/soundEngine';

interface TrophyRoomProps {
  onOpenTreasureChest: () => void;
  collected: boolean;
  onCollect: (id: string) => void;
}

function ExhibitionMedalGlyph({
  type,
  active,
}: {
  type: AchievementItem['objectType'];
  active: boolean;
}) {
  const fill = active ? '#FFD52E' : '#FFFDF0';
  const stroke = '#1C1406';
  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0 transition-transform duration-300 group-hover:rotate-6" aria-hidden="true">
      <circle cx="28" cy="28" r="24" fill={fill} stroke={stroke} strokeWidth="2.2" />
      <circle cx="28" cy="28" r="19" fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
      {type === 'scoreboard' && <rect x="17" y="20" width="22" height="15" rx="2" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'blueprint' && <polygon points="28,15 39,28 28,41 17,28" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'beacon' && <path d="M22 37 L26 19 H30 L34 37 Z" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'lantern' && <circle cx="28" cy="28" r="7" fill={stroke} />}
      {type === 'megaphone' && <polygon points="18,28 36,19 36,37" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'gear' && <circle cx="28" cy="28" r="8" fill="none" stroke={stroke} strokeWidth="3.5" strokeDasharray="4 3" />}
      {type === 'clapper' && <path d="M18 22 H38 V36 H18 Z M18 22 L35 17" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'datacrystal' && <polygon points="28,14 36,28 28,42 20,28" fill={stroke} opacity="0.85" />}
      {type === 'shield' && <path d="M19 18 H37 V29 C37 36, 28 41, 28 41 C28 41, 19 36, 19 29 Z" fill="none" stroke={stroke} strokeWidth="2" />}
      {type === 'sparkmedal' && <polygon points="28,15 31,23 39,24 33,30 35,38 28,34 21,38 23,30 17,24 25,23" fill={stroke} />}
    </svg>
  );
}

export function TrophyRoom({
  onOpenTreasureChest,
  collected,
  onCollect,
}: TrophyRoomProps) {
  const [selected, setSelected] = useState<AchievementItem>(ACHIEVEMENTS_LIST[0]);
  const [vaultHover, setVaultHover] = useState(false);

  return (
    <section
      id="achievements"
      className="relative py-28 sm:py-36 px-5 sm:px-10 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FDE68A 0%, #FEF3C7 60%, #FFFDF0 100%)',
      }}
    >
      {/* Chapter 05 Distinct Environment: HQ Exhibition Gallery Architecture */}
      <TrophyRoomBackdrop className="pointer-events-none absolute inset-0 opacity-12 mix-blend-multiply z-0" />

      <div className="pointer-events-none select-none absolute inset-x-0 top-12 overflow-hidden z-0">
        <KineticScrubDrift direction={1}>
          <div className="font-display text-[9rem] sm:text-[16rem] leading-none text-[#1C1406]/[0.04] whitespace-nowrap text-center">
            MILESTONES &amp; HONORS
          </div>
        </KineticScrubDrift>
      </div>

      <AchievementsActors exhibitKey={selected.id} />

      <ScrollCameraFrame className="relative z-20 mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1406]/20 pb-8 mb-14">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                CHAPTER 05 // ENVIRONMENT: HQ EXHIBITION GALLERY
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-8xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="ACHIEVEMENTS & LEADERSHIP" highlightLast />
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <CollectibleOrb
              id="shard-trophy"
              label="Milestones Golden Star Shard"
              collected={collected}
              onCollect={onCollect}
            />

            <div className="relative">
              <div className="hidden sm:block absolute -top-11 -right-2 z-30">
                <InteractiveTitleBuddy
                  active={vaultHover}
                  cameoId="togepi"
                  caption="Concept art!"
                  size={48}
                />
              </div>
              <button
                type="button"
                onMouseEnter={() => setVaultHover(true)}
                onMouseLeave={() => setVaultHover(false)}
                onFocus={() => setVaultHover(true)}
                onBlur={() => setVaultHover(false)}
                onClick={() => {
                  soundEngine.play('portalBurst', 0.55);
                  onOpenTreasureChest();
                }}
                className="ink-stamp bg-[#1C1406] text-[#FFD52E] cursor-pointer hover:bg-[#D97706] hover:text-[#1C1406] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Studio Concept Vault</span>
              </button>
            </div>
          </div>
        </div>

        {/* Exhibition Spotlight */}
        <KineticReveal key={selected.id} immediate direction="up" delay={0.04}>
          <div className="mb-14 py-8 border-y border-[#1C1406]/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
                  EXHIBIT // {selected.roleOrContext}
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-[#B45309]">
                  {selected.tags.join(' / ')}
                </span>
              </div>
              <h3 className="font-display text-4xl sm:text-6xl text-[#1C1406] leading-none">
                {selected.title}
              </h3>
              <p className="mt-3 text-lg font-semibold text-[#4A3B18] leading-relaxed max-w-3xl">
                {selected.summary}
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#1C1406]/20 lg:pl-8 flex items-center gap-4">
              <ExhibitionMedalGlyph type={selected.objectType} active />
              <p className="text-sm font-bold italic text-[#78350F]">
                {selected.memoryDialogue}
              </p>
            </div>
          </div>
        </KineticReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 divide-y divide-[#1C1406]/15 border-b border-[#1C1406]/15">
          {ACHIEVEMENTS_LIST.map((item, idx) => {
            const isSelected = selected.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.play('pop', 0.5);
                  setSelected(item);
                }}
                className="group py-5 flex items-center gap-4 text-left cursor-pointer focus:outline-none transition-transform hover:translate-x-1"
              >
                <span className="font-display text-2xl text-[#B45309] w-7 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <ExhibitionMedalGlyph type={item.objectType} active={isSelected} />

                <div className="flex-1 min-w-0">
                  <div
                    className={`font-heading text-base sm:text-lg font-extrabold leading-tight transition-colors ${
                      isSelected ? 'text-[#D97706]' : 'text-[#1C1406] group-hover:text-[#D97706]'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-xs font-semibold text-[#78350F] mt-0.5 truncate">
                    {item.roleOrContext}
                  </div>
                </div>

                <span
                  className={`text-xs font-black uppercase tracking-widest transition-opacity ${
                    isSelected ? 'opacity-100 text-[#1C1406]' : 'opacity-0 group-hover:opacity-60'
                  }`}
                >
                  Active &bull;
                </span>
              </button>
            );
          })}
        </div>
      </ScrollCameraFrame>
    </section>
  );
}
