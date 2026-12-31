import { ArrowDownRight, Play } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { Hero3DGlassStage } from '../fx/ThreeStages';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { HeroSkyActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface HeroPosterProps {
  onStartExploring: () => void;
  onReplayIntro: () => void;
}

export function HeroPoster({ onStartExploring, onReplayIntro }: HeroPosterProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden pt-24 pb-14 flex flex-col justify-between sketch-grid-bg"
      style={{
        background:
          'radial-gradient(circle at 72% 35%, #FFD52E 0%, #FDE68A 42%, #FEF3C7 74%, #FFFDF0 100%)',
      }}
    >
      {/* 3D Floating Golden Polyhedron & Sparks Directly in Open Poster Space */}
      <Hero3DGlassStage className="absolute inset-0 w-full h-full z-0 opacity-90" />
      <AmbientParticlesCanvas mode="sparks" className="absolute inset-0 w-full h-full opacity-40 z-0" />
      <HeroSkyActors />

      {/* TOP CINEMA POSTER LEDGER BAR */}
      <div className="relative z-20 mx-auto max-w-[1440px] w-full px-5 sm:px-10">
        <KineticReveal immediate direction="down" delay={0.05}>
          <div className="border-b border-[#1C1406]/25 pb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#78350F]">
            <span>{PROFILE_DATA.brand} &mdash; SERIES PREMIERE // NAVI MUMBAI, IN</span>
            <span className="text-[#1C1406]">{PROFILE_DATA.tagline}</span>
          </div>
        </KineticReveal>
      </div>

      {/* CENTER MONUMENTAL ASYMMETRIC POSTER TYPOGRAPHY */}
      <div className="relative z-20 mx-auto max-w-[1440px] w-full px-5 sm:px-10 my-auto py-8">
        <div className="relative">
          {/* Upper-Left Massive Title */}
          <h1 className="font-display text-[5.2rem] sm:text-[8.5rem] lg:text-[11.5rem] leading-[0.8] text-[#1C1406] gold-hero-shadow select-none">
            <KineticWordDrop text="SOHAM" immediate />
          </h1>

          {/* Offset & Staggered Right-Shifted Second Word */}
          <div className="sm:pl-[18%] lg:pl-[28%] -mt-2 sm:-mt-5">
            <div className="font-display text-[5.2rem] sm:text-[8.5rem] lg:text-[11.5rem] leading-[0.8] text-[#D97706] gold-hero-shadow select-none">
              <KineticWordDrop text="MAGAR" immediate />
            </div>
          </div>

          {/* Open Architectural Metadata & Actions Directly on Canvas (ZERO CARDS!) */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-[#1C1406]/20 pt-6">
            {/* Left Ledger: Roles + Quote */}
            <div className="lg:col-span-5">
              <KineticReveal immediate direction="left" delay={0.25}>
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
                <p className="mt-4 text-base sm:text-xl font-bold text-[#4A3B18] leading-snug italic">
                  &ldquo;{PROFILE_DATA.heroLine}&rdquo;
                </p>
              </KineticReveal>
            </div>

            {/* Center Spacer for Negative Space & 3D Prism */}
            <div className="hidden lg:block lg:col-span-2" />

            {/* Right Ledger: Personal Identity & Bare Typography CTAs */}
            <div className="lg:col-span-5 flex flex-col lg:items-end lg:text-right gap-5">
              <KineticReveal immediate direction="right" delay={0.3}>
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

              <KineticReveal immediate direction="up" delay={0.42}>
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

      {/* Bottom Edge Cue */}
      <div className="relative z-20 mx-auto max-w-[1440px] w-full px-5 sm:px-10 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#78350F]">
        <span>ISSUE 01 // ANIMATED PORTFOLIO</span>
        <span>SCROLL TO ENTER &darr;</span>
      </div>
    </section>
  );
}
