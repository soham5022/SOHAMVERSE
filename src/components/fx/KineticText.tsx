import { ReactNode, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  immediate?: boolean;
  rackFocus?: boolean;
  className?: string;
}

/**
 * GSAP slide-in / drop-in container with optional Depth-of-Field Rack Focus blur pull.
 */
export function KineticReveal({
  children,
  delay = 0,
  direction = 'up',
  immediate = false,
  rackFocus = true,
  className = '',
}: KineticRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const offsets = {
      up: { y: 36, x: 0 },
      down: { y: -36, x: 0 },
      left: { x: 46, y: 0 },
      right: { x: -46, y: 0 },
    };

    const { x, y } = offsets[direction];
    const fromFilter = rackFocus ? 'blur(8px)' : 'blur(0px)';

    const ctx = gsap.context(() => {
      const toVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.78,
        delay,
        ease: 'power3.out',
      };

      if (!immediate) {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(el, { opacity: 0, x, y, scale: 0.96, filter: fromFilter }, toVars);
    }, ref);

    return () => ctx.revert();
  }, [delay, direction, immediate, rackFocus]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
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
 * Splits a display headline into words dropping in with optical rack-focus blur pull.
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
        rotateX: 0,
        opacity: 1,
        filter: 'blur(0px)',
        letterSpacing: '0.04em',
        duration: 0.85,
        stagger: 0.09,
        ease: 'back.out(1.4)',
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      } else {
        animVars.delay = 0.08;
      }

      gsap.fromTo(
        targets,
        { y: -48, rotateX: -38, opacity: 0, filter: 'blur(10px)', letterSpacing: '0.12em' },
        animVars
      );
    }, containerRef);

    return () => ctx.revert();
  }, [immediate, text]);

  return (
    <div ref={containerRef} className={`flex flex-wrap gap-x-3 sm:gap-x-5 [perspective:800px] ${className}`}>
      {words.map((word, i) => {
        const isLast = highlightLast && i === words.length - 1;
        return (
          <span
            key={`${word}-${i}`}
            className={`kinetic-word inline-block will-change-transform ${
              isLast ? 'text-[#D97706]' : ''
            }`}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Character-by-character animated hero title with squash-and-stretch overshoot & hover bounce.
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
        filter: 'blur(0px)',
        duration: 0.72,
        stagger: 0.055,
        ease: 'elastic.out(1, 0.55)',
      };
      if (!immediate) {
        vars.scrollTrigger = { trigger: el, start: 'top 90%', once: true };
      }
      gsap.fromTo(
        chars,
        { y: -64, scaleY: 1.28, scaleX: 0.78, rotate: -8, opacity: 0, filter: 'blur(6px)' },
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
          className="kinetic-char inline-block hover:-translate-y-2 hover:scale-110 transition-transform duration-150 will-change-transform"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Live scene typewriter text with blinking editorial cursor.
 */
export function TypewriterSceneLine({
  text,
  speedMs = 28,
  startDelayMs = 450,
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
 * Scroll-scrubbed horizontal kinetic drift for atmospheric background type-in-the-scene.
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
        { xPercent: -6 * direction },
        {
          xPercent: 6 * direction,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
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
 * Scroll Camera dolly & perspective wrapper giving genuine scroll-camera depth across sections.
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
        { scale: 0.965, y: 26, rotateX: 2.2 },
        {
          scale: 1,
          y: 0,
          rotateX: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 35%',
            scrub: 0.65,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`[perspective:1200px] will-change-transform ${className}`}>
      {children}
    </div>
  );
}
