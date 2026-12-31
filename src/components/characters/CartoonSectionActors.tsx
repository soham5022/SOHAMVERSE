import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SpriteSheetCanvas } from './SpriteSheetCanvas';
import { Cameo, useVisitRotatedCameo } from './Cameo';

/**
 * Hero Sky Ensemble:
 * Varied sizes (68px Butterfree -> 108px Pidgeot -> 176px Doraemon) & positions across open sky margins.
 * Normal relaxed motion speeds; zero CSS filter blur lag on moving sprites.
 */
export function HeroSkyActors() {
  const doraemonRef = useRef<HTMLDivElement>(null);
  const pidgeotRef = useRef<HTMLDivElement>(null);
  const butterfreeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (doraemonRef.current) {
        gsap.fromTo(
          doraemonRef.current,
          { x: '-16vw', y: 0 },
          { x: '108vw', y: 28, duration: 30, repeat: -1, ease: 'none' }
        );
        gsap.to(doraemonRef.current, {
          y: '+=16',
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (pidgeotRef.current) {
        gsap.fromTo(
          pidgeotRef.current,
          { x: '10vw', y: 0 },
          { x: '-18vw', y: 14, duration: 16, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
      }

      if (butterfreeRef.current) {
        gsap.to(butterfreeRef.current, {
          y: -14,
          x: 12,
          duration: 3.8,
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
      {/* Large foreground flyer gliding calmly */}
      <div ref={doraemonRef} className="absolute top-[11%] left-0 w-28 sm:w-40 md:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/doraemon_fly_sheet.webp"
          alt="Doraemon flying with bamboo copter"
          fps={7}
          className="w-full h-auto"
        />
      </div>

      {/* Tiny upper-left companion butterfly */}
      <div ref={butterfreeRef} className="hidden sm:block absolute top-[21%] left-[3%]">
        <Cameo id="butterfree" size={68} />
      </div>

      {/* Medium upper-right soaring bird */}
      <div ref={pidgeotRef} className="hidden md:block absolute top-[18%] right-[6%] opacity-90">
        <Cameo id="pidgeot" size={108} flipX />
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
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.6 });
        tl.fromTo(shinchanRef.current, { x: 140 }, { x: 14, duration: 1.35, ease: 'power2.out' })
          .to(shinchanRef.current, { x: 14, duration: 4.4 })
          .to(shinchanRef.current, { x: 140, duration: 1.2, ease: 'power2.in' });
      }
      if (bheemRef.current) {
        gsap.to(bheemRef.current, {
          y: -14,
          duration: 3.2,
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
      {/* Upper-right corner: medium Eevee badge */}
      <div className="absolute top-[7%] right-[7%] sm:right-[14%] opacity-95">
        <Cameo id="eevee" size={94} />
      </div>

      {/* Wide right-edge peek: large Shinchan dancing */}
      <div ref={shinchanRef} className="absolute top-[42%] right-0 w-32 sm:w-44 md:w-48">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/shinchan_dance_sheet.webp"
          alt="Shinchan dancing playfully"
          fps={7}
          className="w-full h-auto"
        />
      </div>

      {/* Lower-left pillar area: medium-tall Chhota Bheem */}
      <div ref={bheemRef} className="hidden lg:block absolute bottom-10 left-[2%] w-28 xl:w-36 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/bheem_jump_sheet.webp"
          alt="Chhota Bheem jumping"
          fps={7}
          className="w-full h-auto"
        />
      </div>

      {/* Tiny lower-right open space companion */}
      <div className="hidden md:block absolute bottom-[12%] right-[5%]">
        <Cameo id="togepi" size={68} />
      </div>

      {/* Wide desktop perimeter accents */}
      <div className="hidden xl:block absolute top-[20%] left-[2%] opacity-90">
        <Cameo id="shinchan_rain" size={86} />
      </div>
      <div className="hidden xl:block absolute top-[67%] right-[3%] opacity-85">
        <Cameo id="jaggu" size={80} />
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
        gsap.to(rangersRef.current, { y: -12, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
      if (ben10Ref.current) {
        gsap.to(ben10Ref.current, { y: -9, rotation: 2.5, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-left lightning sentinel */}
      <div className="hidden lg:block absolute top-[15%] left-[3%]">
        <Cameo id="zapdos" size={112} />
      </div>

      {/* Top-right compact Ben 10 badge */}
      <div ref={ben10Ref} className="hidden sm:block absolute top-[11%] right-[8%] w-20 md:w-28 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/ben10_action_sheet.webp"
          alt="Ben 10 Alien Force animated badge"
          fps={6}
          className="w-full h-auto"
        />
      </div>

      {/* Hero-scale large Power Rangers Duo on bottom-right */}
      <div ref={rangersRef} className="hidden md:block absolute bottom-3 right-[3%] w-44 lg:w-56 xl:w-60 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/power_rangers_sheet.webp"
          alt="Power Rangers Super Megaforce morphing stances"
          fps={6}
          className="w-full h-auto"
        />
      </div>

      {/* Contrast lower-left small grass companion & tiny dial spinner */}
      <div className="hidden xl:block absolute bottom-[18%] left-[2%]">
        <Cameo id="bulbasaur" size={84} />
      </div>
      <div className="hidden md:block absolute bottom-[7%] left-[24%] opacity-90">
        <Cameo id="staryu" size={70} />
      </div>
      <div className="hidden xl:block absolute top-[10%] right-[24%] opacity-90">
        <Cameo id="jhatka" size={88} />
      </div>
    </div>
  );
}

export function AdventuresActors() {
  const motuPatluRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (motuPatluRef.current) {
        gsap.fromTo(motuPatluRef.current, { x: '-18vw' }, { x: '106vw', duration: 28, repeat: -1, ease: 'none' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-right pocket gadget emblem */}
      <div className="absolute top-[6%] right-[4%] opacity-95">
        <Cameo id="doraemon" size={96} />
      </div>

      {/* Mid-left atmospheric spirit near TraceNet chapter */}
      <div className="hidden lg:block absolute top-[46%] left-[2%] opacity-85">
        <Cameo id="gastly" size={86} />
      </div>

      {/* Lower-left officer accent */}
      <div className="hidden xl:block absolute bottom-[16%] left-[3%] opacity-90">
        <Cameo id="chingum" size={76} />
      </div>

      {/* Large duo jogging unhurriedly along bottom ground */}
      <div ref={motuPatluRef} className="absolute bottom-2 left-0 w-36 sm:w-48 md:w-52">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/motu_patlu_run_sheet.webp"
          alt="Motu and Patlu jogging"
          fps={7}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function AchievementsActors() {
  const bonusId = useVisitRotatedCameo(['eevee', 'togepi', 'bulbasaur', 'pidgeot']);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-right Dorami celebration emblem */}
      <div className="absolute top-[7%] right-[4%] opacity-95">
        <Cameo id="dorami" size={92} />
      </div>

      {/* Return-visit rotating small companion along lower-left gallery edge */}
      <div className="hidden md:block absolute bottom-8 left-[3%] opacity-90">
        <Cameo id={bonusId} size={74} />
      </div>
    </div>
  );
}

export function ContactActors() {
  const zigSharkoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (zigSharkoRef.current) {
        gsap.fromTo(zigSharkoRef.current, { x: '-18vw' }, { x: '106vw', duration: 26, repeat: -1, ease: 'none' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-left bubble buddy */}
      <div className="hidden sm:block absolute top-[12%] left-[3%] opacity-90">
        <Cameo id="squirtle" size={82} />
      </div>

      {/* Mid-right compact thinking Psyduck */}
      <div className="hidden md:block absolute top-[38%] right-[3%] opacity-90">
        <Cameo id="psyduck" size={74} />
      </div>

      {/* Lower-left warm Chutki badge on large screens */}
      <div className="hidden xl:block absolute bottom-[14%] left-[3%] opacity-90">
        <Cameo id="chutki" size={88} />
      </div>

      {/* Large duo chasing calmly along bottom sunset shore */}
      <div ref={zigSharkoRef} className="absolute bottom-2 left-0 w-36 sm:w-48 md:w-52">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/zig_sharko_sheet.webp"
          alt="Zig and Sharko beach chase"
          fps={7}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
