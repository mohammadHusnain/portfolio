"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import {
  ContactShadows,
  Environment,
  Float,
  MeshDistortMaterial,
  OrbitControls,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneController } from "@/components/three/SceneController";
import type { DistortMaterialHandle } from "@/components/three/SceneController";
import { SceneFallback } from "@/components/three/SceneFallback";
import { useDevicePerformance } from "@/lib/useDevicePerformance";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useTheme } from "@/lib/useTheme";

interface PointerState {
  x: number;
  y: number;
}

function DeveloperCore() {
  const controllerRef = useRef<THREE.Group>(null);
  const interactionRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<DistortMaterialHandle>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const geometryArgs = useMemo<[radius: number, detail: number]>(
    () => [0.94, 5],
    []
  );

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame((_, delta) => {
    const interactionGroup = interactionRef.current;
    const material = materialRef.current;

    if (interactionGroup) {
      interactionGroup.rotation.x = THREE.MathUtils.damp(
        interactionGroup.rotation.x,
        pointerRef.current.y * 0.16,
        4,
        delta
      );
      interactionGroup.rotation.y = THREE.MathUtils.damp(
        interactionGroup.rotation.y,
        pointerRef.current.x * 0.2,
        4,
        delta
      );
    }

    if (material) {
      material.time += delta;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <>
      <group ref={controllerRef}>
        <Float floatIntensity={0.32} rotationIntensity={0.28} speed={1.1}>
          <group ref={interactionRef}>
            <mesh ref={outerRingRef} rotation={[0.48, -0.12, -0.28]}>
              <torusGeometry args={[1.32, 0.16, 48, 160]} />
              <meshPhysicalMaterial
                clearcoat={1}
                color="#0284c7"
                envMapIntensity={1.8}
                metalness={0.18}
                opacity={0.96}
                roughness={0.16}
                transparent
              />
            </mesh>
            <mesh ref={innerRingRef} rotation={[-0.1, 0.86, 0.34]}>
              <torusGeometry args={[1.08, 0.12, 48, 160]} />
              <meshPhysicalMaterial
                clearcoat={1}
                color="#fb7185"
                envMapIntensity={1.55}
                metalness={0.08}
                opacity={0.82}
                roughness={0.1}
                transparent
              />
            </mesh>
            <mesh scale={0.78}>
              <icosahedronGeometry args={geometryArgs} />
              <MeshDistortMaterial
                clearcoat={0.95}
                color="#fdba74"
                distort={0.42}
                envMapIntensity={1.3}
                metalness={0.04}
                radius={0.92}
                ref={materialRef}
                roughness={0.18}
                speed={1.4}
              />
            </mesh>
            <mesh scale={1.46}>
              <icosahedronGeometry args={[0.94, 2]} />
              <meshBasicMaterial
                color="#67e8f9"
                opacity={0.11}
                transparent
                wireframe
              />
            </mesh>
          </group>
        </Float>
      </group>

      <SceneController objectRef={controllerRef} materialRef={materialRef} />
    </>
  );
}

function DepthParticles({
  count,
  isLight,
  spread,
}: {
  count: number;
  isLight: boolean;
  spread: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const stride = index * 3;
      positions[stride] = (Math.random() - 0.5) * spread;
      positions[stride + 1] = (Math.random() - 0.5) * (spread * 0.64);
      positions[stride + 2] = -2 - Math.random() * 9;
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return bufferGeometry;
  }, [count, spread]);

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame((_, delta) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    points.rotation.y += delta * 0.018;
    points.rotation.x = THREE.MathUtils.damp(
      points.rotation.x,
      pointerRef.current.y * 0.035,
      3,
      delta
    );
    points.position.x = THREE.MathUtils.damp(
      points.position.x,
      pointerRef.current.x * 0.22,
      2.5,
      delta
    );
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={isLight ? "#0284c7" : "#67e8f9"}
        depthWrite={false}
        opacity={isLight ? 0.24 : 0.36}
        size={0.025}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function SectionDepthObjects() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;

    if (!group) {
      return;
    }

    group.rotation.y += delta * 0.025;
    group.rotation.z = THREE.MathUtils.damp(
      group.rotation.z,
      Math.sin(Date.now() * 0.00035) * 0.035,
      2,
      delta
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, -4.2]}>
      <Float floatIntensity={0.24} rotationIntensity={0.16} speed={0.8}>
        <mesh position={[-3.4, 1.45, -1.2]} rotation={[0.5, 0.4, 0.2]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            metalness={0.12}
            opacity={0.18}
            roughness={0.12}
            transparent
          />
        </mesh>
      </Float>

      <Float floatIntensity={0.18} rotationIntensity={0.22} speed={0.95}>
        <mesh position={[3.2, -1.05, -1.6]} rotation={[0.15, -0.6, 0.5]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshPhysicalMaterial
            color="#fb7185"
            metalness={0.08}
            opacity={0.2}
            roughness={0.18}
            transparent
          />
        </mesh>
      </Float>

      <group position={[0, -2.05, -1.9]}>
        {[-1.3, 0, 1.3].map((x, index) => (
          <mesh
            key={x}
            position={[x, Math.sin(index) * 0.12, 0]}
            rotation={[0.42, 0.24 * index, -0.08]}
          >
            <planeGeometry args={[0.92, 1.22]} />
            <meshBasicMaterial
              color={index === 1 ? "#67e8f9" : "#38bdf8"}
              opacity={index === 1 ? 0.12 : 0.08}
              side={THREE.DoubleSide}
              transparent
              wireframe
            />
          </mesh>
        ))}
      </group>

      <group position={[2.95, 1.68, -2.3]}>
        {Array.from({ length: 8 }).map((_, index) => (
          <mesh
            key={index}
            position={[
              Math.cos(index * 0.78) * 0.62,
              Math.sin(index * 0.78) * 0.62,
              0,
            ]}
          >
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SoftMovingLights({ isLight }: { isLight: boolean }) {
  const primaryRef = useRef<THREE.PointLight>(null);
  const secondaryRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    if (primaryRef.current) {
      primaryRef.current.position.x = Math.sin(elapsed * 0.42) * 3.2;
      primaryRef.current.position.y = 1.5 + Math.cos(elapsed * 0.36) * 0.8;
      primaryRef.current.position.z = 3.2 + Math.sin(elapsed * 0.22) * 0.9;
    }

    if (secondaryRef.current) {
      secondaryRef.current.position.x = Math.cos(elapsed * 0.34) * -3.4;
      secondaryRef.current.position.y = -0.8 + Math.sin(elapsed * 0.3) * 0.7;
      secondaryRef.current.position.z = 2.8 + Math.cos(elapsed * 0.24) * 0.7;
    }
  });

  return (
    <>
      <pointLight
        color={isLight ? "#38bdf8" : "#67e8f9"}
        distance={10}
        intensity={isLight ? 1.1 : 1.75}
        ref={primaryRef}
      />
      <pointLight
        color={isLight ? "#e11d48" : "#fb7185"}
        distance={8}
        intensity={isLight ? 0.8 : 1.25}
        ref={secondaryRef}
      />
    </>
  );
}

function SceneContent({ isCompact }: { isCompact: boolean }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <>
      <color attach="background" args={[isLight ? "#eef7ff" : "#020713"]} />
      <fog attach="fog" args={[isLight ? "#eef7ff" : "#020713", 5.2, 14.5]} />
      <ambientLight intensity={isLight ? 1.05 : 0.72} />
      <directionalLight
        color={isLight ? "#dff6ff" : "#f8fafc"}
        intensity={isLight ? 1.85 : 2.4}
        position={[4, 5, 6]}
      />
      <pointLight
        color={isLight ? "#0284c7" : "#38bdf8"}
        intensity={isLight ? 2.8 : 3.6}
        position={[-4, 2, 4]}
      />
      <pointLight
        color={isLight ? "#e11d48" : "#fb7185"}
        intensity={isLight ? 1.8 : 2.6}
        position={[3.5, -0.6, 3]}
      />
      <Suspense fallback={null}>
        <SoftMovingLights isLight={isLight} />
        <DepthParticles
          count={isCompact ? 70 : 180}
          isLight={isLight}
          spread={isCompact ? 8 : 12}
        />
        <SectionDepthObjects />
        <DeveloperCore />
        <Environment preset="city" />
        <ContactShadows
          blur={isCompact ? 1.6 : 2.5}
          far={8}
          opacity={isCompact ? 0.12 : 0.24}
          position={[0, -2.35, 0]}
          scale={7}
        />
        <OrbitControls enabled={false} />
      </Suspense>
    </>
  );
}

export function Scene() {
  const reducedMotion = useReducedMotion();
  const capability = useDevicePerformance();
  const isCompact = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.innerWidth < 768;
  }, []);
  const dpr = useMemo(() => {
    if (typeof window === "undefined") {
      return 1;
    }

    return Math.min(window.devicePixelRatio || 1, isCompact ? 1.25 : 2);
  }, [isCompact]);

  if (reducedMotion) {
    return <SceneFallback label="reduced motion static scene" />;
  }

  if (capability === "checking") {
    return <SceneFallback label="checking WebGL capability" />;
  }

  if (capability === "fallback") {
    return <SceneFallback label="low power static scene" />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      data-scene="webgl"
      style={{ height: "100vh", width: "100vw" }}
    >
      <Canvas
        camera={{
          fov: isCompact ? 50 : 42,
          position: [0.1, 0.05, isCompact ? 7.2 : 6.5],
        }}
        className="h-screen w-screen"
        dpr={dpr}
        gl={{
          alpha: false,
          antialias: !isCompact,
          powerPreference: isCompact ? "default" : "high-performance",
        }}
        style={{ height: "100vh", width: "100vw" }}
      >
        <SceneContent isCompact={isCompact} />
      </Canvas>
    </div>
  );
}
