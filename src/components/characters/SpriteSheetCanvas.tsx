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
 * Renders a row-major transparent sprite sheet on an offscreen-aware HTML5 Canvas
 * at stylistic 12-24 FPS animation timing.
 */
export function SpriteSheetCanvas({
  src,
  alt,
  fps = 12,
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
    const img = new Image();
    img.src = src;

    let frame = 0;
    let lastTime = 0;
    let rafId = 0;
    let isVisible = true;

    const drawFrame = (idx: number) => {
      if (!img.complete || img.naturalWidth === 0) return;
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

    img.onload = () => drawFrame(0);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px' }
    );
    observer.observe(canvas);

    const intervalMs = 1000 / fps;
    const loop = (now: number) => {
      if (isVisible && now - lastTime >= intervalMs) {
        lastTime = now - ((now - lastTime) % intervalMs);
        frame = (frame + 1) % totalFrames;
        drawFrame(frame);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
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
