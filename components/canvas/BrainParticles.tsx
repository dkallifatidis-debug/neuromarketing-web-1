'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three-stdlib';
import * as THREE from 'three';
import { PARTICLE_CONFIG } from '@/lib/particleConfig';
import { scrollStore } from '@/lib/scrollStore';

interface BrainParticlesProps {
  isMobile: boolean;
}

const vertexShader = `
  uniform float uTime;
  uniform float uScroll;
  attribute float aOffset;
  attribute float aZone;
  varying float vAlpha;
  varying vec3 vColor;
  attribute vec3 aColor;

  void main() {
    vec3 pos = position;

    float drift = sin(uTime * 0.5 + aOffset * 6.28318) * 0.12;
    float drift2 = cos(uTime * 0.35 + aOffset * 3.14159) * 0.09;
    float drift3 = sin(uTime * 0.6 + aOffset * 9.42) * 0.07;

    pos.x += drift;
    pos.y += drift2;
    pos.z += drift3;

    float scrollPulse = sin(uScroll * 6.28318 + aOffset * 3.14159) * 0.04;
    pos += normalize(pos) * scrollPulse;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    // Slightly reduced particle size so it doesn't blow out the bloom
    gl_PointSize = 1.2 * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;

    vAlpha = 0.45 + 0.3 * sin(uTime * 0.7 + aOffset * 6.28318);
    vColor = aColor;
  }
`;

const fragmentShader = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;
    float alpha = (1.0 - dist * 2.0) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

export default function BrainParticles({ isMobile }: BrainParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const config = isMobile ? PARTICLE_CONFIG.mobile : PARTICLE_CONFIG.desktop;
  const { count, somaCount, axonCount, somaRadius } = config;

  const obj = useLoader(OBJLoader, '/models/brain.obj');
  const brainVertices = useMemo(() => {
    let geom: any = null;
    obj.traverse((child: any) => {
      if (child.isMesh) {
        geom = child.geometry;
      }
    });
    return geom ? (geom.attributes.position.array as Float32Array) : new Float32Array();
  }, [obj]);

  const { positions, offsets, zones, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    const zones = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const signalColor = new THREE.Color('#64FED7');
    const impulseColor = new THREE.Color('#DE369D');
    const tealDeepColor = new THREE.Color('#70877F');

    const numBrainVertices = brainVertices.length / 3;

    // 1. Brain Body
    // We step through the vertices uniformly to preserve the exact topological shape (sulci/gyri)
    // without it turning into a fuzzy blob from random noise.
    const step = Math.max(1, Math.floor(numBrainVertices / somaCount));
    
    let addedBrainParticles = 0;
    for (let i = 0; i < somaCount; i++) {
      let px = 0, py = 0, pz = 0;
      if (numBrainVertices > 0) {
        const vIdx = (i * step) % numBrainVertices;
        const bx = brainVertices[vIdx * 3];
        const by = brainVertices[vIdx * 3 + 1];
        const bz = brainVertices[vIdx * 3 + 2];

        // Scale by 0.7 to fit well within the scene boundaries
        const scale = 0.7;
        
        // FreeSurfer OBJ coordinates: X=Left/Right, Y=Posterior/Anterior, Z=Inferior/Superior
        // Three.js coordinates: Y=Up, Z=Depth. We map Z(obj) -> Y(three) and Y(obj) -> -Z(three)
        const rawX = bx * scale;
        const rawY = bz * scale;
        const rawZ = -by * scale;

        px = rawX;
        py = rawY;
        pz = rawZ;
        
        // Tilt the brain slightly backward for a better angle
        const rotX = Math.PI * -0.05;
        const _py = py * Math.cos(rotX) - pz * Math.sin(rotX);
        const _pz = py * Math.sin(rotX) + pz * Math.cos(rotX);
        py = _py;
        pz = _pz;
      }

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      offsets[i] = Math.random();
      zones[i] = 0;

      const rand = Math.random();
      const col = rand < 0.3 ? signalColor : rand < 0.6 ? impulseColor : tealDeepColor;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      addedBrainParticles++;
    }

    // 2. Axon Tunnel (axonCount)
    for (let i = somaCount; i < count; i++) {
      const t = (i - somaCount) / axonCount;
      const z = t * -18;
      const tunnelRadius = 1.5 * (1 - t * 0.5) + Math.random() * 0.8;
      const angle = Math.random() * Math.PI * 2;

      // Ensure axon starts deeper in the brain to avoid an unnatural gap
      positions[i * 3] = Math.cos(angle) * tunnelRadius;
      positions[i * 3 + 1] = Math.sin(angle) * tunnelRadius - 0.5;
      positions[i * 3 + 2] = z + (Math.random() - 0.5) * 2;

      offsets[i] = Math.random();
      zones[i] = 1;

      const rand = Math.random();
      const col = rand < 0.5 ? signalColor : rand < 0.75 ? impulseColor : tealDeepColor;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    return { positions, offsets, zones, colors };
  }, [count, somaCount, axonCount, brainVertices]);

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = clock.elapsedTime;
    materialRef.current.uniforms.uScroll.value = scrollStore.offset;
  });

  return (
    <points ref={pointsRef} position={[0, 1.5, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          args={[offsets, 1]}
          count={offsets.length}
        />
        <bufferAttribute
          attach="attributes-aZone"
          args={[zones, 1]}
          count={zones.length}
        />
        <bufferAttribute
          attach="attributes-aColor"
          args={[colors, 3]}
          count={colors.length / 3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uScroll: { value: 0 },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
