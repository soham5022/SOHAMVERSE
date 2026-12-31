import { useEffect, useRef } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { subscribeScrollMetrics } from '../../utils/scrollState';
import { soundEngine } from '../../audio/soundEngine';

export interface ChapterMeta {
  id: string;
  num: string;
  label: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'home', num: '01', label: 'Opening' },
  { id: 'story', num: '02', label: 'My Story' },
  { id: 'superpowers', num: '03', label: 'Skills' },
  { id: 'adventures', num: '04', label: 'Projects' },
  { id: 'achievements', num: '05', label: 'Achievements' },
  { id: 'contact', num: '06', label: 'Contact' },
];

interface SectionPaginationProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function SectionPagination({
  activeSection,
  onNavigate,
}: SectionPaginationProps) {
  const fillRef = useRef<HTMLDivElement>(null);

  const currentIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeSection)
  );
  const current = CHAPTERS[currentIdx];

  useEffect(() => {
    return subscribeScrollMetrics((progress) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }
    });
  }, []);

  const stepChapter = (dir: -1 | 1) => {
    const nextIdx = Math.min(CHAPTERS.length - 1, Math.max(0, currentIdx + dir));
    soundEngine.play('pop', 0.45);
    onNavigate(CHAPTERS[nextIdx].id);
  };

  return (
    <>
      {/* Desktop Right-Edge Cinema Pagination Rail */}
      <aside
        aria-label="Chapter pagination"
        className="hidden md:flex fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        <div className="rounded-2xl bg-[#FFFBEB]/85 backdrop-blur-md border border-[#1C1406]/15 px-3 py-3.5 shadow-[0_12px_30px_rgba(161,98,7,0.14)] flex flex-col items-center gap-3">
          {/* Prev Chapter */}
          <button
            type="button"
            onClick={() => stepChapter(-1)}
            disabled={currentIdx === 0}
            aria-label="Previous chapter"
            className="p-1 text-[#1C1406] hover:text-[#D97706] disabled:opacity-25 cursor-pointer disabled:cursor-default transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

          {/* Numbered Chapter Dots + Vertical Progress Track */}
          <div className="relative flex flex-col items-center gap-3 py-1">
            {/* GPU scaleY Progress Track Line (zero React re-renders) */}
            <div className="absolute top-2 bottom-2 w-[2px] bg-[#1C1406]/15 rounded-full overflow-hidden">
              <div
                ref={fillRef}
                className="w-full h-full bg-[#D97706] origin-top will-change-transform"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>

            {CHAPTERS.map((chap, idx) => {
              const active = chap.id === activeSection;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    soundEngine.play('pop', 0.4);
                    onNavigate(chap.id);
                  }}
                  aria-label={`Jump to ${chap.num} ${chap.label}`}
                  className="group relative z-10 flex items-center cursor-pointer focus:outline-none"
                >
                  {/* Hover Label Tooltip */}
                  <span
                    className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest border transition-all duration-200 ${
                      active
                        ? 'opacity-100 translate-x-0 bg-[#1C1406] text-[#FFD52E] border-[#1C1406]'
                        : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#FFFDF0] text-[#1C1406] border-[#1C1406]/25'
                    }`}
                  >
                    {chap.num} &bull; {chap.label}
                  </span>

                  <span
                    className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                      active
                        ? 'bg-[#FFD52E] border-[#1C1406] scale-125 shadow-[0_0_10px_rgba(245,183,0,0.8)]'
                        : idx < currentIdx
                        ? 'bg-[#D97706] border-[#1C1406]'
                        : 'bg-[#FFFDF0] border-[#1C1406]/45 group-hover:border-[#1C1406]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Next Chapter */}
          <button
            type="button"
            onClick={() => stepChapter(1)}
            disabled={currentIdx === CHAPTERS.length - 1}
            aria-label="Next chapter"
            className="p-1 text-[#1C1406] hover:text-[#D97706] disabled:opacity-25 cursor-pointer disabled:cursor-default transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <div className="pt-1 border-t border-[#1C1406]/15 text-[10px] font-black tracking-widest text-[#78350F]">
            {current.num}/06
          </div>
        </div>
      </aside>

      {/* Mobile Compact Bottom Pagination Bar */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 rounded-full bg-[#FFFBEB]/92 backdrop-blur-md border border-[#1C1406]/20 px-3 py-1.5 shadow-lg flex items-center gap-3">
        <button
          type="button"
          onClick={() => stepChapter(-1)}
          disabled={currentIdx === 0}
          aria-label="Previous chapter"
          className="p-1 text-[#1C1406] disabled:opacity-30"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-black uppercase tracking-widest text-[#1C1406]">
          {current.num} / 06 &bull; {current.label}
        </span>
        <button
          type="button"
          onClick={() => stepChapter(1)}
          disabled={currentIdx === CHAPTERS.length - 1}
          aria-label="Next chapter"
          className="p-1 text-[#1C1406] disabled:opacity-30"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </>
  );
}
