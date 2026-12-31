import { useState } from 'react';
import { Code2, Server, Database, BrainCircuit, Terminal, Wrench } from 'lucide-react';
import { SUPERPOWER_FORMS, SuperpowerForm } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import {
  KineticReveal,
  KineticScrubDrift,
  KineticWordDrop,
  ScrollCameraFrame,
} from '../fx/KineticText';
import { SkillCore3D } from '../fx/ThreeStages';
import { InteractiveTitleBuddy, SuperpowerActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface SuperpowersChamberProps {
  collected: boolean;
  onCollect: (id: string) => void;
}

const FORM_ICONS = [Code2, Server, Database, BrainCircuit, Terminal, Wrench];
const FORM_BUDDY: Record<SuperpowerForm['id'], { cameoId: string; note: string }> = {
  frontend: { cameoId: 'staryu', note: 'UI illusionist!' },
  backend: { cameoId: 'zapdos', note: 'API surge!' },
  database: { cameoId: 'bulbasaur', note: 'Schema vault!' },
  aiml: { cameoId: 'psyduck', note: 'Neural spark!' },
  programming: { cameoId: 'pidgeot', note: 'Clean algorithms!' },
  tools: { cameoId: 'jhatka', note: 'Inventor gear!' },
};

export function SuperpowersChamber({ collected, onCollect }: SuperpowersChamberProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isSurging, setIsSurging] = useState(false);

  const activeForm: SuperpowerForm = SUPERPOWER_FORMS[activeIdx];
  const dialAngle = -activeIdx * 60;
  const buddy = FORM_BUDDY[activeForm.id];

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
      className="relative py-28 sm:py-36 px-5 sm:px-10 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FDE68A 0%, #FACC15 48%, #FEF08A 100%)',
      }}
    >
      {/* Chapter 03 Distinct Environment: Futuristic Golden Transformation Arena */}
      <img
        loading="lazy"
        decoding="async"
        src="/assets/scenes/scene-transformation-arena.webp"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-18 mix-blend-multiply z-0"
      />

      <SuperpowerActors transformPulseKey={activeIdx} />

      {/* Giant Scroll-Scrubbed Watermark Display Typography in Open Sky */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden z-0"
        aria-hidden="true"
      >
        <KineticScrubDrift direction={1}>
          <div className="text-center font-display text-[7rem] sm:text-[13rem] lg:text-[18rem] leading-none text-[#1C1406]/[0.05] whitespace-nowrap">
            {activeForm.heroTitle}
          </div>
        </KineticScrubDrift>
      </div>

      <ScrollCameraFrame className="relative z-20 mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1406]/20 pb-8 mb-14">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#78350F]">
                CHAPTER 03 // ENVIRONMENT: TRANSFORMATION ARENA
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-8xl text-[#1C1406] leading-none">
              <KineticWordDrop text="SUPERPOWERS & STACK" highlightLast />
            </h2>
          </div>

          <CollectibleOrb
            id="shard-superpowers"
            label="Golden Core Star Shard"
            collected={collected}
            onCollect={onCollect}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: 3D Transformation Dial */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              <div
                className="absolute inset-4 rounded-full border-2 border-dashed border-[#78350F]/45"
                style={{
                  transform: `rotate(${-dialAngle * 0.5}deg)`,
                  transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              />
              <div className="absolute inset-10 rounded-full border border-[#1C1406]/20 bg-[#FFFDF0]/35 backdrop-blur-sm" />

              <div
                className="relative w-64 h-64 sm:w-88 sm:h-88 rounded-full transition-transform duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                style={{ transform: `rotate(${dialAngle}deg)` }}
              >
                {SUPERPOWER_FORMS.map((form, i) => {
                  const rad = ((i * 60 - 90) * Math.PI) / 180;
                  const rx = 50 + 39 * Math.cos(rad);
                  const ry = 50 + 39 * Math.sin(rad);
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
                      className={`absolute px-3 py-1.5 rounded-full border flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                        selected
                          ? 'scale-115 bg-[#1C1406] text-[#FFD52E] border-[#1C1406] shadow-xl z-20'
                          : 'bg-[#FFFDF0]/90 text-[#1C1406] border-[#1C1406]/30 hover:scale-105 z-10'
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

              <div className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-[#1C1406]/25 bg-[#FFFDF0]/50 backdrop-blur-md overflow-hidden shadow-[0_0_50px_rgba(245,183,0,0.55)]">
                <SkillCore3D accentColor={activeForm.primaryColor} surging={isSurging} />
              </div>
            </div>
          </div>

          {/* RIGHT: Unboxed Open Typography & Interactive Guardian Reaction */}
          <div className="lg:col-span-7 flex flex-col">
            <KineticReveal key={activeForm.id} immediate direction="right" delay={0.04}>
              <div className="flex items-center gap-4">
                <span className="ink-stamp bg-[#1C1406] text-[#FFD52E]">
                  {activeForm.transformationLine}
                </span>
                <span className="h-[1px] flex-1 bg-[#1C1406]/30" />
                <InteractiveTitleBuddy
                  active
                  cameoId={buddy.cameoId}
                  caption={buddy.note}
                  size={60}
                  side="left"
                />
              </div>

              <h3 className="mt-4 font-display text-5xl sm:text-7xl text-[#1C1406] leading-[0.88]">
                {activeForm.category}
                <span className="block text-[#B45309]">{activeForm.heroTitle}</span>
              </h3>

              <p className="mt-4 text-lg sm:text-xl font-bold text-[#4A3B18] max-w-2xl leading-relaxed">
                {activeForm.tagline}
              </p>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-5 border-t border-[#1C1406]/20 pt-6">
                {activeForm.skills.map((skill, idx) => (
                  <div
                    key={`${activeForm.id}-${skill}`}
                    className="border-b border-[#1C1406]/25 pb-2 flex items-baseline justify-between gap-2 group"
                  >
                    <span className="font-heading text-base sm:text-lg font-extrabold text-[#1C1406] group-hover:text-[#D97706] transition-colors">
                      {skill}
                    </span>
                    <span className="text-[10px] font-black text-[#B45309]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </KineticReveal>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-extrabold uppercase tracking-widest">
              {SUPERPOWER_FORMS.map((form, i) => (
                <button
                  key={form.id}
                  type="button"
                  onClick={() => activateForm(i)}
                  className={`pb-0.5 cursor-pointer transition-colors ${
                    i === activeIdx
                      ? 'text-[#1C1406] border-b-2 border-[#1C1406]'
                      : 'text-[#78350F]/65 hover:text-[#1C1406]'
                  }`}
                >
                  0{i + 1} {form.category === 'AI & MACHINE LEARNING' ? 'AI & ML' : form.category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </ScrollCameraFrame>
    </section>
  );
}
