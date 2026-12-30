import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed Paper Trail SVG ribbon & drifting paper planes connecting the entire website.
 */
export function PaperTrailOverlay() {
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      if (planeRef.current) {
        gsap.to(planeRef.current, {
          y: 260,
          x: 60,
          rotation: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Full-Height Winding Adventure Paper-Trail Path */}
      <svg
        viewBox="0 0 1200 4800"
        preserveAspectRatio="none"
        className="w-full h-full opacity-45"
      >
        <path
          ref={pathRef}
          d="M 180 280 C 980 480, 140 920, 960 1320 C 1100 1760, 180 2180, 940 2640 C 1080 3100, 160 3560, 920 4020 C 1040 4320, 420 4580, 620 4750"
          fill="none"
          stroke="#B45309"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 180 280 C 980 480, 140 920, 960 1320 C 1100 1760, 180 2180, 940 2640 C 1080 3100, 160 3560, 920 4020 C 1040 4320, 420 4580, 620 4750"
          fill="none"
          stroke="#D97706"
          strokeWidth="1.5"
          strokeDasharray="10 14"
          opacity="0.6"
        />

        {/* Origami Paper Plane Traveling Along Scroll */}
        <g ref={planeRef} transform="translate(860, 420)">
          <polygon
            points="0,12 46,0 16,28 24,14"
            fill="#FFFDF5"
            stroke="#B45309"
            strokeWidth="2.2"
          />
          <polygon
            points="16,28 46,0 26,22"
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="1.8"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Tactile Torn Paper / Parchment Edge Divider between chapters.
 */
export function TornPaperDivider({
  topColor,
  bottomColor,
  flip = false,
}: {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}) {
  return (
    <div
      className="relative w-full h-10 sm:h-14 overflow-hidden select-none pointer-events-none"
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className={`w-full h-full ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,0 L1440,0 L1440,34 L1360,48 L1270,28 L1160,52 L1045,30 L940,54 L820,26 L710,49 L590,29 L470,56 L360,31 L240,50 L125,27 L0,46 Z"
          fill={topColor}
        />
        <path
          d="M0,46 L125,27 L240,50 L360,31 L470,56 L590,29 L710,49 L820,26 L940,54 L1045,30 L1160,52 L1270,28 L1360,48 L1440,34"
          fill="none"
          stroke="rgba(180,83,9,0.22)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
