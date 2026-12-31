import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';

function FloatingGoldenScene({ scrollRatio }: { scrollRatio: number }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const farSpheresRef = useRef<THREE.Group>(null);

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
    if (farSpheresRef.current) {
      farSpheresRef.current.rotation.y = t * 0.08;
    }

    // Scroll Camera Dolly + Mouse Parallax inside the 3D Hero Scene
    const dollyZ = 6 - scrollRatio * 2.8;
    const dollyY = scrollRatio * 1.4;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.65, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, dollyY + state.pointer.y * 0.4, 0.06);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, dollyZ, 0.08);
    state.camera.lookAt(0, dollyY * 0.25, -1);
  });

  return (
    <group>
      {/* Type Actually Living Inside the 3D Scene Space at Varied Z-Depths */}
      <Float speed={1.2} floatIntensity={0.45} rotationIntensity={0.1}>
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

      <Float speed={1.4} floatIntensity={0.55} rotationIntensity={0.12}>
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

      <Float speed={1.0} floatIntensity={0.4} rotationIntensity={0.08}>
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
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={icoRef} position={[2.1, 0.15, -1.1]}>
          <icosahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial color="#FFD52E" metalness={0.48} roughness={0.18} />
        </mesh>
      </Float>

      {/* Distant DoF-Fogged Octahedron */}
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[-2.8, -0.8, -3.6]}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial color="#EA580C" metalness={0.35} roughness={0.22} />
        </mesh>
      </Float>

      {/* Distant Depth Orbs Caught by Atmospheric Fog */}
      <group ref={farSpheresRef}>
        <mesh position={[-4.5, 2.1, -6.5]}>
          <sphereGeometry args={[0.7, 24, 24]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.3} />
        </mesh>
        <mesh position={[4.2, -2.2, -7.2]}>
          <sphereGeometry args={[0.95, 24, 24]} />
          <meshStandardMaterial color="#FFD52E" roughness={0.3} />
        </mesh>
      </group>

      <mesh ref={ringRef} position={[2.1, 0.15, -1.1]}>
        <torusGeometry args={[1.85, 0.04, 16, 72]} />
        <meshBasicMaterial color="#D97706" transparent opacity={0.48} />
      </mesh>
    </group>
  );
}

export function Hero3DGlassStage({
  scrollRatio = 0,
  className = '',
}: {
  scrollRatio?: number;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        {/* Aerial Depth-of-Field Atmospheric Fog */}
        <fog attach="fog" args={['#FEF3C7', 4.5, 13]} />
        <ambientLight intensity={1.15} color="#FFFDF0" />
        <directionalLight position={[5, 6, 4]} intensity={1.9} color="#FFD52E" />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#EA580C" />
        <Sparkles count={55} scale={11} size={3} speed={0.4} color="#D97706" opacity={0.45} />
        <FloatingGoldenScene scrollRatio={scrollRatio} />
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
