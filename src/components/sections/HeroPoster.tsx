import { Play, Compass, Sparkles, ArrowUpRight, Code2, Cpu, Layers } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { Hero3DGlassStage } from '../fx/ThreeStages';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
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
      className="relative min-h-[100dvh] w-full overflow-hidden pt-32 pb-20 flex items-center sketch-grid-bg"
      style={{
        background:
          'radial-gradient(circle at 76% 30%, #FFD52E 0%, #FDE68A 40%, #FEF3C7 72%, #FFFDF0 100%)',
      }}
    >
      {/* Floating Three.js 3D Prisms & Orbiting Gold Ring */}
      <Hero3DGlassStage className="absolute inset-0 w-full h-full z-0 opacity-85" />
      <AmbientParticlesCanvas mode="sparks" className="absolute inset-0 w-full h-full opacity-45 z-0" />

      {/* Section-scoped Sky Cartoon Actors (Doraemon Copter, Moltres, Ash) */}
      <HeroSkyActors />

      {/* Blurred Sunlight Depth Orbs behind Glass Cards for genuine Glassmorphism refraction */}
      <div
        className="pointer-events-none absolute right-[12%] top-[24%] w-72 h-72 rounded-full bg-[#F59E0B]/35 blur-3xl z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[28%] bottom-[16%] w-56 h-56 rounded-full bg-[#EA580C]/25 blur-3xl z-10"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto max-w-7xl w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* LEFT: Kinetic Masked Typography & Staggered Drop-In */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <KineticReveal immediate direction="down" delay={0.05}>
            <div className="inline-flex items-center gap-2 rounded-full yellow-nav-pill px-4 py-1.5 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="font-heading text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#78350F]">
                {PROFILE_DATA.brand} &bull; {PROFILE_DATA.tagline}
              </span>
            </div>
          </KineticReveal>

          <h1 className="font-display text-[4.4rem] sm:text-[6.2rem] lg:text-[7.5rem] leading-[0.86] text-[#1C1406] gold-hero-shadow select-none">
            <KineticWordDrop text="SOHAM MAGAR" highlightLast immediate />
          </h1>

          <KineticReveal immediate direction="left" delay={0.28}>
            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE_DATA.roles.map((role, idx) => (
                <span
                  key={role}
                  className={`rounded-full px-4 py-1.5 font-heading text-xs sm:text-sm font-bold border ${
                    idx === 0
                      ? 'bg-[#FFD52E] border-[#B45309]/40 text-[#1C1406]'
                      : idx === 1
                      ? 'bg-[#1C1406] border-[#1C1406] text-[#FFFDF0]'
                      : 'yellow-nav-pill text-[#78350F]'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
          </KineticReveal>

          <KineticReveal immediate direction="up" delay={0.38}>
            <p className="mt-6 max-w-xl text-lg sm:text-2xl font-bold text-[#4A3B18] leading-relaxed border-l-4 border-[#F59E0B] pl-4">
              &ldquo;{PROFILE_DATA.heroLine}&rdquo;
            </p>
          </KineticReveal>

          <KineticReveal immediate direction="up" delay={0.48}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('whoosh', 0.55);
                  onStartExploring();
                }}
                className="yellow-btn flex items-center gap-2.5 rounded-2xl bg-[#1C1406] px-7 py-3.5 font-display text-2xl tracking-wider text-[#FFD52E]"
              >
                <Compass className="w-5 h-5" />
                <span>START EXPLORING</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.play('channelClick', 0.5);
                  onReplayIntro();
                }}
                className="yellow-btn yellow-nav-pill flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-xl tracking-wider text-[#1C1406]"
              >
                <Play className="w-4 h-4 fill-[#EA580C] text-[#EA580C]" />
                <span>WATCH INTRO</span>
              </button>
            </div>
          </KineticReveal>
        </div>

        {/* RIGHT: Asymmetric Bento Glassmorphism 3D Tilt Stack */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <KineticReveal immediate direction="right" delay={0.22}>
            <TiltGlassCard className="p-6">
              <div className="flex items-center justify-between border-b border-[#D97706]/20 pb-3 mb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#B45309]">
                    CREATOR DOSSIER // LIVE
                  </span>
                  <h2 className="font-display text-3xl text-[#1C1406] leading-none mt-1">
                    {PROFILE_DATA.fullName}
                  </h2>
                </div>
                <span className="rounded-full bg-[#FFD52E] border border-[#B45309]/40 px-3 py-1 text-[11px] font-black text-[#1C1406]">
                  2024–2028
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FFD52E] flex items-center justify-center shrink-0">
                  <Code2 className="w-5 h-5 text-[#1C1406]" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#1C1406]">Full-Stack Systems</div>
                  <div className="text-xs font-semibold text-[#78350F] mt-0.5">
                    Next.js, React, TypeScript, Node.js, Supabase &amp; PostgreSQL production platforms.
                  </div>
                </div>
              </div>
            </TiltGlassCard>
          </KineticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <KineticReveal immediate direction="up" delay={0.34}>
              <TiltGlassCard className="p-4 h-full">
                <Cpu className="w-5 h-5 text-[#EA580C] mb-2" />
                <div className="text-xs font-extrabold text-[#1C1406]">AI &amp; ML Engineering</div>
                <div className="text-[11px] font-semibold text-[#78350F] mt-1">
                  LTCE &bull; {PROFILE_DATA.education.stage}
                </div>
              </TiltGlassCard>
            </KineticReveal>

            <KineticReveal immediate direction="up" delay={0.44}>
              <TiltGlassCard
                className="p-4 h-full"
                onClick={() => {
                  soundEngine.play('pop', 0.45);
                  document.getElementById('adventures')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <Layers className="w-5 h-5 text-[#B45309]" />
                  <ArrowUpRight className="w-4 h-4 text-[#1C1406]" />
                </div>
                <div className="text-xs font-extrabold text-[#1C1406]">5 Live Worlds</div>
                <div className="text-[11px] font-semibold text-[#78350F] mt-1">
                  Satara roots &rarr; Navi Mumbai
                </div>
              </TiltGlassCard>
            </KineticReveal>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 inset-x-0 z-20 flex justify-center pointer-events-none">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#78350F]">
          Scroll Through the Storyboard &darr;
        </span>
      </div>
    </section>
  );
}
