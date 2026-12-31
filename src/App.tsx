import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectEpisode } from './data/portfolioData';
import { useSecretSequence } from './hooks/usePortfolioHooks';
import { soundEngine } from './audio/soundEngine';
import { registerTargetScroller, updateScrollMetrics } from './utils/scrollState';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { BroadcastNav } from './components/ui/BroadcastNav';
import { CHAPTERS, SectionPagination } from './components/ui/SectionPagination';
import { HeroPoster } from './components/sections/HeroPoster';
import { OriginBedroom } from './components/sections/OriginBedroom';
import { SuperpowersChamber } from './components/sections/SuperpowersChamber';
import { MultiverseMap } from './components/sections/MultiverseMap';
import { TrophyRoom } from './components/sections/TrophyRoom';
import { SunsetContact } from './components/sections/SunsetContact';
import { PaperTrailOverlay } from './components/fx/PaperTrailBackground';
import {
  CloudWindowTransition,
  DuskHorizonTransition,
  PortalArchipelagoTransition,
  SpotlightCurtainTransition,
  WarpWatchTransition,
} from './components/fx/SceneTransitions';

const CaseStudyModal = lazy(() =>
  import('./components/ui/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const QuickPortfolioModal = lazy(() =>
  import('./components/ui/QuickPortfolioModal').then((m) => ({ default: m.QuickPortfolioModal }))
);
const TreasureChestModal = lazy(() =>
  import('./components/ui/EasterEggModals').then((m) => ({ default: m.TreasureChestModal }))
);
const BonusSceneModal = lazy(() =>
  import('./components/ui/EasterEggModals').then((m) => ({ default: m.BonusSceneModal }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return localStorage.getItem('sohamverse_intro_seen') !== 'true'; }
    catch { return true; }
  });
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [activeSection, setActiveSection] = useState('home');
  const [quickPortfolioOpen, setQuickPortfolioOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectEpisode | null>(null);
  const [treasureOpen, setTreasureOpen] = useState(false);
  const [bonusOpen, setBonusOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const [collectedIds, setCollectedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sohamverse_shards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return soundEngine.subscribe(setMuted);
  }, []);

  useSecretSequence(
    useCallback(() => {
      soundEngine.play('portalBurst', 0.65);
      setBonusOpen(true);
    }, [])
  );

  // Single Lenis + GSAP Ticker loop with zero React re-renders during scroll
  useEffect(() => {
    if (showIntro) return;
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
    });
    lenisRef.current = lenis;
    registerTargetScroller((id, blockCenter) => {
      const target = document.getElementById(id);
      if (!target) return;
      const offset = blockCenter ? -Math.max(40, (window.innerHeight - target.offsetHeight) * 0.25) : 0;
      lenis.scrollTo(target, { duration: 1.15, offset });
    });

    const syncScroll = () => {
      ScrollTrigger.update();
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      updateScrollMetrics(lenis.scroll, max);
    };

    lenis.on('scroll', syncScroll);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(500, 33);

    // Ensure ScrollTrigger geometry matches once main sections mount
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      syncScroll();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      registerTargetScroller(null);
      lenis.off('scroll', syncScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [showIntro]);

  useEffect(() => {
    if (showIntro) return;
    const ids = CHAPTERS.map((c) => c.id);
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
              if (id === 'home') soundEngine.playAmbient('day');
            }
          });
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [showIntro]);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Keyboard PageUp / PageDown chapter pagination
  useEffect(() => {
    if (showIntro) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'PageDown' && e.key !== 'PageUp') return;
      const idx = CHAPTERS.findIndex((c) => c.id === activeSection);
      if (idx === -1) return;
      e.preventDefault();
      const next = e.key === 'PageDown' ? Math.min(CHAPTERS.length - 1, idx + 1) : Math.max(0, idx - 1);
      handleNavigate(CHAPTERS[next].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showIntro, activeSection, handleNavigate]);

  const handleReplayIntro = () => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  };

  const handleCollectShard = useCallback((id: string) => {
    setCollectedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem('sohamverse_shards', JSON.stringify(next));
      return next;
    });
  }, []);

  const shardSet = useMemo(() => new Set(collectedIds), [collectedIds]);

  return (
    <div className="min-h-screen bg-[#FFFDF0] text-[#1C1406]">
      {showIntro && (
        <CinematicIntro
          onComplete={() => {
            setShowIntro(false);
            soundEngine.playAmbient('day');
          }}
        />
      )}

      {!showIntro && (
        <>
          <BroadcastNav
            activeSection={activeSection}
            onNavigate={handleNavigate}
            muted={muted}
            onToggleMute={() => soundEngine.toggleMute()}
            onOpenQuickMode={() => setQuickPortfolioOpen(true)}
            onReplayIntro={handleReplayIntro}
            collectedCount={collectedIds.length}
          />

          <SectionPagination
            activeSection={activeSection}
            onNavigate={handleNavigate}
          />

          <main className="relative">
            <PaperTrailOverlay />

            <HeroPoster
              onStartExploring={() => handleNavigate('story')}
              onReplayIntro={handleReplayIntro}
            />

            <CloudWindowTransition />

            <OriginBedroom
              collected={shardSet.has('shard-bedroom')}
              onCollect={handleCollectShard}
            />

            <WarpWatchTransition />

            <SuperpowersChamber
              collected={shardSet.has('shard-superpowers')}
              onCollect={handleCollectShard}
            />

            <PortalArchipelagoTransition />

            <MultiverseMap
              onOpenCaseStudy={setActiveCaseStudy}
              collected={shardSet.has('shard-multiverse')}
              onCollect={handleCollectShard}
            />

            <SpotlightCurtainTransition />

            <TrophyRoom
              onOpenTreasureChest={() => setTreasureOpen(true)}
              collected={shardSet.has('shard-trophy')}
              onCollect={handleCollectShard}
            />

            <DuskHorizonTransition />

            <SunsetContact
              onReplayIntro={handleReplayIntro}
              onBackToTop={() => handleNavigate('home')}
              collected={shardSet.has('shard-sunset')}
              onCollect={handleCollectShard}
            />
          </main>
        </>
      )}

      <Suspense fallback={null}>
        <CaseStudyModal episode={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />
        <QuickPortfolioModal
          open={quickPortfolioOpen}
          onClose={() => setQuickPortfolioOpen(false)}
        />
        <TreasureChestModal open={treasureOpen} onClose={() => setTreasureOpen(false)} />
        <BonusSceneModal open={bonusOpen} onClose={() => setBonusOpen(false)} />
      </Suspense>
    </div>
  );
}

export default App;
