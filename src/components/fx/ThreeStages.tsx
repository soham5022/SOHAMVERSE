import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

const Hero = lazy(() => import('./StageRenderer').then(m => ({ default: m.Hero3DGlassStage })));
const Core = lazy(() => import('./StageRenderer').then(m => ({ default: m.SkillCore3D })));

let supported: boolean | undefined;
function canRender() {
  if (supported !== undefined) return supported;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { supported = false; }
  return supported;
}

type Props = { children: ReactNode; fallback: ReactNode };
class StageBoundary extends Component<Props> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function OptionalStage({ children, fallback, className }: Props & { className: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const lite = matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)');
    let requested = false;
    let lost = false;
    const sync = () => setEnabled(requested && !lost && !lite.matches && canRender());
    const onLoss = () => { lost = true; sync(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { requested = true; observer.disconnect(); sync(); }
    });
    el.addEventListener('webglcontextlost', onLoss, true);
    lite.addEventListener('change', sync);
    observer.observe(el);
    return () => {
      observer.disconnect();
      lite.removeEventListener('change', sync);
      el.removeEventListener('webglcontextlost', onLoss, true);
    };
  }, []);
  return <div ref={host} aria-hidden="true" className={className}>
    {enabled ? <StageBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </StageBoundary> : fallback}
  </div>;
}

export function Hero3DGlassStage({className = ''}: {className?: string}) {
  return <OptionalStage className={className + ' pointer-events-none'} fallback={null}>
    <Hero className="w-full h-full" />
  </OptionalStage>;
}

function Gem({color}: {color: string}) {
  return <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <g fill={color} stroke="#39240d" strokeWidth="2" strokeLinejoin="round">
      <path d="M50 6 89 28 89 72 50 94 11 72 11 28Z" />
      <path d="M11 28 50 50 89 28 50 6Z" fill="white" fillOpacity=".42"/>
      <path d="M50 50 89 28 89 72 50 94Z" fill="black" fillOpacity=".18"/>
    </g>
  </svg>;
}

export function SkillCore3D(props: {accentColor: string; surging: boolean}) {
  return <OptionalStage className="w-full h-full pointer-events-none" fallback={<Gem color={props.accentColor}/>}>
    <Core {...props}/>
  </OptionalStage>;
}

// One lightweight vector per episode keeps five extra GPU contexts off the page.
export function EpisodeOrb3D({color}: {color: string}) {
  return <div className="w-24 h-24 sm:w-28 sm:h-28 pointer-events-none shrink-0">
    <Gem color={color}/>
  </div>;
}
