import { useState } from 'react';
import { ExternalLink, BookOpenCheck, Compass } from 'lucide-react';
import { PROJECT_EPISODES, ProjectEpisode } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
import { EpisodeOrb3D } from '../fx/ThreeStages';
import { AdventuresActors } from '../characters/CartoonSectionActors';
import { soundEngine } from '../../audio/soundEngine';

interface MultiverseMapProps {
  onOpenCaseStudy: (ep: ProjectEpisode) => void;
  collected: boolean;
  onCollect: (id: string) => void;
}

export function MultiverseMap({
  onOpenCaseStudy,
  collected,
  onCollect,
}: MultiverseMapProps) {
  const [selectedId, setSelectedId] = useState<string>(PROJECT_EPISODES[0].id);
  const activeEp = PROJECT_EPISODES.find((e) => e.id === selectedId) ?? PROJECT_EPISODES[0];

  return (
    <section
      id="adventures"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden sketch-grid-bg"
      style={{
        background: 'linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)',
      }}
    >
      <AdventuresActors />

      {/* Warm Sunlight Refraction Blob */}
      <div className="pointer-events-none absolute right-[15%] bottom-[22%] w-72 h-72 rounded-full bg-[#FFD52E]/40 blur-3xl z-10" />

      <div className="mx-auto max-w-7xl relative z-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                ACT IV // 3D EPISODE SHOWCASE
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="MY PROJECTS & EPISODES" highlightLast />
            </h2>
            <KineticReveal direction="up" delay={0.1}>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#4A3B18] max-w-2xl">
                Production platforms, real-time championship systems, graph prototypes, and bilingual community tools.
              </p>
            </KineticReveal>
          </div>

          <CollectibleOrb
            id="shard-multiverse"
            label="Projects Golden Star Shard"
            collected={collected}
            onCollect={onCollect}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Staggered Paper-Note Episode Deck */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {PROJECT_EPISODES.map((ep, idx) => {
              const active = ep.id === activeEp.id;
              return (
                <KineticReveal key={ep.id} direction="left" delay={idx * 0.06}>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('whoosh', 0.45);
                      setSelectedId(ep.id);
                    }}
                    className={`w-full rounded-2xl p-4 sm:p-5 text-left transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#1C1406] text-[#FFFDF0] shadow-[0_20px_42px_rgba(28,20,6,0.24)] scale-[1.02]'
                        : 'paper-note-card text-[#1C1406] hover:-translate-y-1'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-[0.22em] ${
                          active ? 'text-[#FFD52E]' : 'text-[#B45309]'
                        }`}
                      >
                        {ep.episodeNumber} &bull; {ep.subtitle}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
                          ep.status === 'Live'
                            ? 'bg-[#49DCAB] text-[#1C1406]'
                            : ep.status === 'Prototype'
                            ? 'bg-[#FFD52E] text-[#1C1406]'
                            : 'bg-[#EA580C] text-[#FFFDF0]'
                        }`}
                      >
                        {ep.status}
                      </span>
                    </div>
                    <div className="font-display text-2xl sm:text-3xl mt-1 leading-tight">
                      {ep.title}
                    </div>
                    <p
                      className={`text-xs font-semibold mt-1 line-clamp-2 ${
                        active ? 'text-[#FEF3C7]/85' : 'text-[#4A3B18]'
                      }`}
                    >
                      {ep.shortIntro}
                    </p>
                  </button>
                </KineticReveal>
              );
            })}
          </div>

          {/* RIGHT: 3D Tilt Glass + 3D Rotating Three.js Artifact Spotlight */}
          <div className="lg:col-span-7">
            <KineticReveal direction="right" delay={0.12}>
              <TiltGlassCard className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D97706]/20 pb-4">
                  <div className="flex items-center gap-3">
                    <EpisodeOrb3D color={activeEp.islandColor} />
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B45309]">
                        {activeEp.episodeNumber} // {activeEp.subtitle}
                      </span>
                      <h3 className="mt-1 font-display text-4xl sm:text-5xl text-[#1C1406] leading-none">
                        {activeEp.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-black uppercase ${
                      activeEp.status === 'Live'
                        ? 'bg-[#49DCAB] text-[#1C1406]'
                        : activeEp.status === 'Prototype'
                        ? 'bg-[#FFD52E] text-[#1C1406]'
                        : 'bg-[#EA580C] text-[#FFFDF0]'
                    }`}
                  >
                    {activeEp.status}
                  </span>
                </div>

                <p className="mt-5 text-base sm:text-lg font-bold text-[#1C1406] leading-relaxed">
                  {activeEp.shortIntro}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="paper-note-card p-4">
                    <div className="text-[11px] font-black uppercase tracking-widest text-[#EA580C]">
                      Challenge
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#4A3B18] leading-relaxed">
                      {activeEp.problemStatement}
                    </p>
                  </div>

                  <div className="paper-note-card p-4">
                    <div className="text-[11px] font-black uppercase tracking-widest text-[#B45309]">
                      Solution
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#4A3B18] leading-relaxed">
                      {activeEp.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-[11px] font-black uppercase tracking-widest text-[#78350F] mb-2">
                    Key Features
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeEp.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-lg border border-[#D97706]/30 bg-[#FFFDF0]/90 px-3 py-1 text-xs font-extrabold text-[#1C1406]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="text-[11px] font-black uppercase tracking-widest text-[#78350F] mb-2">
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeEp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#1C1406] px-2.5 py-1 text-[11px] font-bold text-[#FFD52E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D97706]/20 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('pageTurn', 0.5);
                      onOpenCaseStudy(activeEp);
                    }}
                    className="yellow-btn flex items-center gap-2 rounded-xl bg-[#FFD52E] px-5 py-2.5 font-display text-2xl tracking-wider text-[#1C1406]"
                  >
                    <BookOpenCheck className="w-5 h-5" />
                    <span>READ FULL CASE STUDY</span>
                  </button>

                  {activeEp.liveUrl ? (
                    <a
                      href={activeEp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yellow-btn flex items-center gap-1.5 rounded-xl bg-[#1C1406] px-4 py-2.5 text-xs font-bold text-[#FFFDF0]"
                    >
                      <span>LIVE DEPLOYMENT</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#FFD52E]" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78350F]">
                      <Compass className="w-4 h-4" />
                      <span>{activeEp.githubNote}</span>
                    </span>
                  )}
                </div>
              </TiltGlassCard>
            </KineticReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
