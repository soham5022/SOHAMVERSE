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
        className="modal-vellum relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.play('pop', 0.45);
            onClose();
          }}
          className="editorial-action sticky top-0 float-right z-20 bg-[#1C1406] p-2.5 text-[#FFD52E]"
          aria-label="Close case study"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-52 sm:h-64 w-full overflow-hidden border border-[#1C1406] mb-7 bg-[#1C1406]">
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
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
                {episode.episodeNumber} &bull; {episode.subtitle}
              </span>
              <h3 className="mt-2 font-display text-3xl sm:text-5xl text-[#FFFDF0]">
                {episode.title}
              </h3>
            </div>
            <span className="ink-stamp bg-[#FFFDF0] text-[#1C1406]">
              {episode.status}
            </span>
          </div>
        </div>

        <p className="text-lg font-bold text-[#1C1406] leading-relaxed border-l-4 border-[#D97706] pl-4">
          {episode.shortIntro}
        </p>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-8 border-y border-[#1C1406]/20 py-6">
          <div>
            <h4 className="font-display text-2xl text-[#EA580C]">THE CHALLENGE</h4>
            <p className="mt-2 text-sm font-semibold text-[#4A3B18] leading-relaxed">
              {episode.problemStatement}
            </p>
          </div>
          <div>
            <h4 className="font-display text-2xl text-[#B45309]">THE SOLUTION</h4>
            <p className="mt-2 text-sm font-semibold text-[#4A3B18] leading-relaxed">
              {episode.solution}
            </p>
          </div>
        </div>

        <div className="py-5 border-b border-[#1C1406]/20">
          <div className="flex items-center gap-2 font-display text-2xl text-[#1C1406]">
            <Cpu className="w-5 h-5 text-[#D97706]" />
            <h4>TECHNICAL IMPLEMENTATION</h4>
          </div>
          <p className="mt-2 text-sm font-semibold text-[#4A3B18] leading-relaxed">
            {episode.technicalImplementation}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-display text-2xl text-[#1C1406] mb-3">KEY FEATURES</h4>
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
            <div className="flex items-center gap-2 font-display text-2xl text-[#1C1406] mb-3">
              <Layers className="w-5 h-5 text-[#D97706]" />
              <h4>TECHNOLOGY STACK</h4>
            </div>
            <div className="text-sm font-black uppercase tracking-wider text-[#1C1406]">
              {episode.stack.join('  /  ')}
            </div>
            <p className="mt-3 text-xs font-semibold text-[#78350F]">{episode.githubNote}</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1C1406]/25 flex flex-wrap items-center justify-between gap-4">
          {episode.liveUrl ? (
            <a
              href={episode.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-action bg-[#1C1406] px-6 py-3 font-display text-2xl text-[#FFD52E]"
            >
              <span>VISIT LIVE DEPLOYMENT</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <span className="text-xs font-bold uppercase tracking-widest text-[#78350F]">
              {episode.githubNote}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="editorial-action text-xs font-extrabold uppercase tracking-widest border-b border-[#1C1406] pb-0.5 text-[#1C1406]"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
