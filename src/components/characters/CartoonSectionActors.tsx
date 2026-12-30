import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Section-scoped continuously animated transparent cartoon actors.
 * Distributed across different pages/sections (never pinned fixed on every screen).
 */
export function HeroSkyActors() {
  const doraemonRef = useRef<HTMLDivElement>(null);
  const moltresRef = useRef<HTMLDivElement>(null);
  const ashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (doraemonRef.current) {
        gsap.fromTo(
          doraemonRef.current,
          { x: '-12vw', y: 0, rotation: 7 },
          { x: '108vw', y: 36, rotation: -5, duration: 20, repeat: -1, ease: 'none' }
        );
        gsap.to(doraemonRef.current, {
          y: '+=20',
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (moltresRef.current) {
        gsap.to(moltresRef.current, {
          y: -18,
          x: -14,
          rotation: 3,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (ashRef.current) {
        gsap.to(ashRef.current, {
          y: -14,
          rotation: -2,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Doraemon flying high in upper sky gap above hero title */}
      <div ref={doraemonRef} className="absolute top-16 left-0 w-20 sm:w-24 opacity-90">
        <div className="mx-auto flex flex-col items-center -mb-2 relative z-10">
          <div className="w-12 sm:w-14 h-1.5 rounded-full bg-[#F59E0B] border border-[#1C1406] animate-copter" />
          <div className="w-1.5 h-2.5 bg-[#78350F]" />
        </div>
        <img src="/assets/cartoons/sprites/doraemon.png" alt="" className="w-full h-auto" />
      </div>

      {/* Moltres soaring top-right */}
      <div ref={moltresRef} className="hidden md:block absolute top-24 right-8 w-28 opacity-80">
        <img src="/assets/cartoons/sprites/poke-moltres.png" alt="" className="w-full h-auto" />
      </div>

      {/* Ash Ketchum bottom-right subtle hero cameo */}
      <div ref={ashRef} className="hidden lg:block absolute bottom-8 right-10 w-36 opacity-55">
        <img src="/assets/cartoons/sprites/ash-throw.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}

export function StoryActors() {
  const shinchanRef = useRef<HTMLDivElement>(null);
  const bheemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (shinchanRef.current) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.0 });
        tl.fromTo(shinchanRef.current, { x: 96, rotation: -20 }, { x: 12, rotation: -14, duration: 0.85, ease: 'back.out(1.6)' })
          .to(shinchanRef.current, { rotation: -22, duration: 0.45, yoyo: true, repeat: 3 })
          .to(shinchanRef.current, { x: 100, duration: 0.75, ease: 'power2.in' });
      }
      if (bheemRef.current) {
        gsap.to(bheemRef.current, {
          y: -22,
          rotation: 3,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={shinchanRef} className="absolute top-28 right-0 w-24 sm:w-28 opacity-90">
        <img src="/assets/cartoons/sprites/shinchan.png" alt="" className="w-full h-auto" />
      </div>
      <div ref={bheemRef} className="hidden xl:block absolute bottom-12 left-4 w-24 opacity-70">
        <img src="/assets/cartoons/sprites/chhota-bheem-solo.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}

export function SuperpowerActors() {
  const rangerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (rangerRef.current) {
        gsap.to(rangerRef.current, {
          y: -16,
          rotation: 2,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={rangerRef} className="hidden lg:block absolute bottom-8 right-6 w-24 opacity-65">
        <img src="/assets/cartoons/sprites/yellow-ranger.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}

export function AdventuresActors() {
  const motuRef = useRef<HTMLDivElement>(null);
  const patluRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (motuRef.current && patluRef.current) {
        gsap.fromTo(patluRef.current, { x: '-10vw' }, { x: '108vw', duration: 18, repeat: -1, ease: 'none' });
        gsap.to(patluRef.current, { y: -14, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut' });

        gsap.fromTo(motuRef.current, { x: '-17vw' }, { x: '101vw', duration: 18, repeat: -1, ease: 'none' });
        gsap.to(motuRef.current, { y: -12, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 h-28 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={patluRef} className="absolute bottom-1 left-0 w-12 sm:w-16 opacity-80">
        <img src="/assets/cartoons/sprites/patlu.png" alt="" className="w-full h-auto" />
      </div>
      <div ref={motuRef} className="absolute bottom-1 left-0 w-14 sm:w-20 opacity-85">
        <img src="/assets/cartoons/sprites/motu.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}

export function AchievementsActors() {
  const tjRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (tjRef.current) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
        tl.fromTo(tjRef.current, { y: 95, rotation: 4 }, { y: 6, rotation: -3, duration: 1.0, ease: 'back.out(1.7)' })
          .to(tjRef.current, { x: 24, duration: 1.6, ease: 'sine.inOut' })
          .to(tjRef.current, { y: 100, duration: 0.85, ease: 'power2.in' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={tjRef} className="absolute bottom-0 right-4 sm:right-10 w-28 sm:w-36 opacity-90">
        <img src="/assets/cartoons/sprites/tom-and-jerry.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}

export function ContactActors() {
  const sharkoRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sharkoRef.current) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.5 });
        tl.fromTo(sharkoRef.current, { y: 110, rotation: -12 }, { y: -12, rotation: 8, duration: 1.2, ease: 'power2.out' })
          .to(sharkoRef.current, { y: 115, rotation: 20, duration: 1.1, ease: 'power2.in' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={sharkoRef} className="absolute bottom-0 left-6 sm:left-14 w-24 sm:w-32 opacity-85">
        <img src="/assets/cartoons/sprites/sharko.png" alt="" className="w-full h-auto" />
      </div>
    </div>
  );
}
