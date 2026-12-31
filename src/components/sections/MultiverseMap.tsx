import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECT_EPISODES, ProjectEpisode } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { EpisodeOrb3D } from '../fx/ThreeStages';
import { AdventuresActors } from '../characters/CartoonSectionActors';
import { SankalpAcademyBackdrop } from './BespokeBackdrops';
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
  const openEpisode = (ep: ProjectEpisode) => {
    soundEngine.play('pageTurn', 0.5);
    onOpenCaseStudy(ep);
  };

  return (
    <section
      id="adventures"
      className="relative py-28 sm:py-36 px-5 sm:px-10 overflow-hidden sketch-grid-bg"
      style={{
        background: 'linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)',
      }}
    >
      <AdventuresActors />

      <div className="mx-auto max-w-[1440px] relative z-20">
        {/* Masthead */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1406]/20 pb-8 mb-20">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                CHAPTER 04 // SELECTED WORKS
              </span>
            </KineticReveal>
            <h2 className="mt-2 font-display text-5xl sm:text-8xl text-[#1C1406] gold-hero-shadow leading-none">
              <KineticWordDrop text="PROJECTS & EPISODES" highlightLast />
            </h2>
          </div>

          <CollectibleOrb
            id="shard-multiverse"
            label="Projects Golden Star Shard"
            collected={collected}
            onCollect={onCollect}
          />
        </div>

        {/* INDIVIDUALLY COMPOSED PROJECT SHOWCASES (Alternating Spatial Compositions, ZERO Card Grid!) */}
        <div className="space-y-28 sm:space-y-36">
          {PROJECT_EPISODES.map((ep, idx) => {
            const isReversed = idx % 2 === 1;
            const isBlueprint = idx === 2; // TraceNet special horizontal dark-ink showcase

            if (isBlueprint) {
              return (
                <article
                  key={ep.id}
                  className="relative border-y-2 border-[#1C1406] py-12 sm:py-16 bg-[#1C1406] text-[#FFFDF0] -mx-5 sm:-mx-10 px-5 sm:px-10 overflow-hidden"
                >
                  <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7">
                      <KineticReveal direction="left">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="font-display text-4xl text-[#FFD52E]">03</span>
                          <span className="border border-[#FFD52E] px-3 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD52E]">
                            {ep.status} &bull; SMART INDIA HACKATHON
                          </span>
                        </div>
                        <h3 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#FFFDF0] leading-none">
                          {ep.title}
                        </h3>
                        <p className="mt-4 text-lg font-semibold text-[#FEF3C7]/90 max-w-2xl">
                          {ep.shortIntro}
                        </p>

                        {/* Connected Graph Feature Nodes */}
                        <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                          {ep.features.map((f, fIdx) => (
                            <span key={f} className="flex items-center gap-3">
                              <span>{f}</span>
                              {fIdx < ep.features.length - 1 && (
                                <span className="text-[#FFD52E]">&rarr;</span>
                              )}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-6">
                          <button
                            type="button"
                            onClick={() => openEpisode(ep)}
                            className="editorial-action bg-[#FFD52E] text-[#1C1406] px-6 py-3 font-display text-2xl tracking-wider"
                          >
                            <span>INSPECT PROTOTYPE CASE STUDY</span>
                            <ArrowUpRight className="w-5 h-5" />
                          </button>
                          <span className="text-xs font-bold tracking-widest text-[#FDE68A]/75">
                            {ep.stack.join(' / ')}
                          </span>
                        </div>
                      </KineticReveal>
                    </div>

                    <div className="lg:col-span-5 relative">
                      <KineticReveal direction="right">
                        <div className="relative border border-[#FFD52E]/40 overflow-hidden aspect-[16/10]">
                          <img
                            src={ep.environmentImage}
                            alt={`${ep.title} environment`}
                            className="w-full h-full object-cover opacity-90"
                          />
                        </div>
                      </KineticReveal>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={ep.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Visual Plate Column (Alternates Left / Right!) */}
                <div
                  className={`lg:col-span-6 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <KineticReveal direction={isReversed ? 'right' : 'left'}>
                    <div className="relative">
                      {/* Oversized Background Episode Numeral */}
                      <span
                        className={`pointer-events-none select-none font-display text-[8rem] sm:text-[11rem] leading-none text-[#1C1406]/10 absolute -top-14 ${
                          isReversed ? '-right-2' : '-left-2'
                        } z-0`}
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>

                      {/* Raw Architectural Image Plate (No generic rounded card shadow) */}
                      <div
                        onClick={() => openEpisode(ep)}
                        className="relative z-10 border-2 border-[#1C1406] overflow-hidden aspect-[16/10] bg-[#1C1406] cursor-pointer group"
                      >
                        {ep.environmentImage === 'bespoke:sankalp' ? (
                          <SankalpAcademyBackdrop className="group-hover:scale-105 transition-transform duration-700" />
                        ) : (
                          <img
                            src={ep.environmentImage}
                            alt={`${ep.title} illustrated environment`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        )}
                      </div>

                      {/* Overlapping 3D Interactive Artifact */}
                      <div
                        className={`hidden sm:block absolute -bottom-10 ${
                          isReversed ? '-left-8' : '-right-8'
                        } z-20`}
                      >
                        <EpisodeOrb3D color={ep.islandColor} />
                      </div>
                    </div>
                  </KineticReveal>
                </div>

                {/* Editorial Spec Column (Lives Directly on Golden Canvas!) */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <KineticReveal direction={isReversed ? 'left' : 'right'} delay={0.08}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
                        {ep.episodeNumber} &bull; {ep.status}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#1C1406]/25" />
                      <span className="text-xs font-extrabold uppercase tracking-widest text-[#B45309]">
                        {ep.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display text-5xl sm:text-7xl text-[#1C1406] leading-[0.88]">
                      {ep.title}
                    </h3>

                    <p className="mt-4 text-lg font-bold text-[#4A3B18] leading-relaxed">
                      {ep.shortIntro}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#1C1406]/20 pt-4 text-xs sm:text-sm">
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#EA580C]">
                          Problem
                        </div>
                        <p className="mt-1 font-semibold text-[#4A3B18] leading-relaxed">
                          {ep.problemStatement}
                        </p>
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#B45309]">
                          Solution
                        </div>
                        <p className="mt-1 font-semibold text-[#4A3B18] leading-relaxed">
                          {ep.solution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 text-xs font-black uppercase tracking-[0.14em] text-[#1C1406]">
                      {ep.features.join('  /  ')}
                    </div>

                    <div className="mt-3 text-xs font-bold text-[#78350F]">
                      Stack: {ep.stack.join(' • ')}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => openEpisode(ep)}
                        className="editorial-action bg-[#1C1406] text-[#FFD52E] px-6 py-3 font-display text-2xl tracking-wider hover:bg-[#D97706] hover:text-[#1C1406]"
                      >
                        <span>CASE STUDY</span>
                        <ArrowUpRight className="w-5 h-5" />
                      </button>

                      {ep.liveUrl ? (
                        <a
                          href={ep.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-action font-display text-2xl tracking-wider text-[#1C1406] border-b-2 border-[#1C1406] pb-0.5 hover:text-[#D97706] hover:border-[#D97706]"
                        >
                          <span>VISIT LIVE</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="text-xs font-bold uppercase tracking-widest text-[#78350F]">
                          {ep.githubNote}
                        </span>
                      )}
                    </div>
                  </KineticReveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
