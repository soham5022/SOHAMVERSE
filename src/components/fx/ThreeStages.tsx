import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingGoldenPrisms() {
  const ringRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
      ringRef.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    }
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.4;
      icoRef.current.rotation.x += delta * 0.22;
    }
    // Gentle pointer parallax
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.5, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.35, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={icoRef} position={[2.2, 0.2, -1]}>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#FFD52E"
            metalness={0.45}
            roughness={0.18}
            wireframe={false}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[-2.6, -0.7, -1.6]}>
          <octahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial color="#EA580C" metalness={0.35} roughness={0.22} />
        </mesh>
      </Float>

      <mesh ref={ringRef} position={[2.2, 0.2, -1]}>
        <torusGeometry args={[1.85, 0.04, 16, 72]} />
        <meshBasicMaterial color="#D97706" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export function Hero3DGlassStage({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} color="#FFFDF0" />
        <directionalLight position={[5, 6, 4]} intensity={1.8} color="#FFD52E" />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#EA580C" />
        <Sparkles count={45} scale={10} size={3} speed={0.4} color="#D97706" opacity={0.45} />
        <FloatingGoldenPrisms />
      </Canvas>
    </div>
  );
}

function MorphPolyCore({ color, speedBoost }: { color: string; speedBoost: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const mult = speedBoost ? 5.2 : 1.0;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.85 * mult;
      coreRef.current.rotation.x += delta * 0.45 * mult;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.55 * mult;
      cageRef.current.rotation.z += delta * 0.35 * mult;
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
  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.5]}>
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
    ref.current.rotation.y += delta * 0.7;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.35;
  });
  return (
    <Float speed={2.2} floatIntensity={0.9}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.85, 0.28, 72, 16]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.22} />
      </mesh>
    </Float>
  );
}

export function EpisodeOrb3D({ color }: { color: string }) {
  return (
    <div className="w-24 h-24 sm:w-28 sm:h-28 pointer-events-none shrink-0">
      <Canvas camera={{ position: [0, 0, 3.6], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={1.8} color="#FFFDF0" />
        <ProjectCubePreview color={color} />
      </Canvas>
    </div>
  );
}
