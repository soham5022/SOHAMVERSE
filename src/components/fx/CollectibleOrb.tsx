import { Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface CollectibleOrbProps {
  id: string;
  label: string;
  collected: boolean;
  onCollect: (id: string) => void;
  className?: string;
}

export function CollectibleOrb({
  id,
  label,
  collected,
  onCollect,
  className = '',
}: CollectibleOrbProps) {
  if (collected) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full border border-[#B45309]/40 bg-[#FFD52E] px-3 py-1 text-[11px] font-black text-[#1C1406] ${className}`}
        title={`Collected: ${label}`}
      >
        <Sparkles className="w-3 h-3" />
        <span>SHARD FOUND</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.play('starWish', 0.55);
        onCollect(id);
      }}
      className={`yellow-btn inline-flex items-center justify-center rounded-full border border-[#B45309] bg-[#FFD52E] p-2 text-[#1C1406] shadow-[0_0_20px_rgba(245,183,0,0.55)] hover:scale-115 transition-transform ${className}`}
      aria-label={`Collect secret star shard: ${label}`}
      title={`Secret Star Shard: ${label}`}
    >
      <Sparkles className="w-4 h-4 fill-[#FFFDF0]" />
    </button>
  );
}
