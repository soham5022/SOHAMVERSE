import { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { ProjectEpisode } from '../../data/portfolioData';
import { SankalpAcademyBackdrop } from '../sections/BespokeBackdrops';
import { soundEngine } from '../../audio/soundEngine';

interface CaseStudyModalProps {
  episode: ProjectEpisode | null;
  onClose: () => void;
}

export function CaseStudyModal({ episode, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!episode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [episode, onClose]);

  if (!episode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1406]/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${episode.title} Case Study`}
      onClick={onClose}
    >
      <div
        className="yellow-glass-card relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-5 sm:p-8 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.play('pop', 0.45);
            onClose();
          }}
          className="yellow-btn sticky top-0 float-right z-20 rounded-xl bg-[#1C1406] p-2 text-[#FFD52E]"
          aria-label="Close case study"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-2xl border border-[#D97706]/30 mb-6 bg-[#1C1406]">
          {episode.environmentImage === 'bespoke:sankalp' ? (
            <SankalpAcademyBackdrop />
          ) : (
            <img
              src={episode.environmentImage}
              alt={`${episode.title} overview scene`}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1406]/90 via-[#1C1406]/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-[#FFD52E] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1C1406]">
                {episode.episodeNumber} &bull; {episode.subtitle}
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-5xl text-[#FFFDF0]">
                {episode.title}
              </h3>
            </div>
            <span className="rounded-full bg-[#FFFDF0] px-3 py-1 text-xs font-black text-[#1C1406]">
              {episode.status.toUpperCase()}
            </span>
          </div>
        </div>

        <p className="text-base sm:text-lg font-bold text-[#1C1406] leading-relaxed">
          {episode.shortIntro}
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#D97706]/30 bg-[#FFFDF0] p-4">
            <h4 className="font-display text-2xl text-[#EA580C]">THE CHALLENGE</h4>
            <p className="mt-1.5 text-sm font-semibold text-[#4A3B18] leading-relaxed">
              {episode.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D97706]/30 bg-[#FFFDF0] p-4">
            <h4 className="font-display text-2xl text-[#B45309]">THE SOLUTION</h4>
            <p className="mt-1.5 text-sm font-semibold text-[#4A3B18] leading-relaxed">
              {episode.solution}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#D97706]/30 bg-[#FEF3C7]/60 p-4">
          <div className="flex items-center gap-2 font-display text-2xl text-[#1C1406]">
            <Cpu className="w-5 h-5 text-[#D97706]" />
            <h4>TECHNICAL IMPLEMENTATION</h4>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-[#4A3B18] leading-relaxed">
            {episode.technicalImplementation}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <h4 className="font-display text-2xl text-[#1C1406] mb-2">KEY FEATURES</h4>
            <ul className="space-y-2">
              {episode.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-sm font-bold text-[#4A3B18]">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 font-display text-2xl text-[#1C1406] mb-2">
              <Layers className="w-5 h-5 text-[#D97706]" />
              <h4>TECHNOLOGY STACK</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {episode.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-[#1C1406] px-3 py-1 text-xs font-bold text-[#FFD52E]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs font-semibold text-[#78350F]">{episode.githubNote}</p>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-[#D97706]/25 flex flex-wrap items-center justify-between gap-3">
          {episode.liveUrl ? (
            <a
              href={episode.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="yellow-btn inline-flex items-center gap-2 rounded-xl bg-[#FFD52E] px-5 py-2.5 font-display text-2xl text-[#1C1406]"
            >
              <span>VISIT LIVE DEPLOYMENT</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <span className="rounded-xl border border-[#D97706]/30 bg-[#FFFDF0] px-4 py-2 text-xs font-bold text-[#78350F]">
              {episode.githubNote}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="yellow-btn yellow-nav-pill rounded-xl px-4 py-2 text-xs font-bold text-[#1C1406]"
          >
            Close Episode
          </button>
        </div>
      </div>
    </div>
  );
}
