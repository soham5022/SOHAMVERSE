import { ReactNode, useRef, useState } from 'react';

interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'glass' | 'paper';
}

/**
 * Interactive 3D perspective tilt card with dynamic specular cursor highlight.
 */
export function TiltGlassCard({
  children,
  className = '',
  onClick,
  variant = 'glass',
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? '8px' : '0px'})`,
        transition: tilt.active
          ? 'transform 0.08s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden ${
        variant === 'paper' ? 'paper-note-card' : 'yellow-glass-card'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Dynamic cursor light reflection */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 0.55 : 0,
          background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.65), transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
