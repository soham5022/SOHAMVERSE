import { useEffect, useState } from 'react';

export function useAssetLoader(urls: string[]) {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (urls.length === 0) {
      setProgress(100);
      setLoaded(true);
      return;
    }

    let cancelled = false;
    let completed = 0;

    const finishOne = () => {
      if (cancelled) return;
      completed += 1;
      const pct = Math.round((completed / urls.length) * 100);
      setProgress(pct);
      if (completed >= urls.length) {
        setLoaded(true);
      }
    };

    const images: HTMLImageElement[] = [];
    urls.forEach((src) => {
      const img = new Image();
      img.onload = finishOne;
      img.onerror = finishOne;
      img.src = src;
      images.push(img);
    });

    // Safety ceiling so slow offline/cached environments never stall forever
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) {
        setProgress(100);
        setLoaded(true);
      }
    }, 3200);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [urls.join('|')]);

  return { progress, loaded };
}

export function useReducedMotionPref() {
  const [osReduced, setOsReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [userToggle, setUserToggle] = useState<boolean | null>(() => {
    if (typeof window === 'undefined') return null;
    const saved = localStorage.getItem('sohamverse_reduced_motion');
    return saved === null ? null : saved === 'true';
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setOsReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const reducedMotion = userToggle ?? osReduced;

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setUserToggle(next);
    localStorage.setItem('sohamverse_reduced_motion', String(next));
  };

  return { reducedMotion, toggleReducedMotion };
}

export function useInactivity(timeoutMs = 28000, disabled = false) {
  const [isInactive, setIsInactive] = useState(false);

  useEffect(() => {
    if (disabled) {
      setIsInactive(false);
      return;
    }

    let timer: number;
    const reset = () => {
      setIsInactive(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsInactive(true), timeoutMs);
    };

    const events = ['mousemove', 'keydown', 'scroll', 'pointerdown', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, reset, { passive: true }));
    reset();

    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, reset));
    };
  }, [timeoutMs, disabled]);

  return isInactive;
}

export function useSecretSequence(onUnlock: () => void) {
  useEffect(() => {
    const konami = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    const word = ['s', 'o', 'h', 'a', 'm'];
    let konamiIdx = 0;
    let wordIdx = 0;

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      if (key === konami[konamiIdx].toLowerCase() || e.key === konami[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === konami.length) {
          konamiIdx = 0;
          onUnlock();
        }
      } else {
        konamiIdx = e.key === konami[0] ? 1 : 0;
      }

      if (key === word[wordIdx]) {
        wordIdx += 1;
        if (wordIdx === word.length) {
          wordIdx = 0;
          onUnlock();
        }
      } else {
        wordIdx = key === word[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onUnlock]);
}
