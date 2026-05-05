'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

function Particles({ mouse }: { mouse: THREE.Vector2 }) {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 100;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = positions[i3];
      const y = positions[i3 + 1];
      
      const dx = mouse.x * 5 - x;
      const dy = mouse.y * 5 - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 3) {
        positions[i3] += dx * 0.02;
        positions[i3 + 1] += dy * 0.02;
      }
      
      positions[i3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.005;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingMesh({
  position,
  color,
  speed,
  children,
  mouse,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  children: React.ReactNode;
  mouse: THREE.Vector2;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const baseRotationSpeed = hovered ? speed * 2 : speed;
    meshRef.current.rotation.x += 0.003 * baseRotationSpeed;
    meshRef.current.rotation.y += 0.005 * baseRotationSpeed;
    meshRef.current.rotation.z += 0.002 * baseRotationSpeed;
    
    const mouseInfluence = hovered ? 0.5 : 0.1;
    const targetX = position[0] + mouse.x * mouseInfluence;
    const targetY = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.6 + mouse.y * mouseInfluence;
    
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.05;
    
    const targetScale = hovered ? 1.3 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <mesh 
      ref={meshRef} 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {children}
      <meshStandardMaterial
        color={color}
        wireframe
        emissive={color}
        emissiveIntensity={hovered ? 0.8 : 0.4}
        transparent
        opacity={hovered ? 1 : 0.85}
      />
    </mesh>
  );
}

function Scene() {
  const { viewport } = useThree();
  const [mouse, setMouse] = useState(new THREE.Vector2(0, 0));

  useFrame((state) => {
    setMouse(new THREE.Vector2(
      (state.mouse.x * viewport.width) / 2,
      (state.mouse.y * viewport.height) / 2
    ));
  });

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 6]} color="#00d4ff" intensity={4} />
      <pointLight position={[6, 4, 0]} color="#a855f7" intensity={3} />
      <pointLight position={[-6, -4, 2]} color="#00ffa3" intensity={2} />

      <Particles mouse={mouse} />

      <FloatingMesh position={[-4, 1.5, -2]} color="#00d4ff" speed={1} mouse={mouse}>
        <icosahedronGeometry args={[1.6, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[4.5, -1, -3]} color="#a855f7" speed={0.7} mouse={mouse}>
        <torusGeometry args={[1.3, 0.45, 8, 16]} />
      </FloatingMesh>

      <FloatingMesh position={[0.5, 3.5, -5]} color="#00ffa3" speed={1.2} mouse={mouse}>
        <octahedronGeometry args={[1.1, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[-6.5, -2.5, -4]} color="#a855f7" speed={0.9} mouse={mouse}>
        <icosahedronGeometry args={[0.9, 0]} />
      </FloatingMesh>

      <FloatingMesh position={[6, 3, -6]} color="#00d4ff" speed={0.6} mouse={mouse}>
        <torusKnotGeometry args={[0.8, 0.25, 64, 8]} />
      </FloatingMesh>

      <FloatingMesh position={[-2, -3.5, -3]} color="#00ffa3" speed={1.1} mouse={mouse}>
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
