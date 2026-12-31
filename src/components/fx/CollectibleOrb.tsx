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
        className={`ink-stamp bg-[#FFD52E] text-[#1C1406] ${className}`}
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
      className={`editorial-action border-2 border-[#1C1406] bg-[#FFD52E] p-2 rounded-full text-[#1C1406] shadow-[0_0_24px_rgba(245,183,0,0.65)] hover:scale-110 transition-transform ${className}`}
      aria-label={`Collect secret star shard: ${label}`}
      title={`Secret Star Shard: ${label}`}
    >
      <Sparkles className="w-4 h-4 fill-[#FFFDF0]" />
    </button>
  );
}
