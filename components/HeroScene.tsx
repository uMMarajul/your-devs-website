'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingMesh({
  position,
  color,
  speed,
  children,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  children: React.ReactNode;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.003 * speed;
    meshRef.current.rotation.y += 0.005 * speed;
    meshRef.current.rotation.z += 0.002 * speed;
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.6;
  });

  return (
    <mesh ref={meshRef} position={position}>
      {children}
      <meshStandardMaterial
        color={color}
        wireframe
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 6]} color="#00d4ff" intensity={4} />
      <pointLight position={[6, 4, 0]} color="#a855f7" intensity={3} />
      <pointLight position={[-6, -4, 2]} color="#00ffa3" intensity={2} />

      <FloatingMesh position={[-4, 1.5, -2]} color="#00d4ff" speed={1}>
        <icosahedronGeometry args={[1.6, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[4.5, -1, -3]} color="#a855f7" speed={0.7}>
        <torusGeometry args={[1.3, 0.45, 8, 16]} />
      </FloatingMesh>

      <FloatingMesh position={[0.5, 3.5, -5]} color="#00ffa3" speed={1.2}>
        <octahedronGeometry args={[1.1, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[-6.5, -2.5, -4]} color="#a855f7" speed={0.9}>
        <icosahedronGeometry args={[0.9, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[6, 3, -6]} color="#00d4ff" speed={0.6}>
        <torusKnotGeometry args={[0.8, 0.25, 64, 8]} />
      </FloatingMesh>

      <FloatingMesh position={[-2, -3.5, -3]} color="#00ffa3" speed={1.1}>
        <dodecahedronGeometry args={[0.9, 0]} />
      </FloatingMesh>
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  );
}
