import { ReactNode, useEffect, useRef } from 'react';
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
 * GSAP slide-in / drop-in container animation for titles, badges, and cards.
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
      up: { y: 34, x: 0 },
      down: { y: -36, x: 0 },
      left: { x: 42, y: 0 },
      right: { x: -42, y: 0 },
    };

    const { x, y } = offsets[direction];

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          el,
          { opacity: 0, x, y, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.75,
            delay,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, x, y, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.7,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [delay, direction, immediate]);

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
 * Splits a display title into individual animated words dropping & springing into frame.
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
        duration: 0.78,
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
        { y: -44, rotateX: -35, opacity: 0 },
        animVars
      );
    }, containerRef);

    return () => ctx.revert();
  }, [immediate, text]);

  return (
    <div ref={containerRef} className={`flex flex-wrap gap-x-3 sm:gap-x-4 [perspective:700px] ${className}`}>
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
