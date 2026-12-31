import { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  RotateCcw,
  ArrowUp,
  Sparkles,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import {
  KineticReveal,
  KineticWordDrop,
  ScrollCameraFrame,
} from '../fx/KineticText';
import { ContactActors, InteractiveTitleBuddy } from '../characters/CartoonSectionActors';
import { Cameo } from '../characters/Cameo';
import { soundEngine } from '../../audio/soundEngine';

interface SunsetContactProps {
  onReplayIntro: () => void;
  onBackToTop: () => void;
  collected: boolean;
  onCollect: (id: string) => void;
}

export function SunsetContact({
  onReplayIntro,
  onBackToTop,
  collected,
  onCollect,
}: SunsetContactProps) {
  const [copied, setCopied] = useState(false);
  const [wishSent, setWishSent] = useState(false);
  const [emailHovered, setEmailHovered] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      soundEngine.play('pop', 0.55);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE_DATA.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-[92dvh] pt-28 pb-16 px-5 sm:px-10 overflow-hidden flex flex-col justify-between"
      style={{
        background: 'linear-gradient(180deg, #FDE047 0%, #F59E0B 48%, #78350F 86%, #1C1406 100%)',
      }}
    >
      {/* Chapter 06 Distinct Environment: Sunlit Coastal Hilltop Bench */}
      <img
        loading="lazy"
        decoding="async"
        src="/assets/scenes/scene-sunset-hilltop.webp"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-28 mix-blend-multiply z-0"
      />

      <ContactActors />

      <AmbientParticlesCanvas
        mode="fireflies"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      <ScrollCameraFrame className="relative z-20 mx-auto max-w-[1440px] w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1406]/25 pb-4 mb-12">
          <KineticReveal direction="left">
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#1C1406]">
              FINAL CHAPTER // ENVIRONMENT: SUNSET HILLTOP
            </span>
          </KineticReveal>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('starWish', 0.65);
                setWishSent(true);
                window.setTimeout(() => setWishSent(false), 2200);
              }}
              className="ink-stamp bg-[#FFFDF0]/85 text-[#1C1406] cursor-pointer hover:bg-[#FFD52E]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>{wishSent ? 'Paper Wish Launched!' : 'Paper Firefly Wish'}</span>
            </button>

            <CollectibleOrb
              id="shard-sunset"
              label="Golden Finale Star Shard"
              collected={collected}
              onCollect={onCollect}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#1C1406] leading-[0.86]">
              <KineticWordDrop text="EVERY ADVENTURE STARTS SOMEWHERE." />
              <span className="block text-[#FFFDF0] mt-2 drop-shadow-[0_6px_24px_rgba(28,20,6,0.35)]">
                <KineticWordDrop text="MAYBE OUR NEXT ONE STARTS HERE." />
              </span>
            </h2>

            <p className="mt-6 text-lg sm:text-xl font-bold text-[#1C1406]/85 max-w-2xl">
              Open to software engineering internships, full-stack collaborations, AI/ML builds, and ambitious creative products.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Send className="w-16 h-16 text-[#FFFDF0] animate-paper-drift opacity-80" />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t-2 border-[#1C1406] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="relative flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onMouseEnter={() => setEmailHovered(true)}
              onMouseLeave={() => setEmailHovered(false)}
              onFocus={() => setEmailHovered(true)}
              onBlur={() => setEmailHovered(false)}
              onClick={handleCopyEmail}
              className="editorial-action text-left group"
            >
              <span className="font-display text-3xl sm:text-5xl text-[#FFFDF0] group-hover:text-[#FFD52E] transition-colors break-all">
                {PROFILE_DATA.contact.email}
              </span>
              <span className="ink-stamp bg-[#FFD52E] text-[#1C1406] shrink-0">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </span>
            </button>
            <div className="hidden sm:block">
              <InteractiveTitleBuddy
                active={emailHovered}
                cameoId="psyduck"
                caption="Say hello!"
                size={54}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-display text-2xl tracking-wider text-[#FFFDF0]">
            <a
              href={`mailto:${PROFILE_DATA.contact.email}?subject=Hello%20Soham%20—%20From%20SOHAMVERSE`}
              className="editorial-action hover:text-[#FFD52E]"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL</span>
            </a>

            <a
              href={PROFILE_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-action hover:text-[#FFD52E]"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-action hover:text-[#FFD52E]"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PROFILE_DATA.contact.email}?subject=Resume%20Request%20—%20Soham%20Magar`}
              className="editorial-action hover:text-[#FFD52E]"
            >
              <span>RÉSUMÉ PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FEF3C7]">
          <button
            type="button"
            onClick={onReplayIntro}
            className="editorial-action hover:text-[#FFD52E]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Intro Video</span>
          </button>

          <button
            type="button"
            onClick={onBackToTop}
            className="editorial-action hover:text-[#FFD52E]"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Beginning</span>
          </button>
        </div>
      </ScrollCameraFrame>

      <footer className="relative z-20 mx-auto max-w-4xl w-full mt-16 pt-6 border-t border-[#FFFDF0]/25 text-center">
        {/* Tom & Jerry peeking flush atop the footer rule */}
        <div className="hidden sm:block absolute -top-[84px] right-4 pointer-events-none">
          <Cameo id="tom_jerry" size={108} />
        </div>
        <p className="font-display text-3xl sm:text-4xl tracking-[0.12em] text-[#FFD52E]">
          Created by Soham Magar.
        </p>
        <p className="mt-1 font-heading text-sm font-semibold text-[#FEF3C7]">
          Powered by curiosity.
        </p>
        <p className="mt-1 font-display text-xl tracking-[0.2em] text-[#FDE68A]">
          To be continued...
        </p>
      </footer>
    </section>
  );
}
