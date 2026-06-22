'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NEURON_NODE_POSITIONS } from '@/lib/particleConfig';

const SIGNAL_HEX = '#64FED7';

export default function NeuronNodes() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.y = clock.elapsedTime * 0.001 * (i % 2 === 0 ? 1 : -1);
    });
  });

  const radii: number[] = [0.25, 0.2, 0.3, 0.18, 0.35, 0.22, 0.28, 0.15, 0.32, 0.2, 0.25, 0.18, 0.22, 0.3];

  return (
    <group ref={groupRef} position={[0, 1.5, 0]}>
      {NEURON_NODE_POSITIONS.map((pos, i) => {
        const r = radii[i] ?? 0.22;
        return (
          <group key={i} position={pos}>
            <mesh>
              <sphereGeometry args={[r, 16, 16]} />
              <meshBasicMaterial color={SIGNAL_HEX} />
            </mesh>
            <mesh>
              <sphereGeometry args={[r * 1.4, 12, 12]} />
              <meshBasicMaterial
                color={SIGNAL_HEX}
                transparent
                opacity={0.12}
                side={THREE.BackSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
