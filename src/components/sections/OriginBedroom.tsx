import { useState } from 'react';
import { ORIGIN_OBJECTS, OriginObject, PROFILE_DATA } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import {
  KineticReveal,
  KineticScrubDrift,
  KineticWordDrop,
  ScrollCameraFrame,
} from '../fx/KineticText';
import { StoryActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface OriginBedroomProps {
  collected: boolean;
  onCollect: (id: string) => void;
}

export function OriginBedroom({ collected, onCollect }: OriginBedroomProps) {
  const [activeObjId, setActiveObjId] = useState<OriginObject['id']>('laptop');
  const activeIdx = ORIGIN_OBJECTS.findIndex((o) => o.id === activeObjId);
  const activeObj = ORIGIN_OBJECTS[activeIdx] ?? ORIGIN_OBJECTS[0];

  return (
    <section
      id="story"
      className="relative py-28 sm:py-36 px-5 sm:px-10 overflow-hidden sketch-grid-bg"
      style={{
        background: 'linear-gradient(180deg, #FFF8D6 0%, #FEF0B3 52%, #FFFBEB 100%)',
      }}
    >
      {/* Background Scrubbed Scene Typography */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-16 overflow-hidden z-0">
        <KineticScrubDrift direction={-1}>
          <div className="font-display text-[9rem] sm:text-[15rem] leading-none text-[#1C1406]/[0.04] whitespace-nowrap">
            SATARA TO NAVI MUMBAI
          </div>
        </KineticScrubDrift>
      </div>

      <StoryActors />

      <ScrollCameraFrame className="mx-auto max-w-[1440px] relative z-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1406]/20 pb-8 mb-14">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                CHAPTER 02 // SPATIAL CHRONICLE
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-8xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="MY JOURNEY & ROOTS" highlightLast />
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right text-xs font-bold text-[#4A3B18]">
              <div className="uppercase tracking-widest text-[#B45309]">Current Chapter</div>
              <div>{PROFILE_DATA.education.stage} &bull; {PROFILE_DATA.location}</div>
            </div>
            <CollectibleOrb
              id="shard-bedroom"
              label="Origin Golden Star Shard"
              collected={collected}
              onCollect={onCollect}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Spine Axis */}
          <div className="lg:col-span-4 relative pl-7 border-l-2 border-[#1C1406]/25 space-y-6">
            {ORIGIN_OBJECTS.map((obj, idx) => {
              const isActive = obj.id === activeObjId;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => {
                    soundEngine.play('pop', 0.45);
                    setActiveObjId(obj.id);
                  }}
                  className="group relative w-full text-left cursor-pointer focus:outline-none block"
                >
                  <span
                    className={`absolute -left-[35px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#1C1406] transition-all duration-300 ${
                      isActive ? 'bg-[#FFD52E] scale-135' : 'bg-[#FFFDF0] group-hover:bg-[#FDE68A]'
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={`font-display text-2xl sm:text-3xl transition-colors ${
                        isActive ? 'text-[#1C1406]' : 'text-[#4A3B18]/65 group-hover:text-[#1C1406]'
                      }`}
                    >
                      <span className="text-base font-heading font-extrabold text-[#D97706] mr-2.5">
                        0{idx + 1}
                      </span>
                      {obj.label}
                    </span>
                    <span
                      className={`h-[1.5px] flex-1 bg-[#1C1406] transition-all duration-300 origin-left ${
                        isActive ? 'scale-x-100 opacity-70' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309] mt-0.5">
                    {obj.badge.replace('ORIGIN // ', '')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Open Editorial Stage */}
          <div className="lg:col-span-8 lg:pl-8">
            <KineticReveal key={activeObj.id} immediate direction="up" delay={0.04}>
              <div className="flex items-center gap-4 mb-4">
                <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
                  NOTE 0{activeIdx + 1} // {activeObj.speaker.toUpperCase()}
                </span>
                <span className="h-[1px] flex-1 bg-[#1C1406]/20" />
              </div>

              <h3 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#1C1406] leading-[0.94]">
                {activeObj.headline}
              </h3>

              <p className="mt-6 text-lg sm:text-xl font-semibold text-[#4A3B18] leading-relaxed border-l-4 border-[#D97706] pl-5 max-w-3xl">
                {activeObj.story}
              </p>

              <div className="mt-6 text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#78350F]">
                {activeObj.highlights.join('   /   ')}
              </div>
            </KineticReveal>

            <div className="mt-12 pt-6 border-t border-[#1C1406]/25 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-[#B45309]">
                  Origin &amp; Base
                </div>
                <div className="font-extrabold text-[#1C1406] mt-1">
                  {PROFILE_DATA.hometown} &rarr; {PROFILE_DATA.location}
                </div>
              </div>

              <div className="sm:col-span-2">
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-[#B45309]">
                  Academic Track
                </div>
                <div className="font-extrabold text-[#1C1406] mt-1">
                  {PROFILE_DATA.education.degree} ({PROFILE_DATA.education.specialization}) &mdash;{' '}
                  {PROFILE_DATA.education.college}, Batch {PROFILE_DATA.education.batch}
                </div>
              </div>

              <div className="sm:col-span-3 pt-4 border-t border-[#1C1406]/10">
                <span className="text-[10px] font-black uppercase tracking-[0.22em] text-[#B45309] mr-3">
                  Interests:
                </span>
                <span className="font-bold text-[#4A3B18]">
                  {PROFILE_DATA.interests.join(' • ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollCameraFrame>
    </section>
  );
}
