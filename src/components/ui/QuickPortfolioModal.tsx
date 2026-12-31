import { useEffect } from 'react';
import { X, ExternalLink, Mail, Github, Linkedin } from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  PROFILE_DATA,
  PROJECT_EPISODES,
  SUPERPOWER_FORMS,
} from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface QuickPortfolioModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuickPortfolioModal({ open, onClose }: QuickPortfolioModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1406]/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Portfolio Recruiter Mode"
      onClick={onClose}
    >
      <div
        className="modal-vellum relative w-full max-w-5xl max-h-[92vh] overflow-y-auto p-6 sm:p-10 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1C1406]/25">
          <div>
            <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
              RECRUITER DOSSIER // DIRECT VIEW
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#1C1406]">
              {PROFILE_DATA.fullName}
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#B45309]">
              {PROFILE_DATA.roles.join(' / ')}
            </p>
            <div className="mt-2 text-xs font-bold text-[#4A3B18]">
              {PROFILE_DATA.location} (Hometown: {PROFILE_DATA.hometown}) &bull;{' '}
              {PROFILE_DATA.education.degree} &mdash; {PROFILE_DATA.education.specialization} (
              {PROFILE_DATA.education.college}, {PROFILE_DATA.education.batch})
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('pop', 0.45);
              onClose();
            }}
            className="editorial-action bg-[#1C1406] p-2.5 text-[#FFD52E] shrink-0"
            aria-label="Close Quick Portfolio Mode"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-5 flex flex-wrap gap-6 border-b border-[#1C1406]/15 pb-5 text-xs font-extrabold uppercase tracking-wider">
          <a href={`mailto:${PROFILE_DATA.contact.email}`} className="editorial-action text-[#1C1406] hover:text-[#D97706]">
            <Mail className="w-3.5 h-3.5" />
            <span>{PROFILE_DATA.contact.email}</span>
          </a>
          <a href={PROFILE_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="editorial-action text-[#1C1406] hover:text-[#D97706]">
            <Github className="w-3.5 h-3.5" />
            <span>GitHub (@soham5022)</span>
          </a>
          <a href={PROFILE_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="editorial-action text-[#1C1406] hover:text-[#D97706]">
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Projects Ruled List */}
        <div className="mt-6">
          <h3 className="font-display text-3xl text-[#1C1406] mb-3">PROJECTS</h3>
          <div className="divide-y divide-[#1C1406]/15 border-y border-[#1C1406]/15">
            {PROJECT_EPISODES.map((ep) => (
              <div key={ep.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl text-[#1C1406]">{ep.title}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309]">
                      [{ep.status}]
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#4A3B18] mt-0.5">{ep.shortIntro}</p>
                  <div className="text-[11px] font-bold text-[#78350F] mt-1">
                    {ep.stack.join(' / ')}
                  </div>
                </div>
                {ep.liveUrl && (
                  <a
                    href={ep.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-action text-xs font-black uppercase tracking-widest text-[#EA580C] border-b border-[#EA580C] pb-0.5 shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="mt-8">
          <h3 className="font-display text-3xl text-[#1C1406] mb-3">TECHNICAL CAPABILITIES</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-b border-[#1C1406]/15 pb-6">
            {SUPERPOWER_FORMS.map((group) => (
              <div key={group.id}>
                <div className="text-[11px] font-black uppercase tracking-wider text-[#B45309]">
                  {group.category}
                </div>
                <div className="mt-1 text-xs font-bold text-[#1C1406]">
                  {group.skills.join(' / ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8">
          <h3 className="font-display text-3xl text-[#1C1406] mb-3">EXPERIENCE &amp; MILESTONES</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 text-xs">
            {ACHIEVEMENTS_LIST.map((item) => (
              <div key={item.id} className="py-1.5 border-b border-[#1C1406]/10 flex justify-between gap-2">
                <span className="font-extrabold text-[#1C1406]">{item.title}</span>
                <span className="text-[#78350F] shrink-0">{item.roleOrContext}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
