'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WAYPOINTS } from '@/lib/cameraWaypoints';
import { scrollStore } from '@/lib/scrollStore';

const LERP_FACTOR = 0.06;

export default function CameraRig() {
  const pos = useRef(new THREE.Vector3(...WAYPOINTS[0].position));
  const lookAtTarget = useRef(new THREE.Vector3(...WAYPOINTS[0].target));
  const tempPos = useRef(new THREE.Vector3());
  const tempTgt = useRef(new THREE.Vector3());

  useFrame(({ camera }) => {
    const scroll = scrollStore.offset;
    const sectionF = scroll * (WAYPOINTS.length - 1);
    const indexA = Math.floor(sectionF);
    const indexB = Math.min(indexA + 1, WAYPOINTS.length - 1);
    const t = sectionF - indexA;

    const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const waypointA = WAYPOINTS[indexA];
    const waypointB = WAYPOINTS[indexB];

    tempPos.current.lerpVectors(
      new THREE.Vector3(...waypointA.position),
      new THREE.Vector3(...waypointB.position),
      eased
    );
    tempTgt.current.lerpVectors(
      new THREE.Vector3(...waypointA.target),
      new THREE.Vector3(...waypointB.target),
      eased
    );

    pos.current.lerp(tempPos.current, LERP_FACTOR);
    lookAtTarget.current.lerp(tempTgt.current, LERP_FACTOR);

    camera.position.copy(pos.current);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
