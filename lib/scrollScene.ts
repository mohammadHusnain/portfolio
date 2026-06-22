import * as THREE from "three";

export interface SceneState {
  sectionId: string;
  camera: {
    position: [number, number, number];
    rotation: [number, number, number];
  };
  object: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  };
  material: {
    color: THREE.ColorRepresentation;
    distort: number;
    radius: number;
  };
}

export const sceneStates: SceneState[] = [
  {
    sectionId: "hero",
    camera: {
      position: [0.1, 0.05, 6.5],
      rotation: [0, 0, 0],
    },
    object: {
      position: [0.78, 0.58, -0.55],
      rotation: [0.24, -0.38, 0.08],
      scale: 1.08,
    },
    material: {
      color: "#fdba74",
      distort: 0.42,
      radius: 0.92,
    },
  },
  {
    sectionId: "about",
    camera: {
      position: [-0.4, 0.25, 7.2],
      rotation: [-0.02, -0.08, 0],
    },
    object: {
      position: [2.05, -0.12, -1],
      rotation: [0.65, 0.5, -0.12],
      scale: 0.84,
    },
    material: {
      color: "#38bdf8",
      distort: 0.24,
      radius: 0.9,
    },
  },
  {
    sectionId: "experience",
    camera: {
      position: [0.35, -0.2, 7.8],
      rotation: [0.04, 0.07, 0.01],
    },
    object: {
      position: [-2.05, 0.18, -1.1],
      rotation: [1.15, -0.65, 0.35],
      scale: 0.82,
    },
    material: {
      color: "#fb7185",
      distort: 0.3,
      radius: 0.88,
    },
  },
  {
    sectionId: "evolution",
    camera: {
      position: [-0.1, 0.15, 7.1],
      rotation: [0.01, -0.04, 0],
    },
    object: {
      position: [1.95, 0.2, -1.25],
      rotation: [1.45, -0.9, 0.42],
      scale: 0.78,
    },
    material: {
      color: "#fbbf24",
      distort: 0.34,
      radius: 0.96,
    },
  },
  {
    sectionId: "projects",
    camera: {
      position: [0, 0.1, 6.1],
      rotation: [-0.03, 0, 0],
    },
    object: {
      position: [0.55, -0.32, -0.7],
      rotation: [1.7, 1.15, -0.2],
      scale: 0.94,
    },
    material: {
      color: "#67e8f9",
      distort: 0.56,
      radius: 1.08,
    },
  },
  {
    sectionId: "skills",
    camera: {
      position: [-0.25, 0.35, 7.4],
      rotation: [-0.04, -0.04, -0.01],
    },
    object: {
      position: [-1.75, 0.38, -1.2],
      rotation: [2.2, -1.15, 0.3],
      scale: 0.8,
    },
    material: {
      color: "#22d3ee",
      distort: 0.42,
      radius: 1.03,
    },
  },
  {
    sectionId: "deployments",
    camera: {
      position: [-0.18, 0.18, 7.9],
      rotation: [-0.02, -0.05, 0],
    },
    object: {
      position: [1.9, -0.22, -1.45],
      rotation: [2.45, -0.2, 0.58],
      scale: 0.74,
    },
    material: {
      color: "#5eead4",
      distort: 0.28,
      radius: 0.92,
    },
  },
  {
    sectionId: "certifications",
    camera: {
      position: [0.24, 0.1, 7.6],
      rotation: [0.01, 0.04, 0],
    },
    object: {
      position: [-1.65, -0.1, -1.2],
      rotation: [2.65, 0.35, -0.35],
      scale: 0.74,
    },
    material: {
      color: "#fdba74",
      distort: 0.26,
      radius: 0.88,
    },
  },
  {
    sectionId: "contact",
    camera: {
      position: [0.2, -0.1, 8.4],
      rotation: [0.02, 0.03, 0],
    },
    object: {
      position: [1.7, -0.42, -1.8],
      rotation: [2.9, 0.65, -0.45],
      scale: 0.68,
    },
    material: {
      color: "#f8fafc",
      distort: 0.18,
      radius: 0.82,
    },
  },
];
