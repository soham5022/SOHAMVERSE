import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';
import { scrollMetrics } from '../../utils/scrollState';

function useStageInView(rootMargin = '220px') {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    let inView = false;

    const sync = () => {
      setActive(inView && !document.hidden);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        sync();
      },
      { rootMargin }
    );
    obs.observe(el);
    document.addEventListener('visibilitychange', sync);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [rootMargin]);

  return { hostRef, active };
}

function FloatingGoldenScene() {
  const ringRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const farSpheresRef = useRef<THREE.Group>(null);
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, -1));

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollRatio = scrollMetrics.heroRatio;

    if (ringRef.current) {
      ringRef.current.rotation.z += clampedDelta * 0.14;
      ringRef.current.rotation.x = Math.sin(t * 0.28) * 0.24;
    }
    if (icoRef.current) {
      icoRef.current.rotation.y += clampedDelta * 0.2;
      icoRef.current.rotation.x += clampedDelta * 0.11;
    }
    if (farSpheresRef.current) {
      farSpheresRef.current.rotation.y = t * 0.045;
    }

    // Scroll Camera Dolly + Mouse Parallax inside the 3D Hero Scene (zero React re-renders)
    const dollyZ = 6 - scrollRatio * 2.4;
    const dollyY = scrollRatio * 1.2;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.45, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, dollyY + state.pointer.y * 0.3, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, dollyZ, 0.06);
    lookTargetRef.current.y = dollyY * 0.25;
    state.camera.lookAt(lookTargetRef.current);
  });

  return (
    <group>
      {/* Type Actually Living Inside the 3D Scene Space at Varied Z-Depths */}
      <Float speed={0.8} floatIntensity={0.32} rotationIntensity={0.06}>
        <Text
          position={[-2.9, 1.85, -3.4]}
          fontSize={0.58}
          color="#D97706"
          fillOpacity={0.32}
          anchorX="left"
          letterSpacing={0.14}
        >
          DREAM
        </Text>
      </Float>

      <Float speed={0.9} floatIntensity={0.36} rotationIntensity={0.07}>
        <Text
          position={[2.75, -1.55, -2.5]}
          fontSize={0.62}
          color="#B45309"
          fillOpacity={0.28}
          anchorX="right"
          letterSpacing={0.16}
        >
          CREATE
        </Text>
      </Float>

      <Float speed={0.75} floatIntensity={0.28} rotationIntensity={0.05}>
        <Text
          position={[0.3, 2.25, -5.2]}
          fontSize={0.74}
          color="#78350F"
          fillOpacity={0.18}
          anchorX="center"
          letterSpacing={0.22}
        >
          ENGINEER
        </Text>
      </Float>

      {/* Main Focal 3D Golden Polyhedron */}
      <Float speed={1.0} rotationIntensity={0.35} floatIntensity={0.75}>
        <mesh ref={icoRef} position={[2.1, 0.15, -1.1]}>
          <icosahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial color="#FFD52E" metalness={0.48} roughness={0.18} />
        </mesh>
      </Float>

      {/* Distant DoF-Fogged Octahedron */}
      <Float speed={0.85} rotationIntensity={0.25} floatIntensity={0.55}>
        <mesh position={[-2.8, -0.8, -3.6]}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial color="#EA580C" metalness={0.35} roughness={0.22} />
        </mesh>
      </Float>

      {/* Distant Depth Orbs Caught by Atmospheric Fog */}
      <group ref={farSpheresRef}>
        <mesh position={[-4.5, 2.1, -6.5]}>
          <sphereGeometry args={[0.7, 20, 20]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.3} />
        </mesh>
        <mesh position={[4.2, -2.2, -7.2]}>
          <sphereGeometry args={[0.95, 20, 20]} />
          <meshStandardMaterial color="#FFD52E" roughness={0.3} />
        </mesh>
      </group>

      <mesh ref={ringRef} position={[2.1, 0.15, -1.1]}>
        <torusGeometry args={[1.85, 0.04, 14, 56]} />
        <meshBasicMaterial color="#D97706" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export function Hero3DGlassStage({ className = '' }: { className?: string }) {
  const { hostRef, active } = useStageInView('200px');

  return (
    <div ref={hostRef} className={`pointer-events-none ${className}`}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.25]} frameloop={active ? 'always' : 'never'}>
        {/* Aerial Depth-of-Field Atmospheric Fog */}
        <fog attach="fog" args={['#FEF3C7', 4.8, 13.5]} />
        <ambientLight intensity={1.15} color="#FFFDF0" />
        <directionalLight position={[5, 6, 4]} intensity={1.85} color="#FFD52E" />
        <pointLight position={[-4, -2, 3]} intensity={1.1} color="#EA580C" />
        <Sparkles count={28} scale={11} size={2.8} speed={0.22} color="#D97706" opacity={0.42} />
        <FloatingGoldenScene />
      </Canvas>
    </div>
  );
}

function MorphPolyCore({ color, speedBoost }: { color: string; speedBoost: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mult = speedBoost ? 2.5 : 1.0;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.42 * mult;
      coreRef.current.rotation.x += dt * 0.22 * mult;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.28 * mult;
      cageRef.current.rotation.z += dt * 0.18 * mult;
    }
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.18} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.55, 0]} />
        <meshBasicMaterial color="#1C1406" wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function SkillCore3D({
  accentColor,
  surging,
}: {
  accentColor: string;
  surging: boolean;
}) {
  const { hostRef, active } = useStageInView('220px');

  return (
    <div ref={hostRef} className="w-full h-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.25]} frameloop={active ? 'always' : 'never'}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 4]} intensity={2} color="#FFFDF0" />
        <pointLight position={[-3, -2, 3]} intensity={1.5} color={accentColor} />
        <MorphPolyCore color={accentColor} speedBoost={surging} />
      </Canvas>
    </div>
  );
}

function ProjectCubePreview({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.y += dt * 0.36;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.28;
  });
  return (
    <Float speed={1.1} floatIntensity={0.55}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.85, 0.28, 56, 12]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.22} />
      </mesh>
    </Float>
  );
}

export function EpisodeOrb3D({ color }: { color: string }) {
  const { hostRef, active } = useStageInView('300px');

  return (
    <div ref={hostRef} className="w-24 h-24 sm:w-28 sm:h-28 pointer-events-none shrink-0">
      {active && (
        <Canvas camera={{ position: [0, 0, 3.6], fov: 42 }} dpr={[1, 1.25]}>
          <ambientLight intensity={1.1} />
          <directionalLight position={[3, 4, 5]} intensity={1.8} color="#FFFDF0" />
          <ProjectCubePreview color={color} />
        </Canvas>
      )}
    </div>
  );
}
