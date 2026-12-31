import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SpriteSheetCanvas } from './SpriteSheetCanvas';
import { Cameo } from './Cameo';

// Pause every tween/timeline inside an off-screen scene while retaining its playhead.
function useActors(setup: () => void) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const context = gsap.context(setup, el);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const sync = () => {
      const pause = !visible || motion.matches || document.hidden;
      for (const tween of context.getTweens()) {
        if (tween.parent instanceof gsap.core.Timeline && tween.parent !== gsap.globalTimeline) {
          tween.parent.paused(pause);
        } else {
          tween.paused(pause);
        }
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(el);
    sync();
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      context.revert();
    };
  }, []);

  return root;
}

/**
 * Interactive buddy that pops out cleanly when hovering/focusing/tapping a title or button.
 */
export function InteractiveTitleBuddy({
  active,
  cameoId,
  sheetSrc,
  caption,
  size = 64,
  side = 'right',
}: {
  active: boolean;
  cameoId?: string;
  sheetSrc?: string;
  caption?: string;
  size?: number;
  side?: 'left' | 'right';
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none inline-flex items-end gap-1.5 transition-all duration-300 ease-out ${
        side === 'left' ? 'flex-row-reverse' : 'flex-row'
      } ${
        active
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-3 scale-90'
      }`}
    >
      {cameoId ? (
        <Cameo id={cameoId} size={size} />
      ) : sheetSrc ? (
        <span style={{ width: size, height: size }} className="inline-block shrink-0">
          <SpriteSheetCanvas src={sheetSrc} alt="" fps={7} className="w-full h-full" />
        </span>
      ) : null}
      {caption && (
        <span className="mb-2 px-2 py-0.5 border border-[#1C1406] bg-[#FFD52E] text-[#1C1406] font-heading text-[10px] font-black uppercase tracking-wider whitespace-nowrap shadow-sm">
          {caption}
        </span>
      )}
    </span>
  );
}

/**
 * Hero Sky Ensemble:
 * Occasional Doraemon bamboo-copter cruise across top sky (rests offscreen between passes),
 * plus an occasional calm high-altitude Pidgeot entrance.
 */
export function HeroSkyActors() {
  const doraemonRef = useRef<HTMLDivElement>(null);
  const pidgeotRef = useRef<HTMLDivElement>(null);

  const layerRef = useActors(() => {
    if (doraemonRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 12, delay: 0.6 });
      tl.fromTo(
        doraemonRef.current,
        { xPercent: -105, x: 0, y: 0, opacity: 1 },
        { x: '104vw', xPercent: 0, y: 24, duration: 14, ease: 'power1.inOut' }
      );
      gsap.to(doraemonRef.current, {
        y: '+=12',
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    if (pidgeotRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 14, delay: 4.5 });
      tl.fromTo(
        pidgeotRef.current,
        { x: '18vw', y: -12, opacity: 0 },
        { x: 0, y: 0, opacity: 0.9, duration: 1.6, ease: 'power2.out' }
      )
        .to(pidgeotRef.current, { x: -16, y: 8, duration: 4.6, ease: 'sine.inOut' })
        .to(pidgeotRef.current, { x: '22vw', y: -18, opacity: 0, duration: 1.4, ease: 'power2.in' });
    }
  });

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={doraemonRef} className="absolute top-[10%] left-0 w-28 sm:w-40 md:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/doraemon_fly_sheet.webp"
          alt="Doraemon flying with bamboo copter"
          fps={7}
          className="w-full h-auto"
        />
      </div>

      <div ref={pidgeotRef} className="hidden md:block absolute top-[18%] right-[6%] opacity-0">
        <Cameo id="pidgeot" size={96} flipX />
      </div>
    </div>
  );
}

/**
 * Bedroom Origin Actors:
 * Occasional Shinchan doorway peek & calm Eevee companion (paused automatically when offscreen).
 */
export function StoryActors() {
  const shinchanRef = useRef<HTMLDivElement>(null);

  const layerRef = useActors(() => {
    if (shinchanRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 12, delay: 0.4 });
      tl.fromTo(shinchanRef.current, { x: 160, opacity: 0 }, { x: 12, opacity: 1, duration: 1.25, ease: 'power2.out' })
        .to(shinchanRef.current, { x: 12, duration: 3.4 })
        .to(shinchanRef.current, { x: 160, opacity: 0, duration: 1.15, ease: 'power2.in' });
    }
  });

  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10"
      aria-hidden="true"
    >
      <div className="hidden sm:block absolute top-[7%] right-[12%] opacity-95">
        <Cameo id="eevee" size={84} />
      </div>

      <div ref={shinchanRef} className="absolute top-[46%] right-0 w-32 sm:w-44 opacity-0">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/shinchan_dance_sheet.webp"
          alt="Shinchan peeking into bedroom"
          fps={7}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

/**
 * Superpowers Arena Actors:
 * Power Rangers & Ben 10 pulse in sync whenever the visitor triggers a skill transformation.
 */
export function SuperpowerActors({ transformPulseKey }: { transformPulseKey: number }) {
  const rangersRef = useRef<HTMLDivElement>(null);
  const ben10Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (rangersRef.current) {
        gsap.fromTo(
          rangersRef.current,
          { scale: 1.09, y: -12 },
          { scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)' }
        );
      }
      if (ben10Ref.current) {
        gsap.fromTo(
          ben10Ref.current,
          { rotate: -18, scale: 1.14 },
          { rotate: 0, scale: 1, duration: 0.85, ease: 'back.out(1.5)' }
        );
      }
    });
    return () => ctx.revert();
  }, [transformPulseKey]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={ben10Ref} className="hidden sm:block absolute top-[12%] right-[8%] w-20 md:w-28 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/ben10_action_sheet.webp"
          alt="Ben 10 Omnitrix core reaction"
          fps={6}
          className="w-full h-auto"
        />
      </div>

      <div ref={rangersRef} className="hidden md:block absolute bottom-3 right-[3%] w-44 lg:w-56 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/power_rangers_sheet.webp"
          alt="Power Rangers transformation guardians"
          fps={6}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

/**
 * Projects World Actors:
 * Occasional Motu & Patlu cameo pass across the bottom expedition path (pauses when offscreen).
 */
export function AdventuresActors() {
  const motuPatluRef = useRef<HTMLDivElement>(null);

  const layerRef = useActors(() => {
    if (motuPatluRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 15, delay: 0.5 });
      tl.fromTo(
        motuPatluRef.current,
        { xPercent: -105, x: 0, opacity: 0 },
        { x: '104vw', xPercent: 0, opacity: 1, duration: 12.5, ease: 'power1.inOut' }
      );
    }
  });

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={motuPatluRef} className="absolute bottom-2 left-0 w-36 sm:w-48 opacity-0">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/motu_patlu_run_sheet.webp"
          alt="Motu and Patlu occasional cameo jog"
          fps={7}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

/**
 * Achievements Hall Curator:
 * Dorami cheers gently whenever a different milestone exhibit is selected.
 */
export function AchievementsActors({ exhibitKey }: { exhibitKey: string }) {
  const doramiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (doramiRef.current) {
        gsap.fromTo(
          doramiRef.current,
          { y: -12, scale: 1.08 },
          { y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.4)' }
        );
      }
    });
    return () => ctx.revert();
  }, [exhibitKey]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={doramiRef} className="hidden sm:block absolute top-[8%] right-[4%] opacity-95">
        <Cameo id="dorami" size={88} />
      </div>
    </div>
  );
}

/**
 * Sunset Finale Actors:
 * Peaceful Squirtle watching dusk & occasional Zig/Sharko sunset pass (pauses when offscreen).
 */
export function ContactActors() {
  const zigSharkoRef = useRef<HTMLDivElement>(null);

  const layerRef = useActors(() => {
    if (zigSharkoRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 16, delay: 0.5 });
      tl.fromTo(
        zigSharkoRef.current,
        { xPercent: -105, x: 0, opacity: 0 },
        { x: '104vw', xPercent: 0, opacity: 1, duration: 12, ease: 'power1.inOut' }
      );
    }
  });

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div className="hidden sm:block absolute top-[12%] left-[3%] opacity-90">
        <Cameo id="squirtle" size={78} />
      </div>

      <div ref={zigSharkoRef} className="absolute bottom-2 left-0 w-36 sm:w-48 opacity-0">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/zig_sharko_sheet.webp"
          alt="Zig and Sharko sunset beach chase"
          fps={7}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
