import { useState } from 'react';
import { Menu, X, Volume2, VolumeX, Briefcase, Play, Star } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface BroadcastNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  muted: boolean;
  onToggleMute: () => void;
  onOpenQuickMode: () => void;
  onReplayIntro: () => void;
  collectedCount: number;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'My Story' },
  { id: 'superpowers', label: 'Skills' },
  { id: 'adventures', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function BroadcastNav({
  activeSection,
  onNavigate,
  muted,
  onToggleMute,
  onOpenQuickMode,
  onReplayIntro,
  collectedCount,
}: BroadcastNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    soundEngine.play('pop', 0.4);
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-2 pointer-events-auto rounded-2xl bg-[#FFFBEB]/92 backdrop-blur-xl border border-[#D97706]/25 px-4 py-2 shadow-[0_12px_32px_rgba(161,98,7,0.12)]">
        {/* SM Golden Mark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-3 group cursor-pointer focus:outline-none"
          aria-label="Go to SOHAMVERSE Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFD52E] to-[#EA580C] text-[#1C1406] font-display text-xl shadow-[0_6px_16px_rgba(234,88,12,0.28)] group-hover:scale-105 transition-transform">
            SM
          </div>
          <div className="hidden sm:flex flex-col text-left leading-none">
            <span className="font-display text-xl text-[#1C1406] tracking-[0.12em]">SOHAMVERSE</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B45309]">
              PORTFOLIO EDITION
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className={`px-4 py-1.5 rounded-full font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFD52E] text-[#1C1406] shadow-[0_4px_12px_rgba(217,119,6,0.25)]'
                    : 'text-[#4A3B18] hover:text-[#1C1406] hover:bg-[#FEF3C7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div
            className="hidden md:flex items-center gap-1 rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]"
            title="Secret Star Shards collected"
          >
            <Star className="w-3.5 h-3.5 fill-[#F5B700] text-[#B45309]" />
            <span>{collectedCount}/5</span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('pop', 0.45);
              onOpenQuickMode();
            }}
            className="flex items-center gap-1.5 rounded-full bg-[#1C1406] px-3.5 py-1.5 text-xs font-bold text-[#FFFDF0] shadow-[0_6px_16px_rgba(28,20,6,0.22)] hover:scale-[1.03] transition-transform cursor-pointer"
            title="Open Recruiter Quick Portfolio Mode"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#FFD52E]" />
            <span className="hidden sm:inline">Quick Portfolio</span>
            <span className="sm:hidden">Quick</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="rounded-xl border border-[#D97706]/25 bg-[#FEF3C7] p-2 text-[#1C1406] hover:bg-[#FDE68A] transition-colors cursor-pointer"
            aria-label={muted ? 'Enable soundtrack' : 'Mute soundtrack'}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-[#EA580C]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#EA580C]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('channelClick', 0.5);
              onReplayIntro();
            }}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#FFD52E] border border-[#D97706]/35 px-3.5 py-1.5 text-xs font-bold text-[#1C1406] shadow-[0_6px_16px_rgba(217,119,6,0.2)] hover:scale-[1.03] transition-transform cursor-pointer"
            title="Watch Intro Video"
          >
            <Play className="w-3.5 h-3.5 fill-[#1C1406]" />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden rounded-xl bg-[#FFD52E] border border-[#D97706]/35 p-2 text-[#1C1406] cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-7xl pointer-events-auto rounded-2xl bg-[#FFFBEB]/95 backdrop-blur-xl border border-[#D97706]/25 p-4 shadow-xl flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className={`rounded-xl px-3 py-2 text-left font-heading text-xs font-bold uppercase tracking-wider border ${
                  activeSection === item.id
                    ? 'bg-[#FFD52E] border-[#D97706] text-[#1C1406]'
                    : 'bg-[#FFFDF0]/70 border-[#D97706]/20 text-[#4A3B18]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#D97706]/20">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="rounded-full bg-[#FFD52E] px-3.5 py-1.5 text-xs font-bold text-[#1C1406]"
            >
              Watch Intro Video
            </button>
            <span className="text-xs font-bold text-[#92400E]">Shards: {collectedCount}/5</span>
          </div>
        </div>
      )}
    </header>
  );
}
