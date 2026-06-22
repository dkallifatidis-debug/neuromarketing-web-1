'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NEURON_NODE_POSITIONS } from '@/lib/particleConfig';
import { scrollStore } from '@/lib/scrollStore';

interface ElectricalArcsProps {
  isMobile: boolean;
  arcDuration?: number;
}

const IMPULSE_COLOR = new THREE.Color('#DE369D');
const SECTION_COUNT = 5;
const MAX_ARCS = 4;

interface Arc {
  from: THREE.Vector3;
  to: THREE.Vector3;
  mid: THREE.Vector3;
  startTime: number;
  duration: number;
  active: boolean;
}

export default function ElectricalArcs({ isMobile, arcDuration = 800 }: ElectricalArcsProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const lastSection = useRef(-1);
  const arcsRef = useRef<Arc[]>([]);
  const nodePositions = useMemo(
    () => NEURON_NODE_POSITIONS.map((p) => new THREE.Vector3(...p)),
    []
  );

  const linesRef = useRef<THREE.Line[]>([]);

  useEffect(() => {
    if (isMobile) return;
    const group = groupRef.current;
    if (!group) return;

    const material = new THREE.LineBasicMaterial({
      color: IMPULSE_COLOR,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    for (let i = 0; i < MAX_ARCS; i++) {
      const points = Array.from({ length: 41 }, () => new THREE.Vector3());
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(geo, material.clone());
      line.visible = false;
      group.add(line);
      linesRef.current.push(line);
    }

    return () => {
      linesRef.current.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
      linesRef.current = [];
    };
  }, [isMobile]);

  const fireArcs = (time: number) => {
    const pool = linesRef.current;
    const n = nodePositions.length;
    let fired = 0;

    for (let slot = 0; slot < pool.length && fired < 3; slot++) {
      const line = pool[slot];
      const arc = arcsRef.current[slot];
      if (arc && arc.active && time - arc.startTime < arc.duration) continue;

      let fromIdx = Math.floor(Math.random() * n);
      let toIdx = Math.floor(Math.random() * n);
      while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * n);

      const from = nodePositions[fromIdx];
      const to = nodePositions[toIdx];
      const mid = from.clone().lerp(to, 0.5).add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 1.5
        )
      );

      const curve = new THREE.CatmullRomCurve3([from, mid, to]);
      const pts = curve.getPoints(40);

      const positions = line.geometry.attributes.position;
      pts.forEach((p, i) => {
        (positions as THREE.BufferAttribute).setXYZ(i, p.x, p.y, p.z);
      });
      (positions as THREE.BufferAttribute).needsUpdate = true;

      arcsRef.current[slot] = { from, to, mid, startTime: time, duration: arcDuration, active: true };
      line.visible = true;
      fired++;
    }
  };

  useFrame(({ clock }) => {
    if (isMobile) return;

    const scroll = scrollStore.offset;
    const sectionF = scroll * (SECTION_COUNT - 1);
    const currentSection = Math.round(sectionF);
    const timeMs = clock.elapsedTime * 1000;

    if (currentSection !== lastSection.current) {
      lastSection.current = currentSection;
      fireArcs(timeMs);
    }

    linesRef.current.forEach((line, i) => {
      const arc = arcsRef.current[i];
      if (!arc || !arc.active) return;
      const t = (timeMs - arc.startTime) / arc.duration;
      if (t >= 1) {
        line.visible = false;
        arc.active = false;
        return;
      }
      (line.material as THREE.LineBasicMaterial).opacity = Math.max(0, 1 - t);
    });
  });

  if (isMobile) return null;

  return <group ref={groupRef} />;
}
