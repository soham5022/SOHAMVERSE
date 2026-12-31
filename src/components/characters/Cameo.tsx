import { useEffect, useMemo, useRef, useState } from 'react';

interface CameoProps {
  id: string;
  size?: number;
  flipX?: boolean;
  alt?: string;
  className?: string;
}

/**
 * Renders a hardware-composited animated WebP loop from public/encore/loops/,
 * mounted only while near the viewport, tab-visible, and motion-enabled.
 */
export function Cameo({
  id,
  size = 92,
  flipX = false,
  alt = '',
  className = '',
}: CameoProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let near = false;

    const update = () => {
      setShow(near && !motion.matches && !document.hidden);
    };

    const watcher = new IntersectionObserver(
      ([entry]) => {
        near = Boolean(entry?.isIntersecting);
        update();
      },
      { rootMargin: '0px' }
    );

    watcher.observe(el);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);

    return () => {
      watcher.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <span
      ref={anchorRef}
      aria-hidden={alt ? undefined : 'true'}
      style={{ width: `min(${size}px, 16vw)`, aspectRatio: 1 }}
      className={`inline-block pointer-events-none select-none shrink-0 ${className}`}
    >
      {show && (
        <img
          src={`/encore/loops/${id}.webp`}
          alt={alt}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          style={flipX ? { transform: 'scaleX(-1)' } : undefined}
          className="w-full h-full object-contain block"
        />
      )}
    </span>
  );
}

/**
 * Picks a deterministic rotating cameo ID across return visits so returning visitors spot new cameos.
 */
export function useVisitRotatedCameo(pool: string[]): string {
  return useMemo(() => {
    if (pool.length === 0) return 'eevee';
    try {
      const key = 'sohamverse_visit_index';
      const raw = window.sessionStorage.getItem(key) ?? window.localStorage.getItem(key);
      let visitNum = raw ? parseInt(raw, 10) : 0;
      if (!Number.isFinite(visitNum)) visitNum = 0;
      if (!window.sessionStorage.getItem(key)) {
        const next = visitNum + 1;
        window.sessionStorage.setItem(key, String(next));
        window.localStorage.setItem(key, String(next));
        visitNum = next;
      }
      return pool[visitNum % pool.length];
    } catch {
      return pool[0];
    }
  }, [pool]);
}
