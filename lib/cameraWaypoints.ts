import * as THREE from 'three';

export interface Waypoint {
  position: [number, number, number];
  target: [number, number, number];
  label: string;
}

export const WAYPOINTS: Waypoint[] = [
  {
    position: [0, 0, 18],
    target: [0, 0, 0],
    label: 'hero',
  },
  {
    position: [0, 1.5, 4],
    target: [0, 0, 0],
    label: 'about',
  },
  {
    position: [8, 2, 2],
    target: [0, 0, -2],
    label: 'services',
  },
  {
    position: [2, -3, -4],
    target: [0, -1, -10],
    label: 'insights',
  },
  {
    position: [0, 0, -14],
    target: [0, 0, -20],
    label: 'contact',
  },
];

export function getWaypointVectors(waypoint: Waypoint) {
  return {
    position: new THREE.Vector3(...waypoint.position),
    target: new THREE.Vector3(...waypoint.target),
  };
}
