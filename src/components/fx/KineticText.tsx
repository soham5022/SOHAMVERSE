import { ReactNode, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  immediate?: boolean;
  className?: string;
}

/**
 * Smooth compositor-only slide-in container tuned to comfortable cinematic timing.
 */
export function KineticReveal({
  children,
  delay = 0,
  direction = 'up',
  immediate = false,
  className = '',
}: KineticRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const offsets = {
      up: { y: 24, x: 0 },
      down: { y: -24, x: 0 },
      left: { x: 28, y: 0 },
      right: { x: -28, y: 0 },
    };

    const { x, y } = offsets[direction];

    const ctx = gsap.context(() => {
      const toVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.0,
        delay,
        ease: 'power2.out',
      };

      if (!immediate) {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(el, { opacity: 0, x, y, scale: 0.98 }, toVars);
    }, ref);

    return () => ctx.revert();
  }, [delay, direction, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface KineticWordDropProps {
  text: string;
  highlightLast?: boolean;
  immediate?: boolean;
  className?: string;
}

/**
 * Splits a display headline into words entering smoothly at natural stagger cadence.
 */
export function KineticWordDrop({
  text,
  highlightLast = false,
  immediate = false,
  className = '',
}: KineticWordDropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const targets = el.querySelectorAll('.kinetic-word');
    const ctx = gsap.context(() => {
      const animVars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      } else {
        animVars.delay = 0.12;
      }

      gsap.fromTo(targets, { y: -26, opacity: 0, scale: 0.96 }, animVars);
    }, containerRef);

    return () => ctx.revert();
  }, [immediate, text]);

  return (
    <div ref={containerRef} className={`flex flex-wrap gap-x-3 sm:gap-x-5 ${className}`}>
      {words.map((word, i) => {
        const isLast = highlightLast && i === words.length - 1;
        return (
          <span
            key={`${word}-${i}`}
            className={`kinetic-word inline-block ${isLast ? 'text-[#D97706]' : ''}`}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Character-by-character hero title with measured bounce & hover lift.
 */
export function KineticLetterWave({
  text,
  immediate = true,
  className = '',
}: {
  text: string;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = el.querySelectorAll('.kinetic-char');
    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        y: 0,
        scaleY: 1,
        scaleX: 1,
        rotate: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.07,
        ease: 'back.out(1.25)',
      };
      if (!immediate) {
        vars.scrollTrigger = { trigger: el, start: 'top 90%', once: true };
      }
      gsap.fromTo(
        chars,
        { y: -38, scaleY: 1.16, scaleX: 0.88, rotate: -4, opacity: 0 },
        vars
      );
    }, ref);
    return () => ctx.revert();
  }, [immediate, text]);

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {text.split('').map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="kinetic-char inline-block hover:-translate-y-1.5 hover:scale-105 transition-transform duration-200"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Live scene typewriter text paced for comfortable storytelling speed.
 */
export function TypewriterSceneLine({
  text,
  speedMs = 50,
  startDelayMs = 680,
  className = '',
}: {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
}) {
  const [shownCount, setShownCount] = useState(0);

  useEffect(() => {
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setShownCount((c) => {
          if (c >= text.length) {
            window.clearInterval(intervalId);
            return c;
          }
          return c + 1;
        });
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs]);

  return (
    <span className={className}>
      {text.slice(0, shownCount)}
      <span className="inline-block w-[2.5px] h-[1em] align-middle bg-[#D97706] ml-1 animate-pulse" />
    </span>
  );
}

/**
 * Scroll-scrubbed horizontal drift for background scene typography, synced smoothly with Lenis.
 */
export function KineticScrubDrift({
  children,
  direction = 1,
  className = '',
}: {
  children: ReactNode;
  direction?: 1 | -1;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: -4 * direction },
        {
          xPercent: 4 * direction,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Lightweight GPU-only scroll camera push-in across sections without costly 3D layer re-rasterization.
 */
export function ScrollCameraFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.985, y: 20 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            end: 'top 42%',
            scrub: 1.05,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
