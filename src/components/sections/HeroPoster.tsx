import { ArrowDownRight, Play } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { Hero3DGlassStage } from '../fx/ThreeStages';
import {
  KineticLetterWave,
  KineticReveal,
  KineticScrubDrift,
  TypewriterSceneLine,
} from '../fx/KineticText';
import { HeroSkyActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface HeroPosterProps {
  onStartExploring: () => void;
  onReplayIntro: () => void;
  scrollProgress: number;
}

export function HeroPoster({
  onStartExploring,
  onReplayIntro,
  scrollProgress,
}: HeroPosterProps) {
  // Hero scroll ratio (0 at top -> 1 by end of hero viewport)
  const heroScrollRatio = Math.min(1, scrollProgress * 4.5);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden pt-24 pb-14 flex flex-col justify-between sketch-grid-bg"
      style={{
        background:
          'radial-gradient(circle at 72% 35%, #FFD52E 0%, #FDE68A 42%, #FEF3C7 74%, #FFFDF0 100%)',
      }}
    >
      {/* Full-Bleed Atmospheric Landscape Backdrop with Optical Depth-of-Field Softness */}
      <img
        src="/assets/scenes/scene-navi-mumbai-landscape.webp"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-18 mix-blend-multiply blur-[2.5px] scale-105 z-0"
        style={{
          transform: `translate3d(0, ${heroScrollRatio * 48}px, 0) scale(${1.05 + heroScrollRatio * 0.08})`,
        }}
      />

      {/* Giant Scroll-Scrubbed Scene Typography Behind Foreground */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-[44%] -translate-y-1/2 overflow-hidden z-0">
        <KineticScrubDrift direction={1}>
          <div className="font-display text-[11rem] sm:text-[18rem] lg:text-[24rem] leading-none text-[#1C1406]/[0.045] whitespace-nowrap text-center">
            SOHAMVERSE
          </div>
        </KineticScrubDrift>
      </div>

      {/* 3D Floating Golden Scene + 3D Typography ("DREAM", "CREATE", "ENGINEER") + Scroll Camera */}
      <Hero3DGlassStage scrollRatio={heroScrollRatio} className="absolute inset-0 w-full h-full z-0 opacity-95" />

      <AmbientParticlesCanvas mode="sparks" className="absolute inset-0 w-full h-full opacity-45 z-0" />
      <HeroSkyActors />

      {/* Foreground Bokeh Lens Dust (DoF foreground blur layer moving slightly faster) */}
      <div
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        style={{ transform: `translate3d(0, ${heroScrollRatio * -90}px, 0)` }}
        aria-hidden="true"
      >
        <span className="absolute top-[22%] left-[8%] w-5 h-5 rounded-full bg-[#FFD52E]/55 blur-[4px]" />
        <span className="absolute bottom-[28%] right-[24%] w-7 h-7 rounded-full bg-[#EA580C]/35 blur-[6px]" />
      </div>

      {/* FULL-BLEED TOP CINEMA POSTER LEDGER BAR */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14">
        <KineticReveal immediate direction="down" delay={0.05}>
          <div className="border-b border-[#1C1406]/25 pb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#78350F]">
            <span>{PROFILE_DATA.brand} &mdash; SERIES PREMIERE // NAVI MUMBAI, IN</span>
            <span className="text-[#1C1406]">{PROFILE_DATA.tagline}</span>
          </div>
        </KineticReveal>
      </div>

      {/* CENTER FULL-BLEED ASYMMETRIC POSTER TYPOGRAPHY */}
      <div
        className="relative z-20 w-full px-5 sm:px-10 lg:px-14 my-auto py-8 transition-transform duration-75"
        style={{
          transform: `translate3d(0, ${heroScrollRatio * -28}px, 0) scale(${1 - heroScrollRatio * 0.04})`,
        }}
      >
        <div className="mx-auto max-w-[1600px]">
          <h1 className="font-display text-[5.2rem] sm:text-[8.8rem] lg:text-[12.2rem] leading-[0.8] text-[#1C1406] gold-hero-shadow select-none">
            <KineticLetterWave text="SOHAM" immediate />
          </h1>

          <div className="sm:pl-[18%] lg:pl-[26%] -mt-2 sm:-mt-5">
            <div className="font-display text-[5.2rem] sm:text-[8.8rem] lg:text-[12.2rem] leading-[0.8] text-[#D97706] gold-hero-shadow select-none">
              <KineticLetterWave text="MAGAR" immediate />
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-[#1C1406]/20 pt-6">
            <div className="lg:col-span-5">
              <KineticReveal immediate direction="left" delay={0.28}>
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
                  &ldquo;<TypewriterSceneLine text={PROFILE_DATA.heroLine} startDelayMs={500} />&rdquo;
                </p>
              </KineticReveal>
            </div>

            <div className="hidden lg:block lg:col-span-2" />

            <div className="lg:col-span-5 flex flex-col lg:items-end lg:text-right gap-5">
              <KineticReveal immediate direction="right" delay={0.32}>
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

              <KineticReveal immediate direction="up" delay={0.44}>
                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('whoosh', 0.55);
                      onStartExploring();
                    }}
                    className="editorial-action bg-[#1C1406] text-[#FFD52E] px-7 py-3.5 font-display text-2xl tracking-[0.08em] hover:bg-[#D97706] hover:text-[#1C1406]"
                  >
                    <span>START EXPLORING</span>
                    <ArrowDownRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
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
              </KineticReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Bottom Cinema Cue */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78350F]">
        <span>ISSUE 01 // FULL-BLEED CINEMA</span>
        <span>SCROLL CAMERA ACTIVE &darr;</span>
      </div>
    </section>
  );
}
