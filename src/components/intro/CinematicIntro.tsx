import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { SpeedLinesCanvas } from '../fx/CartoonFX';
import { soundEngine } from '../../audio/soundEngine';

interface CinematicIntroProps {
  onComplete: () => void;
}

type IntroStage = 'playingVideo' | 'blackPause' | 'blueWhiteLight' | 'revealFade';

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, 1.0 - (aPos.y * 0.5 + 0.5));
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D uTex;
  varying vec2 vUv;

  void main() {
    vec4 col = texture2D(uTex, vUv);
    float magentaScore = min(col.r, col.b) - col.g;
    float alpha = 1.0 - smoothstep(0.14, 0.34, magentaScore);

    if (magentaScore > 0.06) {
      col.r = mix(col.r, col.g * 1.1 + 0.08, 0.45);
      col.b = mix(col.b, col.g * 1.1 + 0.08, 0.45);
    }
    gl_FragColor = vec4(col.rgb, alpha);
  }
`;

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const finishedRef = useRef(false);

  const [stage, setStage] = useState<IntroStage>('playingVideo');
  const [videoMuted, setVideoMuted] = useState(true);
  const [lightProgress, setLightProgress] = useState(0);

  const finishAll = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try { localStorage.setItem('sohamverse_intro_seen', 'true'); } catch { /* private mode */ }
    onComplete();
  };

  const startBlackAndLightSequence = () => {
    setStage((prev) => (prev === 'playingVideo' ? 'blackPause' : prev));
  };

  useEffect(() => {
    if (stage !== 'blackPause') return;
    const pauseTimer = window.setTimeout(() => {
      soundEngine.play('portalBurst', 0.65);
      setStage('blueWhiteLight');
    }, 260);
    return () => window.clearTimeout(pauseTimer);
  }, [stage]);

  // Blue-white flash expands on black screen -> warms into sunlit yellow matching website seamlessly
  useEffect(() => {
    if (stage !== 'blueWhiteLight') return;
    const t0 = performance.now();
    let raf = 0;
    const duration = 1850;

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setLightProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setStage('revealFade');
        window.setTimeout(finishAll, 480);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [stage]);

  // Real-time WebGL chroma-key over golden-amber + electric-blue anime sky
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || stage !== 'playingVideo') return;

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
    if (!gl) {
      // A keyed video is unusable without its shader. Enter the portfolio directly.
      finishAll();
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      finishAll();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let raf = 0;
    let lastFrame = -1;
    const renderFrame = () => {
      if (gl.isContextLost()) { finishAll(); return; }
      const frame = Math.floor(video.currentTime * 30);
      if (video.readyState >= 2 && frame !== lastFrame) {
        lastFrame = frame;
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth || 1280;
          canvas.height = video.videoHeight || 720;
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (!video.ended) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    raf = requestAnimationFrame(renderFrame);
    let cancelled = false;
    video.play().catch(() => { if (!cancelled) finishAll(); });

    const safetyTimeout = window.setTimeout(() => startBlackAndLightSequence(), 6600);
    return () => {
      cancelAnimationFrame(raf);
      cancelled = true;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      window.clearTimeout(safetyTimeout);
    };
  }, [stage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishAll();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleVideoAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !videoMuted;
    video.muted = nextMuted;
    setVideoMuted(nextMuted);
    if (!nextMuted) soundEngine.setMuted(false);
  };

  // Sync peak blue-white energy into warm golden-ivory website canvas
  const warmTransition = Math.max(0, (lightProgress - 0.62) / 0.38);

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-black transition-opacity duration-500 ${
        stage === 'revealFade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="SOHAMVERSE Intro Video"
    >
      {/* STAGE 1: Uploaded Video Chroma-Keyed Over Golden-Blue Anime Horizon */}
      {stage === 'playingVideo' && (
        <div className="relative w-full h-full flex items-center justify-center bg-[#090C14]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,213,46,0.28) 0%, rgba(39,185,242,0.22) 38%, #05070e 82%)',
            }}
          />
          <SpeedLinesCanvas active color="#FFFDF0" density={52} className="absolute inset-0 w-full h-full opacity-45" />

          <video
            ref={videoRef}
            src="/assets/intro/pokeball_effect.mp4"
            onError={finishAll}
            playsInline
            muted={videoMuted}
            onEnded={startBlackAndLightSequence}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration && v.currentTime >= v.duration - 0.14) {
                startBlackAndLightSequence();
              }
            }}
            className="sr-only"
          />

          <canvas
            ref={canvasRef}
            className="relative z-10 w-full h-full object-contain"
          />

          <div className="pointer-events-none absolute top-0 inset-x-0 h-8 sm:h-12 bg-black/90 z-20" />
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-8 sm:h-12 bg-black/90 z-20" />

          <div className="pointer-events-none absolute top-14 left-6 sm:left-10 z-30">
            <span className="text-[11px] font-bold tracking-[0.35em] text-[#FFD52E] uppercase">
              SOHAMVERSE CINEMA PRESENTS
            </span>
          </div>

          <div className="absolute bottom-14 right-6 z-30 flex items-center gap-3">
            <button
              type="button"
              onClick={toggleVideoAudio}
              className="editorial-action rounded-full bg-black/75 border border-white/25 px-4 py-2 text-xs font-bold text-white flex items-center gap-2"
            >
              {videoMuted ? <VolumeX className="w-4 h-4 text-[#FFD52E]" /> : <Volume2 className="w-4 h-4 text-[#27B9F2]" />}
              <span>{videoMuted ? 'UNMUTE INTRO' : 'AUDIO LIVE'}</span>
            </button>

            <button
              type="button"
              onClick={finishAll}
              className="editorial-action rounded-full bg-black/75 border border-white/25 px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5"
            >
              <span>SKIP</span>
              <FastForward className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: Black Screen -> Blue-White Light -> Synced Golden Sunburst Reveal */}
      {(stage === 'blackPause' || stage === 'blueWhiteLight' || stage === 'revealFade') && (
        <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
          {stage !== 'blackPause' && (
            <>
              {/* Blue-White Light Core & Expanding Plasma Halo */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: `${Math.max(30, lightProgress * 260)}vmax`,
                  height: `${Math.max(30, lightProgress * 260)}vmax`,
                  background:
                    'radial-gradient(circle, #FFFFFF 0%, #E0F7FF 18%, #27B9F2 42%, rgba(39,185,242,0.16) 68%, rgba(0,0,0,0) 80%)',
                  opacity: Math.min(1, 0.3 + lightProgress * 1.15),
                }}
              />

              {/* Electric Blue-White Shockwave Ring */}
              <div
                className="absolute rounded-full border-4 border-[#E0F7FF] shadow-[0_0_80px_#27B9F2] pointer-events-none"
                style={{
                  width: `${lightProgress * 185}vmax`,
                  height: `${lightProgress * 185}vmax`,
                  opacity: Math.max(0, 1 - lightProgress * 0.85),
                }}
              />

              {/* Anamorphic Horizontal Blue-White Flare */}
              <div
                className="absolute h-2 sm:h-3 bg-gradient-to-r from-transparent via-[#E0F7FF] to-transparent shadow-[0_0_60px_#27B9F2] pointer-events-none"
                style={{
                  width: `${20 + lightProgress * 110}vw`,
                  opacity: Math.max(0, 1 - Math.max(0, lightProgress - 0.55) * 2.2),
                }}
              />

              {/* Peak Flash Morphing Blue-White -> Golden Cream Website Canvas (#FFFDF0) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, #FFFFFF 0%, #FFF8D6 55%, #FDE68A 100%)',
                  opacity: warmTransition,
                }}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
