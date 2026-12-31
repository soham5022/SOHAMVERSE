import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { subscribeScrollMetrics } from '../../utils/scrollState';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { Hero3DGlassStage } from '../fx/ThreeStages';
import {
  KineticLetterWave,
  KineticReveal,
  KineticScrubDrift,
  TypewriterSceneLine,
} from '../fx/KineticText';
import { HeroSkyActors, InteractiveTitleBuddy } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface HeroPosterProps {
  onStartExploring: () => void;
  onReplayIntro: () => void;
}

export function HeroPoster({
  onStartExploring,
  onReplayIntro,
}: HeroPosterProps) {
  const bgRef = useRef<HTMLImageElement>(null);
  const bokehRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  const [titleHovered, setTitleHovered] = useState(false);
  const [exploreHovered, setExploreHovered] = useState(false);
  const [introHovered, setIntroHovered] = useState(false);

  useEffect(() => {
    return subscribeScrollMetrics((_, heroRatio) => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${heroRatio * 42}px, 0) scale(${1.04 + heroRatio * 0.06})`;
      }
      if (bokehRef.current) {
        bokehRef.current.style.transform = `translate3d(0, ${heroRatio * -64}px, 0)`;
      }
      if (centerRef.current) {
        centerRef.current.style.transform = `translate3d(0, ${heroRatio * -22}px, 0) scale(${1 - heroRatio * 0.03})`;
      }
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden pt-24 pb-14 flex flex-col justify-between sketch-grid-bg"
      style={{
        background:
          'radial-gradient(circle at 72% 35%, #FFD52E 0%, #FDE68A 42%, #FEF3C7 74%, #FFFDF0 100%)',
      }}
    >
      {/* Chapter 01 Environment: Navi Mumbai Skyline & Cloud World */}
      <img
        ref={bgRef}
        src="/assets/scenes/scene-navi-mumbai-landscape.webp"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply z-0"
        style={{ transform: 'scale(1.04)' }}
      />

      {/* Giant Scroll-Scrubbed Scene Typography Behind Foreground */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-[44%] -translate-y-1/2 overflow-hidden z-0">
        <KineticScrubDrift direction={1}>
          <div className="font-display text-[11rem] sm:text-[18rem] lg:text-[24rem] leading-none text-[#1C1406]/[0.045] whitespace-nowrap text-center">
            SOHAMVERSE
          </div>
        </KineticScrubDrift>
      </div>

      {/* 3D Floating Golden Scene + 3D Typography + Scroll Camera */}
      <Hero3DGlassStage className="absolute inset-0 w-full h-full z-0 opacity-95" />

      <AmbientParticlesCanvas mode="sparks" className="absolute inset-0 w-full h-full opacity-35 z-0" />
      <HeroSkyActors />

      {/* Foreground Bokeh Depth Accent Layer */}
      <div
        ref={bokehRef}
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        aria-hidden="true"
      >
        <span className="absolute top-[22%] left-[8%] w-5 h-5 rounded-full bg-[#FFD52E]/45" />
        <span className="absolute bottom-[28%] right-[24%] w-7 h-7 rounded-full bg-[#EA580C]/25" />
      </div>

      {/* FULL-BLEED TOP CINEMA POSTER LEDGER BAR */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14">
        <KineticReveal immediate direction="down" delay={0.08}>
          <div className="border-b border-[#1C1406]/25 pb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#78350F]">
            <span>{PROFILE_DATA.brand} &mdash; CHAPTER 01: SKY WORLD // NAVI MUMBAI</span>
            <span className="text-[#1C1406]">{PROFILE_DATA.tagline}</span>
          </div>
        </KineticReveal>
      </div>

      {/* CENTER FULL-BLEED ASYMMETRIC POSTER TYPOGRAPHY */}
      <div ref={centerRef} className="relative z-20 w-full px-5 sm:px-10 lg:px-14 my-auto py-8">
        <div className="mx-auto max-w-[1600px]">
          <div
            onMouseEnter={() => setTitleHovered(true)}
            onMouseLeave={() => setTitleHovered(false)}
            className="inline-block"
          >
            <h1 className="font-display text-[5.2rem] sm:text-[8.8rem] lg:text-[12.2rem] leading-[0.8] text-[#1C1406] gold-hero-shadow select-none">
              <KineticLetterWave text="SOHAM" immediate />
            </h1>

            <div className="sm:pl-[18%] lg:pl-[26%] -mt-2 sm:-mt-5 flex items-end gap-3">
              <div className="font-display text-[5.2rem] sm:text-[8.8rem] lg:text-[12.2rem] leading-[0.8] text-[#D97706] gold-hero-shadow select-none">
                <KineticLetterWave text="MAGAR" immediate />
              </div>
              <div className="hidden sm:block pb-2">
                <InteractiveTitleBuddy
                  active={titleHovered}
                  cameoId="togepi"
                  caption="Welcome!"
                  size={68}
                />
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-[#1C1406]/20 pt-6">
            <div className="lg:col-span-5">
              <KineticReveal immediate direction="left" delay={0.32}>
                <ol className="divide-y divide-[#1C1406]/15 border-b border-[#1C1406]/15">
                  {PROFILE_DATA.roles.map((role, idx) => (
                    <li
                      key={role}
                      className="py-2 flex items-center justify-between text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#1C1406]"
                    >
                      <span className="text-[#B45309] mr-3">0{idx + 1}</span>
                      <span className="flex-1">{role}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-base sm:text-xl font-bold text-[#4A3B18] leading-snug italic min-h-[2.4rem]">
                  &ldquo;<TypewriterSceneLine text={PROFILE_DATA.heroLine} speedMs={50} startDelayMs={680} />&rdquo;
                </p>
              </KineticReveal>
            </div>

            <div className="hidden lg:block lg:col-span-2" />

            <div className="lg:col-span-5 flex flex-col lg:items-end lg:text-right gap-5">
              <KineticReveal immediate direction="right" delay={0.36}>
                <div className="space-y-1 text-xs sm:text-sm font-bold text-[#4A3B18]">
                  <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#B45309]">
                    IDENTITY // CREDENTIALS
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-[#1C1406]">
                    {PROFILE_DATA.fullName}
                  </div>
                  <div>
                    {PROFILE_DATA.education.degree} &bull; {PROFILE_DATA.education.specialization}
                  </div>
                  <div className="text-[#78350F]">
                    {PROFILE_DATA.education.college} ({PROFILE_DATA.education.batch}) &bull; Satara &rarr; Navi Mumbai
                  </div>
                </div>
              </KineticReveal>

              <KineticReveal immediate direction="up" delay={0.48}>
                <div className="flex flex-wrap items-center gap-6">
                  {/* Primary CTA with Butterfree perched on hover/focus */}
                  <div className="relative">
                    <div className="hidden sm:block absolute -top-12 -right-3 z-30">
                      <InteractiveTitleBuddy
                        active={exploreHovered}
                        cameoId="butterfree"
                        caption="Let's go!"
                        size={56}
                      />
                    </div>
                    <button
                      type="button"
                      onMouseEnter={() => setExploreHovered(true)}
                      onMouseLeave={() => setExploreHovered(false)}
                      onFocus={() => setExploreHovered(true)}
                      onBlur={() => setExploreHovered(false)}
                      onClick={() => {
                        soundEngine.play('whoosh', 0.55);
                        onStartExploring();
                      }}
                      className="editorial-action bg-[#1C1406] text-[#FFD52E] px-7 py-3.5 font-display text-2xl tracking-[0.08em] hover:bg-[#D97706] hover:text-[#1C1406]"
                    >
                      <span>START EXPLORING</span>
                      <ArrowDownRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Secondary CTA with Doraemon reaction */}
                  <div className="relative">
                    <div className="hidden sm:block absolute -top-12 left-0 z-30">
                      <InteractiveTitleBuddy
                        active={introHovered}
                        cameoId="doraemon"
                        caption="Roll intro!"
                        size={52}
                      />
                    </div>
                    <button
                      type="button"
                      onMouseEnter={() => setIntroHovered(true)}
                      onMouseLeave={() => setIntroHovered(false)}
                      onFocus={() => setIntroHovered(true)}
                      onBlur={() => setIntroHovered(false)}
                      onClick={() => {
                        soundEngine.play('channelClick', 0.5);
                        onReplayIntro();
                      }}
                      className="editorial-action font-display text-2xl tracking-[0.08em] text-[#1C1406] border-b-2 border-[#1C1406] pb-1 hover:text-[#D97706] hover:border-[#D97706]"
                    >
                      <Play className="w-4 h-4 fill-[#EA580C] text-[#EA580C]" />
                      <span>WATCH INTRO</span>
                    </button>
                  </div>
                </div>
              </KineticReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Bottom Cinema Cue */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78350F]">
        <span>ISSUE 01 // FULL-BLEED CINEMA</span>
        <span>SCROLL DOWN TO ENTER THE BEDROOM &darr;</span>
      </div>
    </section>
  );
}
