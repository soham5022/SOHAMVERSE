import { useEffect } from 'react';
import { X, Sparkles, LockOpen } from 'lucide-react';
import { CONCEPT_ART_GALLERY } from '../../data/portfolioData';

export function TreasureChestModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1406]/75 backdrop-blur-md p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Studio Vault Concept Gallery"
      onClick={onClose}
    >
      <div
        className="modal-vellum relative w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="editorial-action float-right bg-[#1C1406] p-2.5 text-[#FFD52E]"
          aria-label="Close Studio Vault"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>STUDIO VAULT UNLOCKED</span>
        </span>
        <h3 className="mt-2 font-display text-4xl sm:text-5xl text-[#1C1406]">
          SOHAMVERSE CONCEPT ARCHIVE
        </h3>

        <div className="mt-6 space-y-8">
          {CONCEPT_ART_GALLERY.map((art) => (
            <div key={art.id} className="border-t border-[#1C1406]/25 pt-5">
              <img
                src={art.src}
                alt={art.title}
                className="w-full h-auto object-cover border border-[#1C1406]"
              />
              <h4 className="font-display text-2xl text-[#1C1406] mt-3">{art.title}</h4>
              <p className="text-xs sm:text-sm font-semibold text-[#4A3B18]">{art.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BonusSceneModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1406]/80 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Secret Bonus Episode"
      onClick={onClose}
    >
      <div
        className="modal-vellum relative w-full max-w-2xl p-6 sm:p-8 text-[#1C1406]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="editorial-action float-right bg-[#1C1406] p-2.5 text-[#FFD52E]"
          aria-label="Close Bonus Scene"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="ink-stamp bg-[#FFD52E] text-[#1C1406]">
          <LockOpen className="w-3.5 h-3.5" />
          <span>SECRET SEQUENCE ACCEPTED</span>
        </span>

        <h3 className="mt-3 font-display text-4xl sm:text-5xl text-[#1C1406]">
          MIDNIGHT CHAI &amp; BUILD LOGS
        </h3>

        <p className="mt-2 text-sm sm:text-base font-semibold text-[#4A3B18]">
          You unlocked the hidden backstage note! Late-night prototypes powered by childhood nostalgia, golden hour playlists, and endless curiosity.
        </p>
      </div>
    </div>
  );
}
