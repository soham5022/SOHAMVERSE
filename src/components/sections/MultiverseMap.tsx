import { useState } from 'react';
import { ExternalLink, ArrowUpRight, Compass } from 'lucide-react';
import { PROJECT_EPISODES, ProjectEpisode } from '../../data/portfolioData';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import {
  KineticReveal,
  KineticScrubDrift,
  KineticWordDrop,
  ScrollCameraFrame,
} from '../fx/KineticText';
import { AdventuresActors, InteractiveTitleBuddy } from '../characters/CartoonSectionActors';
import { SankalpAcademyBackdrop } from './BespokeBackdrops';
import { soundEngine } from '../../audio/soundEngine';
import { scrollToElementId } from '../../utils/scrollState';

interface MultiverseMapProps {
  onOpenCaseStudy: (ep: ProjectEpisode) => void;
  collected: boolean;
  onCollect: (id: string) => void;
}

const EPISODE_BUDDIES: Record<
  string,
  { cameoId?: string; sheetSrc?: string; titleNote: string; btnNote: string }
> = {
  credlook: {
    cameoId: 'doraemon',
    titleNote: 'Gadget reports!',
    btnNote: 'Open case!',
  },
  sportxtreme: {
    sheetSrc: '/assets/sprites-v2/bheem_jump_sheet.webp',
    titleNote: '14 sports live!',
    btnNote: 'Enter arena!',
  },
  tracenet: {
    cameoId: 'chingum',
    titleNote: 'Inspect clues!',
    btnNote: 'Trace graph!',
  },
  padayatra: {
    cameoId: 'chutki',
    titleNote: 'Marathi & English!',
    btnNote: 'Visit portal!',
  },
  sankalp: {
    cameoId: 'bulbasaur',
    titleNote: 'Growing daily!',
    btnNote: 'View plan!',
  },
};

