import { useState } from 'react';
import { Code2, Server, Database, BrainCircuit, Terminal, Wrench } from 'lucide-react';
import { SUPERPOWER_FORMS, SuperpowerForm } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
import { SkillCore3D } from '../fx/ThreeStages';
import { SuperpowerActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface SuperpowersChamberProps {
  collected: boolean;
  onCollect: (id: string) => void;
}

const FORM_ICONS = [Code2, Server, Database, BrainCircuit, Terminal, Wrench];

export function SuperpowersChamber({ collected, onCollect }: SuperpowersChamberProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isSurging, setIsSurging] = useState(false);

  const activeForm: SuperpowerForm = SUPERPOWER_FORMS[activeIdx];
  const dialAngle = -activeIdx * 60;

  const activateForm = (idx: number) => {
    if (idx === activeIdx) return;
    soundEngine.play('transform', 0.6);
    setActiveIdx(idx);
    setIsSurging(true);
    window.setTimeout(() => setIsSurging(false), 620);
  };

  return (
    <section
      id="superpowers"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FDE68A 0%, #FACC15 48%, #FEF08A 100%)',
      }}
    >
      <SuperpowerActors />

      {/* Warm Atmospheric Orbs behind Glass Cards */}
      <div className="pointer-events-none absolute right-[18%] top-[36%] w-80 h-80 rounded-full bg-[#EA580C]/20 blur-3xl z-10" />

      <div className="relative z-20 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#78350F]">
                ACT III // 3D ORBITAL SKILL CORE
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl text-[#1C1406] leading-none">
              <KineticWordDrop text="TECHNICAL CAPABILITIES & FORMS" highlightLast />
            </h2>
            <KineticReveal direction="up" delay={0.1}>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#4A3B18] max-w-2xl">
                Spin the 3D polyhedron morph wheel to orbit between engineering disciplines without artificial progress bars.
              </p>
            </KineticReveal>
          </div>

          <CollectibleOrb
            id="shard-superpowers"
            label="Golden Core Star Shard"
            collected={collected}
            onCollect={onCollect}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: Unique 3D Crystal Core + Full-Label Orbiting Glass Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Outer Mechanical Sun Dial Ring */}
              <div
                className="absolute inset-4 rounded-full border-2 border-dashed border-[#78350F]/45"
                style={{
                  transform: `rotate(${-dialAngle * 0.5}deg)`,
                  transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              />
              <div
                className="absolute inset-8 rounded-full yellow-glass-card"
                style={{ borderRadius: '9999px' }}
              />

              {/* Rotating Orbit Satellites (Full Labels — Zero Clipped Letters!) */}
              <div
                className="relative w-72 h-72 sm:w-88 sm:h-88 rounded-full transition-transform duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                style={{ transform: `rotate(${dialAngle}deg)` }}
              >
                {SUPERPOWER_FORMS.map((form, i) => {
                  const rad = ((i * 60 - 90) * Math.PI) / 180;
                  const rx = 50 + 42 * Math.cos(rad);
                  const ry = 50 + 42 * Math.sin(rad);
                  const selected = i === activeIdx;
                  const Icon = FORM_ICONS[i];
                  return (
                    <button
                      key={form.id}
                      type="button"
                      onClick={() => activateForm(i)}
                      style={{
                        left: `${rx}%`,
                        top: `${ry}%`,
                        transform: `translate(-50%, -50%) rotate(${-dialAngle}deg)`,
                      }}
                      className={`absolute px-3 py-2 rounded-2xl border flex items-center gap-1.5 text-[11px] font-bold transition-all cursor-pointer shadow-lg ${
                        selected
                          ? 'scale-115 bg-[#1C1406] text-[#FFD52E] border-[#FFFDF0] z-20'
                          : 'yellow-nav-pill text-[#1C1406] hover:scale-108 z-10'
                      }`}
                      aria-label={`Select ${form.category} — ${form.heroTitle}`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="whitespace-nowrap">
                        {form.category === 'AI & MACHINE LEARNING' ? 'AI & ML' : form.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Interactive 3D Three.js Morphing Polyhedron Core */}
              <div className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#FFFDF0]/55 backdrop-blur-md border border-white/80 shadow-[0_0_40px_rgba(245,183,0,0.45)] overflow-hidden">
                <SkillCore3D accentColor={activeForm.primaryColor} surging={isSurging} />
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Tilt Glass Form Dossier */}
          <div className="lg:col-span-7">
            <KineticReveal direction="right" delay={0.12}>
              <TiltGlassCard className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#1C1406] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD52E]">
                    {activeForm.transformationLine}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#B45309]">
                    {activeForm.guardianName}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-4xl sm:text-6xl text-[#1C1406] leading-none">
                  {activeForm.category} &mdash;{' '}
                  <span className="text-[#D97706]">{activeForm.heroTitle}</span>
                </h3>

                <p className="mt-3 text-base sm:text-lg font-semibold text-[#4A3B18] leading-relaxed">
                  {activeForm.tagline}
                </p>

                <div className="mt-6 pt-5 border-t border-[#D97706]/25">
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#78350F] mb-3">
                    Active Technical Stack
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {activeForm.skills.map((skill) => (
                      <span
                        key={`${activeForm.id}-${skill}`}
                        className="paper-note-card px-4 py-2 font-heading text-sm font-bold text-[#1C1406]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltGlassCard>
            </KineticReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
