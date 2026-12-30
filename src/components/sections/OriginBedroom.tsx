import { useState } from 'react';
import { Laptop, BookOpen, Camera, Backpack, Bot, NotebookPen, MapPin, GraduationCap } from 'lucide-react';
import { ORIGIN_OBJECTS, OriginObject, PROFILE_DATA } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
import { StoryActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface OriginBedroomProps {
  collected: boolean;
  onCollect: (id: string) => void;
}

const OBJECT_ICON: Record<OriginObject['id'], typeof Laptop> = {
  laptop: Laptop,
  books: BookOpen,
  camera: Camera,
  backpack: Backpack,
  robot: Bot,
  notebook: NotebookPen,
};

export function OriginBedroom({ collected, onCollect }: OriginBedroomProps) {
  const [activeObjId, setActiveObjId] = useState<OriginObject['id']>('laptop');
  const activeObj = ORIGIN_OBJECTS.find((o) => o.id === activeObjId) ?? ORIGIN_OBJECTS[0];

  return (
    <section
      id="story"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden sketch-grid-bg"
      style={{
        background: 'linear-gradient(180deg, #FFF8D6 0%, #FEF0B3 52%, #FFFBEB 100%)',
      }}
    >
      {/* Section-scoped Story Cartoon Actors (Shinchan Peeking, Chhota Bheem Leaping) */}
      <StoryActors />

      {/* Warm Blurred Light Orbs behind Glass Cards */}
      <div className="pointer-events-none absolute left-[18%] top-[28%] w-72 h-72 rounded-full bg-[#FFD52E]/35 blur-3xl z-10" />

      <div className="mx-auto max-w-7xl relative z-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                ACT II // SCRAPBOOK ORIGIN STORY
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="MY JOURNEY & ROOTS" highlightLast />
            </h2>
            <KineticReveal direction="up" delay={0.12}>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#4A3B18] max-w-2xl">
                Pinned sketchbook notes and glass fragments capturing how curiosity grew into engineering.
              </p>
            </KineticReveal>
          </div>

          <KineticReveal direction="right" delay={0.15}>
            <div className="flex items-center gap-3">
              <CollectibleOrb
                id="shard-bedroom"
                label="Origin Golden Star Shard"
                collected={collected}
                onCollect={onCollect}
              />
              <div className="yellow-nav-pill rounded-2xl px-4 py-2 text-xs font-bold text-[#4A3B18]">
                <div className="flex items-center gap-1.5 text-[#1C1406]">
                  <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{PROFILE_DATA.location}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5 text-[#78350F]">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{PROFILE_DATA.education.stage}</span>
                </div>
              </div>
            </div>
          </KineticReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Tilted Paper-Note Storyboard Index */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {ORIGIN_OBJECTS.map((obj, idx) => {
              const Icon = OBJECT_ICON[obj.id];
              const active = obj.id === activeObjId;
              const tiltAngle = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
              return (
                <KineticReveal key={obj.id} direction="left" delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('pop', 0.45);
                      setActiveObjId(obj.id);
                    }}
                    className={`w-full rounded-2xl p-4 text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#1C1406] text-[#FFFDF0] shadow-[0_18px_36px_rgba(28,20,6,0.22)] rotate-0 scale-[1.02]'
                        : `paper-note-card text-[#1C1406] ${tiltAngle} hover:rotate-0 hover:-translate-y-1`
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#FFD52E] text-[#1C1406]' : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div
                        className={`text-[10px] font-extrabold uppercase tracking-widest ${
                          active ? 'text-[#FFD52E]' : 'text-[#B45309]'
                        }`}
                      >
                        {obj.badge}
                      </div>
                      <div className="font-heading text-base font-bold mt-0.5">{obj.label}</div>
                    </div>
                  </button>
                </KineticReveal>
              );
            })}
          </div>

          {/* RIGHT: Interactive 3D Tilt Glass Story Spotlight */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <KineticReveal direction="right" delay={0.1}>
              <TiltGlassCard className="p-7 sm:p-9">
                <span className="inline-block rounded-full bg-[#FFD52E] border border-[#B45309]/40 px-3.5 py-0.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#1C1406]">
                  {activeObj.badge}
                </span>

                <h3 className="mt-4 font-display text-4xl sm:text-5xl text-[#1C1406] leading-tight">
                  {activeObj.headline}
                </h3>

                <p className="mt-4 text-base sm:text-lg font-semibold text-[#4A3B18] leading-relaxed">
                  {activeObj.story}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeObj.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-[#D97706]/30 bg-[#FFFDF0]/90 px-3.5 py-1.5 text-xs font-extrabold text-[#78350F]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltGlassCard>
            </KineticReveal>

            <KineticReveal direction="up" delay={0.18}>
              <TiltGlassCard variant="paper" className="p-6 sm:p-7 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#1C1406]">
                  <div>
                    <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                      Full Name
                    </span>
                    <span className="font-extrabold text-base">{PROFILE_DATA.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                      Hometown &rarr; Base
                    </span>
                    <span className="font-extrabold text-base">
                      {PROFILE_DATA.hometown} &rarr; Navi Mumbai
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                      Education
                    </span>
                    <span className="font-bold text-[#4A3B18]">
                      {PROFILE_DATA.education.degree} ({PROFILE_DATA.education.specialization}) &mdash;{' '}
                      {PROFILE_DATA.education.college} ({PROFILE_DATA.education.batch})
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D97706]/20">
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#B45309] mb-2">
                    Interests &amp; Explorations
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE_DATA.interests.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-[#FEF3C7] border border-[#D97706]/25 px-2.5 py-1 text-[11px] font-bold text-[#4A3B18]"
                      >
                        {item}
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