function ProjectEpisodeShowcase({
  ep,
  idx,
  onOpen,
}: {
  ep: ProjectEpisode;
  idx: number;
  onOpen: (ep: ProjectEpisode) => void;
}) {
  const [titleHover, setTitleHover] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);

  const buddy = EPISODE_BUDDIES[ep.id] ?? { cameoId: 'eevee', titleNote: 'Look!', btnNote: 'Explore!' };
  const isReversed = idx % 2 === 1;
  const isDarkEpisode = ep.id === 'tracenet';

  if (isDarkEpisode) {
    return (
      <article
        id={`project-${ep.id}`}
        className="relative border-y-2 border-[#1C1406] py-14 sm:py-20 bg-[#1C1406] text-[#FFFDF0] -mx-5 sm:-mx-10 px-5 sm:px-10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative">
            <KineticReveal direction="left">
              <div
                onClick={() => onOpen(ep)}
                className="relative border-2 border-[#FFD52E]/50 overflow-hidden aspect-[16/10] cursor-pointer group shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={ep.environmentImage}
                  alt={`${ep.title} nocturnal detective city`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-[#1C1406]/90 border border-[#FFD52E]/45 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD52E]">
                  {ep.subtitle} &bull; SMART INDIA HACKATHON
                </div>
              </div>
            </KineticReveal>
          </div>

          <div className="lg:col-span-5">
            <KineticReveal direction="right" delay={0.08}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display text-4xl text-[#FFD52E]">0{idx + 1}</span>
                <span className="border border-[#FFD52E] px-3 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD52E]">
                  {ep.status} &bull; TEAM TRACEX
                </span>
              </div>

              <div
                onMouseEnter={() => setTitleHover(true)}
                onMouseLeave={() => setTitleHover(false)}
                onClick={() => setTitleHover((v) => !v)}
                className="inline-flex items-end gap-3 cursor-pointer"
              >
                <h3 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#FFFDF0] leading-none hover:text-[#FFD52E] transition-colors">
                  {ep.title}
                </h3>
                <InteractiveTitleBuddy
                  active={titleHover}
                  cameoId="gastly"
                  caption={buddy.titleNote}
                  size={64}
                />
              </div>

              <p className="mt-4 text-lg font-semibold text-[#FEF3C7]/90 leading-relaxed">
                {ep.shortIntro}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#FFD52E]/25 pt-4 text-xs sm:text-sm text-[#FEF3C7]/85">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD52E]">
                    Challenge
                  </div>
                  <p className="mt-1 leading-relaxed">{ep.problemStatement}</p>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#49DCAB]">
                    Approach
                  </div>
                  <p className="mt-1 leading-relaxed">{ep.solution}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                {ep.features.slice(0, 4).map((f) => (
                  <span key={f}>&bull; {f}</span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div className="relative">
                  <div className="hidden sm:block absolute -top-12 -right-3 z-30">
                    <InteractiveTitleBuddy
                      active={ctaHover}
                      cameoId={buddy.cameoId}
                      caption={buddy.btnNote}
                      size={56}
                    />
                  </div>
                  <button
                    type="button"
                    onMouseEnter={() => setCtaHover(true)}
                    onMouseLeave={() => setCtaHover(false)}
                    onFocus={() => setCtaHover(true)}
                    onBlur={() => setCtaHover(false)}
                    onClick={() => onOpen(ep)}
                    className="editorial-action bg-[#FFD52E] text-[#1C1406] px-6 py-3 font-display text-2xl tracking-wider"
                  >
                    <span>INSPECT PROTOTYPE CASE STUDY</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-xs font-bold tracking-widest text-[#FDE68A]/75">
                  {ep.stack.join(' / ')}
                </span>
              </div>
            </KineticReveal>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={`project-${ep.id}`}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Prominent 7-Column Project World Visual Stage */}
      <div className={`lg:col-span-7 relative ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
        <KineticReveal direction={isReversed ? 'right' : 'left'}>
          <div className="relative">
            <span
              className={`pointer-events-none select-none font-display text-[8rem] sm:text-[11rem] leading-none text-[#1C1406]/10 absolute -top-14 ${
                isReversed ? '-right-2' : '-left-2'
              } z-0`}
              aria-hidden="true"
            >
              0{idx + 1}
            </span>

            <div
              onClick={() => onOpen(ep)}
              className="relative z-10 border-2 border-[#1C1406] overflow-hidden aspect-[16/10] bg-[#1C1406] cursor-pointer group shadow-[0_24px_60px_rgba(28,20,6,0.18)]"
            >
              {ep.environmentImage === 'bespoke:sankalp' ? (
                <SankalpAcademyBackdrop className="group-hover:scale-105 transition-transform duration-700" />
              ) : (
                <img
                  loading="lazy"
                  decoding="async"
                  src={ep.environmentImage}
                  alt={`${ep.title} illustrated environment`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}

              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
                  {ep.episodeNumber} &bull; {ep.status}
                </span>
              </div>

              <div className="hidden sm:flex absolute bottom-3 inset-x-3 items-center justify-between px-3.5 py-2 bg-[#1C1406]/85 text-[#FFFDF0] text-[11px] font-bold tracking-wide">
                <span className="uppercase tracking-widest text-[#FFD52E]">{ep.subtitle}</span>
                <span className="truncate max-w-[60%] text-[#FEF3C7]">
                  {ep.features.slice(0, 3).join(' • ')}
                </span>
              </div>
            </div>
          </div>
        </KineticReveal>
      </div>

      {/* Interactive 5-Column Project Title, Story & CTA Column */}
      <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'}`}>
        <KineticReveal direction={isReversed ? 'left' : 'right'} delay={0.08}>
          <div className="flex items-center gap-3 mb-3">
            <span className="font-display text-3xl text-[#D97706]">0{idx + 1}</span>
            <span className="h-[1px] flex-1 bg-[#1C1406]/25" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#B45309]">
              {ep.subtitle}
            </span>
          </div>

          <div
            onMouseEnter={() => setTitleHover(true)}
            onMouseLeave={() => setTitleHover(false)}
            onClick={() => setTitleHover((v) => !v)}
            className="inline-flex items-end flex-wrap gap-3 cursor-pointer"
          >
            <h3 className="font-display text-5xl sm:text-7xl text-[#1C1406] leading-[0.88] hover:text-[#D97706] transition-colors">
              {ep.title}
            </h3>
            <InteractiveTitleBuddy
              active={titleHover}
              cameoId={buddy.cameoId}
              sheetSrc={buddy.sheetSrc}
              caption={buddy.titleNote}
              size={64}
            />
          </div>

          <p className="mt-4 text-lg font-bold text-[#4A3B18] leading-relaxed">
            {ep.shortIntro}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#1C1406]/20 pt-4 text-xs sm:text-sm">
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

          <div className="mt-4 text-xs font-bold text-[#78350F]">
            Stack: {ep.stack.join(' • ')}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <div className="relative">
              <div className="hidden sm:block absolute -top-12 -right-3 z-30">
                <InteractiveTitleBuddy
                  active={ctaHover}
                  cameoId={buddy.cameoId}
                  sheetSrc={buddy.sheetSrc}
                  caption={buddy.btnNote}
                  size={56}
                />
              </div>
              <button
                type="button"
                onMouseEnter={() => setCtaHover(true)}
                onMouseLeave={() => setCtaHover(false)}
                onFocus={() => setCtaHover(true)}
                onBlur={() => setCtaHover(false)}
                onClick={() => onOpen(ep)}
                className="editorial-action bg-[#1C1406] text-[#FFD52E] px-6 py-3 font-display text-2xl tracking-wider hover:bg-[#D97706] hover:text-[#1C1406]"
              >
                <span>CASE STUDY</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>

            {ep.liveUrl ? (
              <a
                href={ep.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCtaHover(true)}
                onMouseLeave={() => setCtaHover(false)}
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
}

export function MultiverseMap({
  onOpenCaseStudy,
  collected,
  onCollect,
}: MultiverseMapProps) {
  const [mapPreviewId, setMapPreviewId] = useState<string>(PROJECT_EPISODES[0].id);
  const previewEpisode =
    PROJECT_EPISODES.find((e) => e.id === mapPreviewId) ?? PROJECT_EPISODES[0];

  const openEpisode = (ep: ProjectEpisode) => {
    soundEngine.play('pageTurn', 0.5);
    onOpenCaseStudy(ep);
  };

  const scrollToProject = (ep: ProjectEpisode) => {
    setMapPreviewId(ep.id);
    soundEngine.play('whoosh', 0.45);
    scrollToElementId(`project-${ep.id}`, true);
  };

  return (
    <section
      id="adventures"
      className="relative py-28 sm:py-36 px-5 sm:px-10 overflow-hidden sketch-grid-bg"
      style={{
        background: 'linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)',
      }}
    >
      {/* Chapter 04 Distinct Environment: Multiverse Ocean Archipelago Backdrop */}
      <img
        loading="lazy"
        decoding="async"
        src="/assets/scenes/scene-multiverse-map.webp"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-12 mix-blend-multiply z-0"
      />

      <div className="pointer-events-none select-none absolute inset-x-0 top-14 overflow-hidden z-0">
        <KineticScrubDrift direction={-1}>
          <div className="font-display text-[9rem] sm:text-[16rem] leading-none text-[#1C1406]/[0.04] whitespace-nowrap">
            MULTIVERSE OF BUILDS
          </div>
        </KineticScrubDrift>
      </div>

      <AdventuresActors />

      <ScrollCameraFrame className="mx-auto max-w-[1440px] relative z-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1406]/20 pb-8 mb-14">
          <div>
            <KineticReveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#B45309]">
                CHAPTER 04 // ENVIRONMENT: ISLAND ARCHIPELAGO &amp; EPISODES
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

        {/* Interactive Archipelago World Navigator for Project Prominence */}
        <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#1C1406]/20 pb-14">
          <div className="lg:col-span-8 relative border-2 border-[#1C1406] overflow-hidden aspect-[16/9] bg-[#1C1406] shadow-[0_24px_60px_rgba(28,20,6,0.16)]">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/scenes/scene-multiverse-map.webp"
              alt="Sohamverse Multiverse Project Archipelago Map"
              className="w-full h-full object-cover"
            />
            {PROJECT_EPISODES.map((ep, idx) => {
              const active = ep.id === mapPreviewId;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onMouseEnter={() => setMapPreviewId(ep.id)}
                  onClick={() => scrollToProject(ep)}
                  style={{ left: `${ep.mapPosition.x}%`, top: `${ep.mapPosition.y}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 border border-[#1C1406] font-heading text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1C1406] text-[#FFD52E] scale-115 z-20 shadow-xl'
                      : 'bg-[#FFFDF0]/92 text-[#1C1406] hover:bg-[#FFD52E] z-10'
                  }`}
                >
                  0{idx + 1} {ep.title.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-[#B45309]">
              <Compass className="w-4 h-4" />
              <span>WORLD NAVIGATOR</span>
            </div>
            <h3 className="font-display text-4xl sm:text-5xl text-[#1C1406] leading-none">
              {previewEpisode.title}
            </h3>
            <div className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
              {previewEpisode.episodeNumber} &bull; {previewEpisode.status}
            </div>
            <p className="text-sm sm:text-base font-bold text-[#4A3B18] leading-relaxed">
              {previewEpisode.shortIntro}
            </p>
            <button
              type="button"
              onClick={() => scrollToProject(previewEpisode)}
              className="editorial-action bg-[#1C1406] text-[#FFD52E] px-5 py-2.5 font-display text-xl tracking-wider hover:bg-[#D97706] hover:text-[#1C1406]"
            >
              <span>JUMP TO EPISODE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-28 sm:space-y-36">
          {PROJECT_EPISODES.map((ep, idx) => (
            <ProjectEpisodeShowcase key={ep.id} ep={ep} idx={idx} onOpen={openEpisode} />
          ))}
        </div>
      </ScrollCameraFrame>
    </section>
  );
}
