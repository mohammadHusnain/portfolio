"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ProjectCardSceneProps {
  tone: "cyan" | "coral" | "amber";
}

const toneColors: Record<ProjectCardSceneProps["tone"], string> = {
  amber: "#FDBA74",
  coral: "#FB7185",
  cyan: "#38BDF8",
};

function FloatingMark({ tone }: ProjectCardSceneProps) {
  const reducedMotion = useReducedMotion();
  const groupRef = useRef<THREE.Group>(null);
  const color = toneColors[tone];

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) {
      return;
    }

    groupRef.current.rotation.x += delta * 0.26;
    groupRef.current.rotation.y += delta * 0.34;
  });

  return (
    <Float
      floatIntensity={reducedMotion ? 0 : 0.35}
      rotationIntensity={reducedMotion ? 0 : 0.26}
      speed={1.2}
    >
      <group ref={groupRef}>
        <mesh rotation={[0.45, -0.3, 0.1]}>
          <torusKnotGeometry args={[0.62, 0.12, 96, 14]} />
          <meshPhysicalMaterial
            clearcoat={0.9}
            color={color}
            envMapIntensity={1.2}
            metalness={0.18}
            roughness={0.2}
          />
        </mesh>
        <mesh scale={1.42}>
          <icosahedronGeometry args={[0.74, 1]} />
          <meshBasicMaterial
            color="#F8FAFC"
            opacity={0.09}
            transparent
            wireframe
          />
        </mesh>
      </group>
    </Float>
  );
}

export function ProjectCardScene({ tone }: ProjectCardSceneProps) {
  const dpr = useMemo(() => {
    if (typeof window === "undefined") {
      return 1;
    }

    return Math.min(window.devicePixelRatio || 1, 2);
  }, []);

  return (
    <Canvas
      camera={{ fov: 36, position: [0, 0, 4.2] }}
      className="h-full w-full"
      dpr={dpr}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight intensity={1.65} position={[3, 3, 4]} />
      <pointLight
        color={toneColors[tone]}
        intensity={1.8}
        position={[-2, 1, 2]}
      />
      <FloatingMark tone={tone} />
    </Canvas>
  );
}
