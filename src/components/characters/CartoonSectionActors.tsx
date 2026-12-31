import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SpriteSheetCanvas } from './SpriteSheetCanvas';

/**
 * Section-scoped 12-FPS animated sprite actors from Sohamverse-Sprites-v2.
 * Each character inhabits a distinct chapter with continuous motion trajectories.
 */
export function HeroSkyActors() {
  const doraemonRef = useRef<HTMLDivElement>(null);
  const gryphonRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (doraemonRef.current) {
        gsap.fromTo(
          doraemonRef.current,
          { x: '-14vw', y: 0 },
          { x: '108vw', y: 34, duration: 18, repeat: -1, ease: 'none' }
        );
        gsap.to(doraemonRef.current, {
          y: '+=18',
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (gryphonRef.current) {
        gsap.fromTo(
          gryphonRef.current,
          { x: '106vw', y: 12 },
          { x: '-18vw', y: -8, duration: 21, repeat: -1, ease: 'none' }
        );
      }

      if (pulseRef.current) {
        gsap.to(pulseRef.current, {
          y: -8,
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
      {/* Doraemon flying left-to-right across upper sky with spinning bamboo copter */}
      <div ref={doraemonRef} className="absolute top-14 left-0 w-28 sm:w-36">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/doraemon_fly_sheet.webp"
          alt="Doraemon flying with bamboo copter"
          fps={12}
          className="w-full h-auto"
        />
      </div>

      {/* Winged Gryphon soaring across high sky */}
      <div ref={gryphonRef} className="hidden md:block absolute top-24 left-0 w-32 sm:w-40 opacity-85">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/alternates/gryphon_fly_sheet.webp"
          alt="Gryphon flying across sky"
          fps={12}
          flipX
          className="w-full h-auto"
        />
      </div>

      {/* Pulse hero activating wrist device in open lower-center/right negative space */}
      <div ref={pulseRef} className="hidden xl:block absolute bottom-6 right-10 w-36 opacity-85">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/alternates/pulse_action_sheet.webp"
          alt="Animated wrist gadget hero"
          fps={10}
          className="w-full h-auto"
        />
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
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.8 });
        tl.fromTo(shinchanRef.current, { x: 110 }, { x: 10, duration: 0.9, ease: 'back.out(1.5)' })
          .to(shinchanRef.current, { x: 10, duration: 3.4 })
          .to(shinchanRef.current, { x: 115, duration: 0.8, ease: 'power2.in' });
      }
      if (bheemRef.current) {
        gsap.to(bheemRef.current, {
          y: -14,
          duration: 1.5,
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
      {/* Shinchan peeking and doing his 6-frame wiggle dance on right edge */}
      <div ref={shinchanRef} className="absolute top-32 right-0 w-28 sm:w-36">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/shinchan_dance_sheet.webp"
          alt="Shinchan dancing playfully"
          fps={12}
          className="w-full h-auto"
        />
      </div>

      {/* Chhota Bheem leaping on left lower margin */}
      <div ref={bheemRef} className="hidden xl:block absolute bottom-10 left-4 w-32 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/bheem_jump_sheet.webp"
          alt="Chhota Bheem jumping"
          fps={12}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function SuperpowerActors() {
  const rangersRef = useRef<HTMLDivElement>(null);
  const ben10Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (rangersRef.current) {
        gsap.to(rangersRef.current, {
          y: -10,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (ben10Ref.current) {
        gsap.to(ben10Ref.current, {
          y: -8,
          rotation: 3,
          duration: 2.0,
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
      {/* Ben 10 rotating emerald badge on top-right flank */}
      <div ref={ben10Ref} className="hidden md:block absolute top-28 right-8 w-24 sm:w-28 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/ben10_action_sheet.webp"
          alt="Ben 10 Alien Force animated badge"
          fps={10}
          className="w-full h-auto"
        />
      </div>

      {/* Super Megaforce Power Rangers morphing on lower-right flank */}
      <div ref={rangersRef} className="hidden lg:block absolute bottom-6 right-8 w-44 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/power_rangers_sheet.webp"
          alt="Power Rangers Super Megaforce morphing stances"
          fps={10}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function AdventuresActors() {
  const motuPatluRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (motuPatluRef.current) {
        gsap.fromTo(
          motuPatluRef.current,
          { x: '-16vw' },
          { x: '108vw', duration: 17, repeat: -1, ease: 'none' }
        );
      }
      if (sparkRef.current) {
        gsap.fromTo(
          sparkRef.current,
          { x: '108vw' },
          { x: '-14vw', duration: 13, repeat: -1, ease: 'none' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Spark running playfully mid-section */}
      <div ref={sparkRef} className="absolute top-[46%] left-0 w-24 sm:w-28 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/alternates/spark_run_sheet.webp"
          alt="Electric spark runner"
          fps={14}
          flipX
          className="w-full h-auto"
        />
      </div>

      {/* Motu & Patlu running together along lower edge */}
      <div ref={motuPatluRef} className="absolute bottom-2 left-0 w-36 sm:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/motu_patlu_run_sheet.webp"
          alt="Motu and Patlu running"
          fps={12}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function AchievementsActors() {
  const chaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (chaseRef.current) {
        gsap.fromTo(
          chaseRef.current,
          { x: '-18vw' },
          { x: '108vw', duration: 15, repeat: -1, ease: 'none' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-1 h-32 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={chaseRef} className="absolute bottom-0 left-0 w-36 sm:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/alternates/cat_chipmunk_chase_sheet.webp"
          alt="Cat and chipmunk slapstick chase"
          fps={12}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function ContactActors() {
  const zigSharkoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (zigSharkoRef.current) {
        gsap.fromTo(
          zigSharkoRef.current,
          { x: '-18vw' },
          { x: '108vw', duration: 16, repeat: -1, ease: 'none' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 h-32 overflow-hidden select-none z-10" aria-hidden="true">
      <div ref={zigSharkoRef} className="absolute bottom-0 left-0 w-36 sm:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/zig_sharko_sheet.webp"
          alt="Zig and Sharko running across horizon"
          fps={12}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
