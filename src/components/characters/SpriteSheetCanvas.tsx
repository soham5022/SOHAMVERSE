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
    img.src = src;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentFrame = -1;
    let lastDrawTime = 0;
    let startTime = 0;
    let rafId = 0;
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

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = (now: number) => {
      if (!isVisible || document.hidden || motion.matches) {
        rafId = 0;
        return;
      }
      if (!startTime) startTime = now;
      if (now - lastDrawTime >= frameStepMs * 0.9) {
        lastDrawTime = now;
        const elapsed = (now - startTime) % cycleMs;
        const nextFrame = Math.floor((elapsed / cycleMs) * totalFrames) % totalFrames;
        drawFrame(nextFrame);
      }
      rafId = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (isVisible && !document.hidden && !motion.matches) {
        if (!rafId) rafId = requestAnimationFrame(loop);
      } else {
        stopLoop();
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
      { rootMargin: '140px' }
    );
    observer.observe(canvas);
    document.addEventListener('visibilitychange', syncLoop);
    motion.addEventListener('change', syncLoop);

    return () => {
      stopLoop();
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
