import { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  FileText,
  RotateCcw,
  ArrowUp,
  Sparkles,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { AmbientParticlesCanvas } from '../fx/CartoonFX';
import { CollectibleOrb } from '../fx/CollectibleOrb';
import { KineticReveal, KineticWordDrop } from '../fx/KineticText';
import { TiltGlassCard } from '../fx/TiltGlassCard';
import { ContactActors } from '../characters/CartoonSectionActors';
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
      className="relative min-h-[90dvh] pt-24 pb-16 px-4 sm:px-8 overflow-hidden flex flex-col justify-between"
      style={{
        background: 'linear-gradient(180deg, #FDE047 0%, #F59E0B 48%, #78350F 86%, #1C1406 100%)',
      }}
    >
      <ContactActors />

      <AmbientParticlesCanvas
        mode="fireflies"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      <button
        type="button"
        onClick={() => {
          soundEngine.play('starWish', 0.65);
          setWishSent(true);
          window.setTimeout(() => setWishSent(false), 2200);
        }}
        className="absolute top-24 right-[8%] z-20 flex items-center gap-1.5 rounded-full yellow-nav-pill px-3.5 py-1.5 text-xs font-bold text-[#1C1406] cursor-pointer hover:scale-105 transition-transform"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
        <span>{wishSent ? 'Paper Wish Launched!' : 'Send Paper Wish ★'}</span>
      </button>

      <div className="relative z-20 mx-auto max-w-5xl w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <KineticReveal direction="left">
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#1C1406]">
              FINAL CHAPTER // LAUNCHPAD &amp; CREDITS
            </span>
          </KineticReveal>

          <CollectibleOrb
            id="shard-sunset"
            label="Golden Finale Star Shard"
            collected={collected}
            onCollect={onCollect}
          />
        </div>

        <KineticReveal direction="up" delay={0.1}>
          <TiltGlassCard className="p-7 sm:p-11">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-4xl sm:text-6xl text-[#1C1406] leading-none">
                <KineticWordDrop text="EVERY ADVENTURE STARTS SOMEWHERE." />
                <span className="block text-[#D97706] mt-1">
                  <KineticWordDrop text="MAYBE OUR NEXT ONE STARTS HERE." />
                </span>
              </h2>
              <Send className="hidden sm:block w-10 h-10 text-[#EA580C] animate-paper-drift shrink-0" />
            </div>

            <p className="mt-4 text-base sm:text-lg font-semibold text-[#4A3B18] max-w-xl">
              Open to software engineering internships, full-stack collaborations, AI/ML builds, and creative developer projects.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="yellow-btn flex items-center gap-2 rounded-xl bg-[#FFD52E] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1C1406]"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Email!' : PROFILE_DATA.contact.email}</span>
              </button>

              <a
                href={`mailto:${PROFILE_DATA.contact.email}?subject=Hello%20Soham%20—%20From%20SOHAMVERSE`}
                className="yellow-btn flex items-center gap-2 rounded-xl bg-[#1C1406] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFD52E]"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <a
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="yellow-btn yellow-nav-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1C1406]"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="yellow-btn yellow-nav-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1C1406]"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.contact.email}?subject=Resume%20Request%20—%20Soham%20Magar`}
                className="yellow-btn yellow-nav-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4A3B18]"
              >
                <FileText className="w-4 h-4" />
                <span>Request Résumé PDF</span>
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-[#D97706]/25 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onReplayIntro}
                className="yellow-btn yellow-nav-pill flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#1C1406]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro Video</span>
              </button>

              <button
                type="button"
                onClick={onBackToTop}
                className="yellow-btn yellow-nav-pill flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#1C1406]"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Beginning</span>
              </button>
            </div>
          </TiltGlassCard>
        </KineticReveal>
      </div>

      <footer className="relative z-20 mx-auto max-w-4xl w-full mt-16 pt-6 border-t border-[#FFFDF0]/20 text-center">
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
