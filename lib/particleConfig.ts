export const PARTICLE_CONFIG = {
  desktop: {
    count: 8000,
    somaCount: 5000,
    axonCount: 3000,
    somaRadius: 3,
    axonLengthStart: 0,
    axonLengthEnd: -18,
    pointSize: 2.5,
    driftSpeed: 0.3,
    driftAmplitude: 0.08,
  },
  mobile: {
    count: 3000,
    somaCount: 2000,
    axonCount: 1000,
    somaRadius: 3,
    axonLengthStart: 0,
    axonLengthEnd: -18,
    pointSize: 2.0,
    driftSpeed: 0.2,
    driftAmplitude: 0.06,
  },
  lowEnd: {
    count: 0,
  },
} as const;

export const NEURON_NODE_POSITIONS: [number, number, number][] = [
  [0, 0, 0],
  [1.5, 1.2, 0.8],
  [-1.8, 0.6, 1.2],
  [0.8, -1.5, 0.5],
  [-0.5, 1.8, -0.8],
  [2.2, -0.4, -0.6],
  [-1.2, -1.6, -0.4],
  [0.3, 0.9, 2.1],
  [-2.0, 0.2, -1.0],
  [1.0, 2.0, 0.2],
  [-0.7, -0.8, 2.5],
  [1.8, 1.0, -1.5],
  [-1.5, -0.5, -2.0],
  [0.0, -2.2, -1.2],
];
