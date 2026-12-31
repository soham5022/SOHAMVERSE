type ScrollListener = (progress: number, heroRatio: number) => void;
type TargetScroller = (targetId: string, blockCenter?: boolean) => void;

export const scrollMetrics = {
  progress: 0,
  heroRatio: 0,
};

const listeners = new Set<ScrollListener>();
let registeredScroller: TargetScroller | null = null;

export function updateScrollMetrics(scrollY: number, maxScroll: number) {
  const progress = Math.min(1, Math.max(0, scrollY / Math.max(1, maxScroll)));
  const heroRatio = Math.min(1, Math.max(0, scrollY / Math.max(520, window.innerHeight)));
  scrollMetrics.progress = progress;
  scrollMetrics.heroRatio = heroRatio;
  listeners.forEach((cb) => cb(progress, heroRatio));
}

export function subscribeScrollMetrics(cb: ScrollListener): () => void {
  listeners.add(cb);
  cb(scrollMetrics.progress, scrollMetrics.heroRatio);
  return () => {
    listeners.delete(cb);
  };
}

export function registerTargetScroller(fn: TargetScroller | null) {
  registeredScroller = fn;
}

export function scrollToElementId(id: string, blockCenter = false) {
  if (registeredScroller) {
    registeredScroller(id, blockCenter);
  } else {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: 'smooth', block: blockCenter ? 'center' : 'start' });
  }
}
