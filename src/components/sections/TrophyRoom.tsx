import { useState } from 'react';
import { Award, Sparkles, X } from 'lucide-react';
import { ACHIEVEMENTS_LIST, AchievementItem } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
import { AchievementsActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface TrophyRoomProps {
  onOpenTreasureChest: () => void;
  collected: boolean;
  onCollect: (id: string) => void;
}

export function TrophyRoom({
  onOpenTreasureChest,
  collected,
  onCollect,
}: TrophyRoomProps) {
  const [selected, setSelected] = useState<AchievementItem | null>(ACHIEVEMENTS_LIST[0]);

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FDE68A 0%, #FEF3C7 60%, #FFFDF0 100%)',
      }}
    >
      <AchievementsActors />

      {/* Warm Ambient Orbs for Glass Refraction */}
      <div className="pointer-events-none absolute left-[12%] top-[34%] w-72 h-72 rounded-full bg-[#F59E0B]/30 blur-3xl z-10" />
      <div className="pointer-events-none absolute right-[18%] bottom-[24%] w-64 h-64 rounded-full bg-[#FFD52E]/40 blur-3xl z-10" />

      <div className="relative z-20 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                ACT V // 3D HONOR ROLL &amp; EXPERIENCE
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="ACHIEVEMENTS & LEADERSHIP" highlightLast />
            </h2>
            <KineticReveal direction="up" delay={0.1}>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#4A3B18] max-w-2xl">
                Interactive 3D honor cards celebrating real hackathons, student presidencies, live championship systems, and industry simulations.
              </p>
            </KineticReveal>
          </div>

          <div className="flex items-center gap-3">
            <CollectibleOrb
              id="shard-trophy"
              label="Milestones Golden Star Shard"
              collected={collected}
              onCollect={onCollect}
            />

            <button
              type="button"
              onClick={() => {
                soundEngine.play('portalBurst', 0.55);
                onOpenTreasureChest();
              }}
              className="yellow-btn yellow-nav-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#1C1406]"
            >
              <Sparkles className="w-4 h-4 text-[#EA580C]" />
              <span>Studio Vault</span>
            </button>
          </div>
        </div>

        {/* Staggered Asymmetric 3D Perspective Tilt Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
          {ACHIEVEMENTS_LIST.map((item, idx) => {
            const isSelected = selected?.id === item.id;
            const spanClass =
              idx === 0 || idx === 5
                ? 'lg:col-span-4'
                : idx % 3 === 1
                ? 'lg:col-span-2'
                : 'lg:col-span-3';

            return (
              <KineticReveal key={item.id} direction="up" delay={idx * 0.045} className={spanClass}>
                <TiltGlassCard
                  variant={isSelected ? 'glass' : 'paper'}
                  onClick={() => {
                    soundEngine.play('pop', 0.5);
                    setSelected(item);
                  }}
                  className={`p-5 h-full flex flex-col justify-between transition-all ${
                    isSelected ? 'ring-2 ring-[#1C1406] scale-[1.02]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-[#1C1406] text-[#FFD52E]' : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309]">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <div className="font-heading text-sm sm:text-base font-extrabold text-[#1C1406] leading-snug">
                      {item.title}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-[#78350F]">
                      {item.roleOrContext}
                    </div>
                  </div>
                </TiltGlassCard>
              </KineticReveal>
            );
          })}
        </div>

        {selected && (
          <KineticReveal direction="up" delay={0.1}>
            <TiltGlassCard className="mt-8 p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="yellow-btn float-right rounded-xl bg-[#FEF3C7] p-2 text-[#1C1406]"
                aria-label="Close milestone spotlight"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD52E] border border-[#B45309]/40 px-3 py-0.5 text-[11px] font-black uppercase tracking-widest text-[#1C1406]">
                <Award className="w-3.5 h-3.5" />
                <span>{selected.roleOrContext}</span>
              </span>

              <h3 className="mt-3 font-display text-4xl sm:text-5xl text-[#1C1406]">
                {selected.title}
              </h3>

              <p className="mt-2 text-base font-semibold text-[#4A3B18] leading-relaxed max-w-3xl">
                {selected.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#D97706]/30 bg-[#FFFDF0] px-3 py-1 text-xs font-bold text-[#78350F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TiltGlassCard>
          </KineticReveal>
        )}
      </div>
    </section>
  );
}
