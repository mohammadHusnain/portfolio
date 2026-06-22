"use client";

import { Suspense, useRef, useState } from "react";
import { Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion } from "framer-motion";
import Image from "next/image";
import * as THREE from "three";
import type { Group } from "three";
import { profile } from "@/data/profile";
import { SkillIcon } from "@/lib/getSkillIcon";
import type { SolarAccent, SolarSkill } from "./SolarSystem";

interface SolarSystemCanvasProps {
  onPlanetSelect: (name: string) => void;
  planets: SolarSkill[];
}

interface OrbitGroupProps extends SolarSystemCanvasProps {
  activeOrbit: number | null;
  orbit: number;
  setActiveOrbit: (orbit: number | null) => void;
}

interface PlanetProps {
  onPlanetSelect: (name: string) => void;
  planet: SolarSkill;
  setActiveOrbit: (orbit: number | null) => void;
}

const accentVar: Record<SolarAccent, string> = {
  accent: "--color-accent",
  amber: "--color-amber",
  aqua: "--color-aqua",
  coral: "--color-coral",
};

function cssColor(accent: SolarAccent, alpha = 1) {
  return `rgb(var(${accentVar[accent]}) / ${alpha})`;
}

function CenterSun() {
  return (
    <Html center position={[0, 0, 0]} transform>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        className="relative h-36 w-36 rounded-full border border-accent/50 bg-surface/50 p-1.5 shadow-glow backdrop-blur-xl"
        transition={{ duration: 5.4, ease: "easeInOut", repeat: Infinity }}
      >
        <div className="absolute -inset-5 rounded-full bg-[conic-gradient(from_120deg,rgb(var(--color-accent)/0.38),rgb(var(--color-coral)/0.24),transparent,rgb(var(--color-aqua)/0.28))] opacity-80 blur-xl" />
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <Image
            alt={`${profile.name} profile photo`}
            className="object-cover brightness-[0.86] contrast-[1.08]"
            fill
            sizes="144px"
            src={profile.photo}
          />
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_18%,rgb(255_255_255/0.23),transparent_30%),linear-gradient(180deg,transparent_54%,rgb(var(--color-background)/0.58))]" />
        </div>
      </motion.div>
    </Html>
  );
}

function Planet({ onPlanetSelect, planet, setActiveOrbit }: PlanetProps) {
  const [isHovering, setIsHovering] = useState(false);
  const color = cssColor(planet.accent, isHovering ? 0.95 : 0.78);

  return (
    <Html
      center
      distanceFactor={7}
      position={[
        Math.cos(planet.offset) * planet.radius,
        0,
        Math.sin(planet.offset) * planet.radius * 0.42,
      ]}
      transform
    >
      <motion.button
        aria-label={`${planet.name}, ${planet.level} percent`}
        className="group relative grid h-12 w-12 place-items-center rounded-full border bg-surface/60 text-foreground shadow-inset backdrop-blur-xl focus-ring"
        data-cursor="hover"
        onClick={(event) => {
          event.stopPropagation();
          onPlanetSelect(planet.name);
        }}
        onPointerEnter={() => {
          setIsHovering(true);
          setActiveOrbit(planet.orbit);
        }}
        onPointerLeave={() => {
          setIsHovering(false);
          setActiveOrbit(null);
        }}
        style={{
          borderColor: cssColor(planet.accent, isHovering ? 0.8 : 0.34),
          boxShadow: isHovering
            ? `0 0 28px ${cssColor(planet.accent, 0.28)}, inset 0 1px 0 rgb(255 255 255 / 0.1)`
            : "inset 0 1px 0 rgb(255 255 255 / 0.08)",
          color,
        }}
        type="button"
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.94 }}
      >
        <SkillIcon className="h-6 w-6" icon={planet.icon} />
        <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.55rem)] z-30 min-w-[9rem] -translate-x-1/2 rounded-control border border-border/50 bg-background/90 px-3 py-2 text-left text-[0.68rem] font-semibold text-foreground opacity-0 shadow-glow backdrop-blur-xl transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="block">{planet.name}</span>
          <span className="mt-0.5 block text-muted">
            {planet.category} / {planet.level}%
          </span>
        </span>
      </motion.button>
    </Html>
  );
}

function OrbitGroup({
  activeOrbit,
  orbit,
  onPlanetSelect,
  planets,
  setActiveOrbit,
}: OrbitGroupProps) {
  const groupRef = useRef<Group>(null);
  const orbitPlanets = planets.filter((planet) => planet.orbit === orbit);
  const radius = orbitPlanets[0]?.radius ?? 1.4;
  const speed = orbitPlanets[0]?.speed ?? 0.18;
  const accent = orbitPlanets[0]?.accent ?? "accent";
  const isActive = activeOrbit === orbit;

  useFrame(({ clock }) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = clock.elapsedTime * speed;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.42, 1]}>
        <torusGeometry args={[radius, 0.006, 8, 180]} />
        <meshBasicMaterial
          color={isActive ? cssColor(accent, 0.95) : "#7dd3fc"}
          opacity={isActive ? 0.74 : 0.22}
          transparent
        />
      </mesh>

      {orbitPlanets.map((planet) => (
        <Planet
          key={`${planet.category}-${planet.name}`}
          onPlanetSelect={onPlanetSelect}
          planet={planet}
          setActiveOrbit={setActiveOrbit}
        />
      ))}
    </group>
  );
}

function SolarScene({ onPlanetSelect, planets }: SolarSystemCanvasProps) {
  const rootRef = useRef<Group>(null);
  const [activeOrbit, setActiveOrbit] = useState<number | null>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!rootRef.current) {
      return;
    }

    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      pointer.y * -0.1,
      4,
      delta
    );
    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      pointer.x * 0.1,
      4,
      delta
    );
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <pointLight color="#38bdf8" intensity={2.2} position={[-3, 2, 4]} />
      <pointLight color="#fb7185" intensity={1.4} position={[3, -1, 3]} />
      <group ref={rootRef} rotation={[0.16, 0, 0]}>
        {[0, 1, 2].map((orbit) => (
          <OrbitGroup
            activeOrbit={activeOrbit}
            key={orbit}
            onPlanetSelect={onPlanetSelect}
            orbit={orbit}
            planets={planets}
            setActiveOrbit={setActiveOrbit}
          />
        ))}
        <CenterSun />
      </group>
      <OrbitControls enabled={false} />
    </>
  );
}

export function SolarSystemCanvas({
  onPlanetSelect,
  planets,
}: SolarSystemCanvasProps) {
  return (
    <div className="glass-panel h-full min-h-[28rem] overflow-hidden">
      <Canvas
        camera={{ fov: 43, position: [0, 3.2, 6.4] }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <SolarScene onPlanetSelect={onPlanetSelect} planets={planets} />
        </Suspense>
      </Canvas>
    </div>
  );
}
