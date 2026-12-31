import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SpriteSheetCanvas } from './SpriteSheetCanvas';
import { Cameo, useVisitRotatedCameo } from './Cameo';

// Pause every tween in an off-screen scene, retaining its local timeline.
function useActors(setup: () => void) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const context = gsap.context(setup, el);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      const pause = !visible || motion.matches || document.hidden;
      for (const tween of context.getTweens()) {
        if (tween.parent instanceof gsap.core.Timeline && tween.parent !== gsap.globalTimeline)
          tween.parent.paused(pause);
        else tween.paused(pause);
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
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
export function HeroSkyActors() {
  const doraemonRef = useRef<HTMLDivElement>(null);
  const pidgeotRef = useRef<HTMLDivElement>(null);
  const butterfreeRef = useRef<HTMLDivElement>(null);

  const layer = useActors(() => {
      if (doraemonRef.current) {
        gsap.fromTo(
          doraemonRef.current,
          { xPercent: -105, x: 0 },
          { x: '102vw', xPercent: 0, duration: 38, repeat: -1, ease: 'none' }
        );
        gsap.to(doraemonRef.current, {
          y: 14,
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
          { xPercent: 0, x: '-13vw', y: 14, duration: 22, repeat: -1, yoyo: true, ease: 'sine.inOut' }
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

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Large foreground flyer gliding calmly */}
      <div ref={doraemonRef} className="absolute top-[13%] left-0 w-24 sm:w-36 lg:w-48">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/doraemon_fly_sheet.webp"
          alt="Doraemon flying with bamboo copter"
          fps={4}
          className="w-full h-auto"
        />
      </div>

      {/* Keep the butterfly in the gap between desktop text columns */}
      <div ref={butterfreeRef} className="hidden lg:block absolute bottom-[27%] left-[46%]">
        <Cameo id="butterfree" size={50} />
      </div>

      {/* Medium upper-right soaring bird */}
      <div ref={pidgeotRef} className="hidden md:block absolute top-[32%] right-[2%] opacity-90">
        <Cameo id="pidgeot" size={120} flipX />
      </div>
    </div>
  );
}

export function StoryActors() {
  const shinchanRef = useRef<HTMLDivElement>(null);
  const bheemRef = useRef<HTMLDivElement>(null);

  const layer = useActors(() => {
      if (shinchanRef.current) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.6 });
        tl.fromTo(shinchanRef.current, { xPercent: 105 }, { xPercent: 8, duration: 1.8, ease: 'power2.out' })
          .to(shinchanRef.current, { xPercent: 8, duration: 4.4 })
          .to(shinchanRef.current, { xPercent: 105, duration: 1.6, ease: 'power2.in' });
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

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-right corner: medium Eevee badge */}
      <div className="absolute top-[9%] right-[5%] sm:right-[19%] opacity-95">
        <Cameo id="eevee" size={104} />
      </div>

      {/* Wide right-edge peek: large Shinchan dancing */}
      <div ref={shinchanRef} className="absolute top-[38%] right-0 w-20 sm:w-32 lg:w-40">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/shinchan_dance_sheet.webp"
          alt="Shinchan dancing playfully"
          fps={4}
          className="w-full h-auto"
        />
      </div>

      {/* Lower-left pillar area: medium-tall Chhota Bheem */}
      <div ref={bheemRef} className="hidden lg:block absolute bottom-10 left-[2%] w-28 xl:w-36 opacity-90">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/bheem_jump_sheet.webp"
          alt="Chhota Bheem jumping"
          fps={4.5}
          className="w-full h-auto"
        />
      </div>

      {/* Tiny lower-right open space companion */}
      <div className="hidden md:block absolute bottom-[9%] right-[12%]">
        <Cameo id="togepi" size={48} />
      </div>

      {/* Wide desktop perimeter accents */}
      <div className="hidden xl:block absolute top-[20%] left-[2%] opacity-90">
        <Cameo id="shinchan_rain" size={66} />
      </div>
      <div className="hidden xl:block absolute top-[67%] right-[3%] opacity-85">
        <Cameo id="jaggu" size={54} />
      </div>
    </div>
  );
}

export function SuperpowerActors() {
  const rangersRef = useRef<HTMLDivElement>(null);
  const ben10Ref = useRef<HTMLDivElement>(null);

  const layer = useActors(() => {
      if (rangersRef.current) {
        gsap.to(rangersRef.current, { y: -12, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
      if (ben10Ref.current) {
        gsap.to(ben10Ref.current, { y: -9, rotation: 2.5, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
  });

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-left lightning sentinel */}
      <div className="hidden lg:block absolute top-[15%] left-[3%]">
        <Cameo id="zapdos" size={116} />
      </div>

      {/* Top-right compact Ben 10 badge */}
      <div ref={ben10Ref} className="hidden sm:block absolute top-[16%] right-[5%] w-16 md:w-20 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/ben10_action_sheet.webp"
          alt="Ben 10 Alien Force animated badge"
          fps={3}
          className="w-full h-auto"
        />
      </div>

      {/* Hero-scale large Power Rangers Duo on bottom-right */}
      <div ref={rangersRef} className="hidden md:block absolute bottom-3 right-[3%] w-36 lg:w-44 xl:w-52 opacity-95">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/power_rangers_sheet.webp"
          alt="Power Rangers Super Megaforce morphing stances"
          fps={3.5}
          className="w-full h-auto"
        />
      </div>

      {/* Contrast lower-left small grass companion & tiny dial spinner */}
      <div className="hidden xl:block absolute bottom-[18%] left-[2%]">
        <Cameo id="bulbasaur" size={88} />
      </div>
      <div className="hidden md:block absolute bottom-[7%] left-[24%] opacity-90">
        <Cameo id="staryu" size={46} />
      </div>
      <div className="hidden xl:block absolute top-[10%] right-[24%] opacity-90">
        <Cameo id="jhatka" size={68} />
      </div>
    </div>
  );
}

export function AdventuresActors() {
  const motuPatluRef = useRef<HTMLDivElement>(null);

  const layer = useActors(() => {
      if (motuPatluRef.current) {
        gsap.fromTo(motuPatluRef.current, { xPercent: -105, x: 0 }, { xPercent: 0, x: '102vw', duration: 34, repeat: -1, ease: 'none' });
      }
  });

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-right pocket gadget emblem */}
      <div className="absolute top-[3%] right-[9%] opacity-95">
        <Cameo id="doraemon" size={72} />
      </div>

      {/* Mid-left atmospheric spirit near TraceNet chapter */}
      <div className="hidden lg:block absolute top-[46%] left-[2%] opacity-85">
        <Cameo id="gastly" size={108} />
      </div>

      {/* Lower-left officer accent */}
      <div className="hidden xl:block absolute bottom-[16%] left-[3%] opacity-90">
        <Cameo id="chingum" size={56} />
      </div>

      {/* Large duo jogging unhurriedly along bottom ground */}
      <div ref={motuPatluRef} className="absolute bottom-1 left-0 w-32 sm:w-44 md:w-56">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/motu_patlu_run_sheet.webp"
          alt="Motu and Patlu jogging"
          fps={5}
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
      <div className="absolute top-[13%] right-[3%] opacity-95">
        <Cameo id="dorami" size={64} />
      </div>

      {/* Return-visit rotating small companion along lower-left gallery edge */}
      <div className="hidden md:block absolute bottom-10 left-[11%] opacity-90">
        <Cameo id={bonusId} size={94} />
      </div>
    </div>
  );
}

export function ContactActors() {
  const zigSharkoRef = useRef<HTMLDivElement>(null);

  const layer = useActors(() => {
      if (zigSharkoRef.current) {
        gsap.fromTo(zigSharkoRef.current, { xPercent: -105, x: 0 }, { xPercent: 0, x: '102vw', duration: 31, repeat: -1, ease: 'none' });
      }
  });

  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10" aria-hidden="true">
      {/* Upper-left bubble buddy */}
      <div className="hidden sm:block absolute top-[12%] left-[3%] opacity-90">
        <Cameo id="squirtle" size={102} />
      </div>

      {/* Mid-right compact thinking Psyduck */}
      <div className="hidden md:block absolute top-[38%] right-[3%] opacity-90">
        <Cameo id="psyduck" size={58} />
      </div>

      {/* Lower-left warm Chutki badge on large screens */}
      <div className="hidden xl:block absolute bottom-[14%] left-[3%] opacity-90">
        <Cameo id="chutki" size={62} />
      </div>

      {/* Large duo chasing calmly along bottom sunset shore */}
      <div ref={zigSharkoRef} className="absolute bottom-3 left-0 w-28 sm:w-36 md:w-44">
        <SpriteSheetCanvas
          src="/assets/sprites-v2/zig_sharko_sheet.webp"
          alt="Zig and Sharko beach chase"
          fps={5.5}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
