import { useEffect } from 'react';
import { X, ExternalLink, Mail, Github, Linkedin, GraduationCap, MapPin, Award, FolderKanban } from 'lucide-react';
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
        className="yellow-glass-card relative w-full max-w-5xl max-h-[92vh] overflow-y-auto p-5 sm:p-8 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D97706]/25">
          <div>
            <span className="inline-block rounded-full bg-[#FFD52E] border border-[#B45309]/40 px-3 py-0.5 text-[11px] font-black uppercase tracking-widest text-[#1C1406]">
              QUICK PORTFOLIO MODE &bull; RECRUITER BRIEF
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#1C1406]">
              {PROFILE_DATA.fullName}
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#B45309]">
              {PROFILE_DATA.roles.join(' • ')}
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold text-[#4A3B18]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D97706]" /> {PROFILE_DATA.location} (Hometown: {PROFILE_DATA.hometown})
              </span>
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-[#D97706]" /> {PROFILE_DATA.education.degree} &mdash;{' '}
                {PROFILE_DATA.education.specialization} ({PROFILE_DATA.education.college},{' '}
                {PROFILE_DATA.education.batch})
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('pop', 0.45);
              onClose();
            }}
            className="yellow-btn rounded-xl bg-[#1C1406] p-2 text-[#FFD52E] shrink-0"
            aria-label="Close Quick Portfolio Mode"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-5 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${PROFILE_DATA.contact.email}`}
            className="yellow-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFD52E] px-3.5 py-2 text-xs font-bold text-[#1C1406]"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{PROFILE_DATA.contact.email}</span>
          </a>
          <a
            href={PROFILE_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="yellow-btn inline-flex items-center gap-1.5 rounded-xl bg-[#1C1406] px-3.5 py-2 text-xs font-bold text-[#FFFDF0]"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub (soham5022)</span>
          </a>
          <a
            href={PROFILE_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="yellow-btn yellow-nav-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#1C1406]"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-2 font-display text-3xl text-[#1C1406] mb-3">
            <FolderKanban className="w-6 h-6 text-[#EA580C]" />
            <h3>PROJECTS</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECT_EPISODES.map((ep) => (
              <div key={ep.id} className="rounded-2xl border border-[#D97706]/30 bg-[#FFFDF0] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl text-[#1C1406]">{ep.title}</span>
                  <span className="rounded-full bg-[#FFD52E] px-2.5 py-0.5 text-[10px] font-black text-[#1C1406]">
                    {ep.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#4A3B18]">{ep.shortIntro}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ep.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#FEF3C7] border border-[#D97706]/25 px-2 py-0.5 text-[10px] font-bold text-[#78350F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {ep.liveUrl && (
                  <a
                    href={ep.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-display text-3xl text-[#1C1406] mb-3">TECHNICAL CAPABILITIES</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SUPERPOWER_FORMS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-[#D97706]/25 bg-[#FFFDF0] p-3"
              >
                <div className="text-[11px] font-black uppercase tracking-wider text-[#B45309]">
                  {group.category}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#1C1406]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-2 font-display text-3xl text-[#1C1406] mb-3">
            <Award className="w-6 h-6 text-[#D97706]" />
            <h3>EXPERIENCE &amp; MILESTONES</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACHIEVEMENTS_LIST.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#D97706]/25 bg-[#FFFDF0] px-3.5 py-2.5 text-xs"
              >
                <div className="font-extrabold text-sm text-[#1C1406]">{item.title}</div>
                <div className="text-[#78350F]">{item.roleOrContext}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
