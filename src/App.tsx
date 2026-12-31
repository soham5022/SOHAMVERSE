import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectEpisode } from './data/portfolioData';
import { useSecretSequence } from './hooks/usePortfolioHooks';
import { soundEngine } from './audio/soundEngine';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { BroadcastNav } from './components/ui/BroadcastNav';
import { CHAPTERS, SectionPagination } from './components/ui/SectionPagination';
import { HeroPoster } from './components/sections/HeroPoster';
import { OriginBedroom } from './components/sections/OriginBedroom';
import { SuperpowersChamber } from './components/sections/SuperpowersChamber';
import { MultiverseMap } from './components/sections/MultiverseMap';
import { TrophyRoom } from './components/sections/TrophyRoom';
import { SunsetContact } from './components/sections/SunsetContact';
import { PaperTrailOverlay, TornPaperDivider } from './components/fx/PaperTrailBackground';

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
  const [showIntro, setShowIntro] = useState(true);
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quickPortfolioOpen, setQuickPortfolioOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectEpisode | null>(null);
  const [treasureOpen, setTreasureOpen] = useState(false);
  const [bonusOpen, setBonusOpen] = useState(false);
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

  // Lenis Smooth Scroll + Global Scroll Camera Progress Tracker
  useEffect(() => {
    if (showIntro) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const onScrollUpdate = () => {
      ScrollTrigger.update();
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };

    lenis.on('scroll', onScrollUpdate);
    window.addEventListener('scroll', onScrollUpdate, { passive: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', onScrollUpdate);
      gsap.ticker.remove(tick);
      lenis.destroy();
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

  const handleNavigate = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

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
  }, [showIntro, activeSection]);

  const handleReplayIntro = () => {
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
            scrollProgress={scrollProgress}
            onNavigate={handleNavigate}
          />

          <main className="relative">
            <PaperTrailOverlay />

            <HeroPoster
              onStartExploring={() => handleNavigate('story')}
              onReplayIntro={handleReplayIntro}
              scrollProgress={scrollProgress}
            />

            <TornPaperDivider topColor="#FEF3C7" bottomColor="#FFF8D6" />

            <OriginBedroom
              collected={shardSet.has('shard-bedroom')}
              onCollect={handleCollectShard}
            />

            <TornPaperDivider topColor="#FFFBEB" bottomColor="#FDE68A" flip />

            <SuperpowersChamber
              collected={shardSet.has('shard-superpowers')}
              onCollect={handleCollectShard}
            />

            <TornPaperDivider topColor="#FEF08A" bottomColor="#FFFBEB" />

            <MultiverseMap
              onOpenCaseStudy={setActiveCaseStudy}
              collected={shardSet.has('shard-multiverse')}
              onCollect={handleCollectShard}
            />

            <TornPaperDivider topColor="#FDE68A" bottomColor="#FDE68A" flip />

            <TrophyRoom
              onOpenTreasureChest={() => setTreasureOpen(true)}
              collected={shardSet.has('shard-trophy')}
              onCollect={handleCollectShard}
            />

            <TornPaperDivider topColor="#FFFDF0" bottomColor="#FDE047" />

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
