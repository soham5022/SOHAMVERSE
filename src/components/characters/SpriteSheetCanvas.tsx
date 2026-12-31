import gsap from 'gsap';
import { useEffect, useRef } from 'react';

interface SpriteSheetCanvasProps {
  src: string;
  alt: string;
  fps?: number;
  cols?: number;
  rows?: number;
  frameWidth?: number;
  frameHeight?: number;
  flipX?: boolean;
  className?: string;
}

/**
 * Renders a row-major transparent sprite sheet on an offscreen-paused HTML5 Canvas
 * locked to elapsed time so animations never drift, jitter, or waste CPU off-screen.
 */
export function SpriteSheetCanvas({
  src,
  alt,
  fps = 7,
  cols = 3,
  rows = 2,
  frameWidth = 512,
  frameHeight = 512,
  flipX = false,
  className = '',
}: SpriteSheetCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalFrames = cols * rows;
    const cycleMs = (totalFrames * 1000) / Math.max(1, fps);
    const frameStepMs = cycleMs / totalFrames;
    const img = new Image();
    img.decoding = 'async';


    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentFrame = -1;
    let playing = false;
    let playhead = 0;
    let isVisible = false;

    const drawFrame = (idx: number) => {
      if (!img.complete || img.naturalWidth === 0 || idx === currentFrame) return;
      currentFrame = idx;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      ctx.clearRect(0, 0, frameWidth, frameHeight);
      ctx.save();
      if (flipX) {
        ctx.translate(frameWidth, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(
        img,
        col * frameWidth,
        row * frameHeight,
        frameWidth,
        frameHeight,
        0,
        0,
        frameWidth,
        frameHeight
      );
      ctx.restore();
    };

    // Use the same time source as the section's position tween. No independent RAF.
    const tick = (_time: number, deltaMs: number) => {
      playhead = (playhead + deltaMs) % cycleMs;
      drawFrame(Math.floor(playhead / frameStepMs));
    };
    const stopLoop = () => {
      gsap.ticker.remove(tick);
      playing = false;
    };
    const syncLoop = () => {
      if (!isVisible || document.hidden) return stopLoop();
      if (!img.src) img.src = src;
      if (motion.matches) { stopLoop(); drawFrame(0); return; }
      if (img.naturalWidth && !playing) {
        playing = true;
        gsap.ticker.add(tick);
      }
    };

    img.onload = () => {
      drawFrame(0);
      syncLoop();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        syncLoop();
      },
      { rootMargin: '16px' }
    );
    observer.observe(canvas);
    document.addEventListener('visibilitychange', syncLoop);
    motion.addEventListener('change', syncLoop);

    return () => {
      stopLoop();
      img.onload = null;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      motion.removeEventListener('change', syncLoop);
    };
  }, [src, fps, cols, rows, frameWidth, frameHeight, flipX]);

  return (
    <canvas
      ref={canvasRef}
      width={frameWidth}
      height={frameHeight}
      role="img"
      aria-label={alt}
      className={`block pointer-events-none select-none ${className}`}
    />
  );
}
