'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingEmblem() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime();
    group.current.rotation.x = time * 0.12 + pointer.y * 0.18;
    group.current.rotation.y = time * 0.2 + pointer.x * 0.18;
    group.current.position.y = Math.sin(time * 0.8) * 0.12;
  });

  return (
    <group ref={group} scale={1.55} rotation={[0.26, 0, 0.2]}>
      <mesh>
        <torusKnotGeometry args={[1.1, 0.08, 160, 18, 2, 3]} />
        <meshStandardMaterial color="#c99a45" metalness={0.94} roughness={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.06]}>
        <torusGeometry args={[1.52, 0.012, 12, 96]} />
        <meshBasicMaterial color="#f1dfc2" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0, 0, -0.06]}>
        <torusGeometry args={[1.82, 0.008, 12, 96]} />
        <meshBasicMaterial color="#c99a45" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function AtelierParticles() {
  const points = useMemo(() => {
    const values = new Float32Array(90 * 3);
    for (let index = 0; index < 90; index += 1) {
      values[index * 3] = (Math.random() - 0.5) * 7;
      values[index * 3 + 1] = (Math.random() - 0.5) * 5;
      values[index * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    return values;
  }, []);

  const particles = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (particles.current) particles.current.rotation.y = clock.getElapsedTime() * 0.025;
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} count={points.length / 3} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#e4c27f" size={0.018} transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

export default function AtelierScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 34 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={3.2} color="#fff1d4" />
      <pointLight position={[-3, -1, 2]} intensity={3} color="#28527d" />
      <FloatingEmblem />
      <AtelierParticles />
    </Canvas>
  );
}
