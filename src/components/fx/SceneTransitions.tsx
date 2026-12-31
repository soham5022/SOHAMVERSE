import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * 01 -> 02: Parting daytime clouds revealing Soham's sunlit Childhood Bedroom.
 */
export function CloudWindowTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const leftCloudRef = useRef<SVGGElement>(null);
  const rightCloudRef = useRef<SVGGElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (leftCloudRef.current) {
        gsap.fromTo(
          leftCloudRef.current,
          { xPercent: 8 },
          {
            xPercent: -26,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
      }
      if (rightCloudRef.current) {
        gsap.fromTo(
          rightCloudRef.current,
          { xPercent: -8 },
          {
            xPercent: 26,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
      }
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { scale: 0.88, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 40%', scrub: 0.9 },
          }
        );
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full h-24 sm:h-32 overflow-hidden bg-gradient-to-b from-[#FEF3C7] via-[#FFF9DB] to-[#FFF8D6] flex items-center justify-center select-none pointer-events-none"
    >
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <g ref={leftCloudRef} fill="#FFFDF4" stroke="#B45309" strokeOpacity="0.22" strokeWidth="2">
          <path d="M-60,120 Q80,35 230,70 Q360,20 490,82 Q590,65 650,125 Z" />
        </g>
        <g ref={rightCloudRef} fill="#FFFDF4" stroke="#B45309" strokeOpacity="0.22" strokeWidth="2">
          <path d="M790,125 Q900,45 1030,80 Q1160,18 1310,68 Q1420,45 1510,120 Z" />
        </g>
      </svg>

      <div
        ref={badgeRef}
        className="relative z-10 px-4 py-1 border border-[#1C1406]/25 bg-[#FFFDF0]/90 text-[10px] sm:text-xs font-black uppercase tracking-[0.26em] text-[#78350F]"
      >
        SCENE CUT 02 // ENTERING ORIGIN BEDROOM
      </div>
    </div>
  );
}

/**
 * 02 -> 03: Diagonal wrist-device flash slash cutting into the Transformation Arena.
 */
export function WarpWatchTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (slashRef.current) {
        gsap.fromTo(
          slashRef.current,
          { scaleX: 0.15 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 35%', scrub: 0.85 },
          }
        );
      }
      if (coreRef.current) {
        gsap.fromTo(
          coreRef.current,
          { rotation: -90 },
          {
            rotation: 90,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full h-24 sm:h-28 overflow-hidden bg-gradient-to-b from-[#FFFBEB] via-[#FEF08A] to-[#FDE68A] flex items-center justify-center select-none pointer-events-none"
    >
      <div
        ref={slashRef}
        className="w-full h-[3px] bg-[#1C1406]/35 origin-center relative flex items-center justify-center"
      />
      <div className="absolute flex items-center gap-3 px-4 py-1.5 bg-[#1C1406] text-[#FFD52E] text-[10px] sm:text-xs font-black uppercase tracking-[0.26em]">
        <svg viewBox="0 0 32 32" className="w-4 h-4 shrink-0">
          <g ref={coreRef} style={{ transformOrigin: '16px 16px' }}>
            <circle cx="16" cy="16" r="12" fill="none" stroke="#FFD52E" strokeWidth="2.5" strokeDasharray="5 3" />
            <polygon points="16,8 22,16 16,24 10,16" fill="#FFD52E" />
          </g>
        </svg>
        <span>SCENE CUT 03 // TRANSFORMATION ARENA</span>
      </div>
    </div>
  );
}

/**
 * 03 -> 04: Concentric golden portal rings opening into the Multiverse Archipelago.
 */
export function PortalArchipelagoTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (ringRef.current) {
        gsap.fromTo(
          ringRef.current,
          { scale: 0.45, opacity: 0.3 },
          {
            scale: 1.05,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 1 },
          }
        );
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full h-24 sm:h-32 overflow-hidden bg-gradient-to-b from-[#FEF08A] via-[#FEF9C3] to-[#FFFBEB] flex items-center justify-center select-none pointer-events-none"
    >
      <div
        ref={ringRef}
        className="w-[420px] sm:w-[680px] h-14 rounded-full border-2 border-dashed border-[#D97706]/55 flex items-center justify-center"
      >
        <div className="px-5 py-1 rounded-full bg-[#FFD52E] border border-[#1C1406] text-[10px] sm:text-xs font-black uppercase tracking-[0.26em] text-[#1C1406]">
          PORTAL JUMP 04 // PROJECT ARCHIPELAGO
        </div>
      </div>
    </div>
  );
}

/**
 * 04 -> 05: Gallery light sweep unveiling the HQ Achievements Exhibition Wall.
 */
export function SpotlightCurtainTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const beamLeftRef = useRef<HTMLDivElement>(null);
  const beamRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (beamLeftRef.current) {
        gsap.fromTo(
          beamLeftRef.current,
          { rotate: -22, xPercent: -12 },
          {
            rotate: -6,
            xPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom 20%', scrub: 1 },
          }
        );
      }
      if (beamRightRef.current) {
        gsap.fromTo(
          beamRightRef.current,
          { rotate: 22, xPercent: 12 },
          {
            rotate: 6,
            xPercent: -4,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom 20%', scrub: 1 },
          }
        );
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full h-24 sm:h-28 overflow-hidden bg-gradient-to-b from-[#FDE68A] via-[#FEF3C7] to-[#FDE68A] flex items-center justify-center select-none pointer-events-none"
    >
      <div
        ref={beamLeftRef}
        className="absolute -top-6 left-[18%] w-24 h-40 bg-gradient-to-b from-[#FFD52E]/50 to-transparent"
      />
      <div
        ref={beamRightRef}
        className="absolute -top-6 right-[18%] w-24 h-40 bg-gradient-to-b from-[#FFD52E]/50 to-transparent"
      />
      <div className="relative z-10 border-y border-[#1C1406]/30 px-6 py-1.5 bg-[#FFFDF0]/85 text-[10px] sm:text-xs font-black uppercase tracking-[0.26em] text-[#78350F]">
        SCENE CUT 05 // HQ EXHIBITION GALLERY
      </div>
    </div>
  );
}

/**
 * 05 -> 06: Layered ridges dissolving into golden dusk above the Sunset Hilltop.
 */
export function DuskHorizonTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ridgeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (ridgeRef.current) {
        gsap.fromTo(
          ridgeRef.current,
          { y: 18 },
          {
            y: -6,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 30%', scrub: 1 },
          }
        );
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full h-24 sm:h-32 overflow-hidden bg-gradient-to-b from-[#FFFDF0] via-[#FDE68A] to-[#FDE047] flex items-center justify-center select-none pointer-events-none"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-20">
        <path
          ref={ridgeRef}
          d="M0,120 L0,76 Q220,25 480,68 T960,55 T1440,72 L1440,120 Z"
          fill="#FDE047"
          stroke="#B45309"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
      </svg>
      <div className="relative z-10 px-4 py-1 bg-[#1C1406] text-[#FFD52E] text-[10px] sm:text-xs font-black uppercase tracking-[0.26em]">
        FINAL EPISODE 06 // SUNSET HILLTOP
      </div>
    </div>
  );
}
