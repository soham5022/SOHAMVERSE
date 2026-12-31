import { useEffect, useRef } from 'react';

interface SpeedLinesCanvasProps {
  active?: boolean;
  color?: string;
  density?: number;
  className?: string;
}

export function SpeedLinesCanvas({
  active = true,
  color = '#FFFDF4',
  density = 46,
  className = '',
}: SpeedLinesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const dpr = 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const lines = Array.from({ length: density }, (_, i) => ({
      angle: (i / density) * Math.PI * 2 + Math.random() * 0.15,
      dist: 0.22 + Math.random() * 0.4,
      speed: 0.018 + Math.random() * 0.03,
      width: 1.5 + Math.random() * 3.5,
      len: 0.18 + Math.random() * 0.35,
    }));

    let previous = 0;
    const render = (now: number) => {
      const step = Math.min(2, (now - previous) * 0.026);
      previous = now;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy);

      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      for (const line of lines) {
        line.dist += line.speed * step;
        if (line.dist > 1) line.dist = 0.18 + Math.random() * 0.15;
        const r1 = line.dist * maxR;
        const r2 = (line.dist + line.len) * maxR;
        ctx.globalAlpha = Math.max(0, 1 - line.dist) * 0.72;
        ctx.lineWidth = line.width;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(line.angle) * r1, cy + Math.sin(line.angle) * r1);
        ctx.lineTo(cx + Math.cos(line.angle) * r2, cy + Math.sin(line.angle) * r2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, color, density]);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />;
}

interface AmbientParticlesCanvasProps {
  mode: 'leaves' | 'fireflies' | 'sparks';
  paused?: boolean;
  className?: string;
}

export function AmbientParticlesCanvas({
  mode,
  paused = false,
  className = '',
}: AmbientParticlesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || paused) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let isVisible = false;

    const resize = () => {
      const dpr = 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = mode === 'fireflies' ? 24 : 16;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: mode === 'leaves' ? 0.00042 + Math.random() * 0.0005 : (Math.random() - 0.5) * 0.00038,
      vy: mode === 'leaves' ? 0.00032 + Math.random() * 0.00045 : -0.0002 - Math.random() * 0.0003,
      size: mode === 'fireflies' ? 2 + Math.random() * 3.2 : 5 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      color:
        mode === 'leaves'
          ? Math.random() > 0.45
            ? '#49DCAB'
            : '#FFD52E'
          : mode === 'sparks'
          ? Math.random() > 0.5
            ? '#FFD52E'
            : '#27B9F2'
          : '#FFD52E',
    }));

    let lastTime = 0;
    const render = (time: number) => {
      if (!isVisible || document.hidden || motion.matches) {
        rafId = 0;
        return;
      }
      const elapsed = time - lastTime;
      if (elapsed < 32) { rafId = requestAnimationFrame(render); return; }
      const step = Math.min(elapsed, 64) * 0.042;
      lastTime = time;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += step * p.vx;
        p.y += step * (p.vy + Math.sin(time * 0.0012 + p.phase) * 0.00016);
        if (p.x > 1.05) p.x = -0.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.y > 1.05) p.y = -0.05;
        if (p.y < -0.05) p.y = 1.05;

        const px = p.x * w;
        const py = p.y * h;

        if (mode === 'fireflies') {
          const glow = 0.42 + 0.58 * Math.abs(Math.sin(time * 0.0018 + p.phase));
          ctx.globalAlpha = glow;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFDF4';
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'leaves') {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(time * 0.0011 + p.phase);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#101D3D';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    const syncLoop = () => {
      if (isVisible && !document.hidden && !motion.matches) {
        if (!rafId) rafId = requestAnimationFrame(render);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        syncLoop();
      },
      { rootMargin: '0px' }
    );
    observer.observe(canvas);
    document.addEventListener('visibilitychange', syncLoop);
    motion.addEventListener('change', syncLoop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      motion.removeEventListener('change', syncLoop);
      window.removeEventListener('resize', resize);
    };
  }, [mode, paused]);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />;
}
