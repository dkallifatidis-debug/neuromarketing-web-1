'use client';

import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { Suspense } from 'react';
import * as THREE from 'three';
import CameraRig from './CameraRig';
import BrainParticles from './BrainParticles';
import NeuronNodes from './NeuronNodes';
import ElectricalArcs from './ElectricalArcs';

interface SceneProps {
  isMobile: boolean;
}

export default function Scene({ isMobile }: SceneProps) {
  return (
    <Canvas
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
      dpr={[1, 1.5]}
      camera={{ fov: 60, near: 0.1, far: 200, position: [0, 0, 18] }}
    >
      <color attach="background" args={['#0D0D0D']} />
      <ambientLight intensity={0.05} />

      <Suspense fallback={null}>
        <CameraRig />
        <BrainParticles isMobile={isMobile} />
        <NeuronNodes />
        <ElectricalArcs isMobile={isMobile} />
      </Suspense>

      {!isMobile && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.85}
            intensity={0.4}
            radius={0.6}
          />
          <ChromaticAberration
            offset={new THREE.Vector2(0.0005, 0.0005)}
            radialModulation={false}
            modulationOffset={0}
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
