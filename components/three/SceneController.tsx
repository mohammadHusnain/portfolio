"use client";

import type { ElementRef, RefObject } from "react";
import { MeshDistortMaterial } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { sceneStates } from "@/lib/scrollScene";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type DistortMaterialHandle = ElementRef<typeof MeshDistortMaterial>;

interface SceneControllerProps {
  objectRef: RefObject<THREE.Group>;
  materialRef: RefObject<DistortMaterialHandle>;
}

function applyState(
  camera: THREE.Camera,
  object: THREE.Group,
  material: DistortMaterialHandle,
  stateIndex: number
) {
  const state = sceneStates[stateIndex];

  if (!state) {
    return;
  }

  camera.position.set(...state.camera.position);
  camera.rotation.set(...state.camera.rotation);
  object.position.set(...state.object.position);
  object.rotation.set(...state.object.rotation);
  object.scale.setScalar(state.object.scale);
  material.color.set(state.material.color);
  material.distort = state.material.distort;
  material.radius = state.material.radius;
}

export function SceneController({
  objectRef,
  materialRef,
}: SceneControllerProps) {
  const camera = useThree((state) => state.camera);

  useGSAP(
    () => {
      const object = objectRef.current;
      const material = materialRef.current;

      if (!object || !material || sceneStates.length === 0) {
        return;
      }

      applyState(camera, object, material, 0);

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      sceneStates.slice(1).forEach((state) => {
        const color = new THREE.Color(state.material.color);

        timeline
          .to(
            camera.position,
            {
              x: state.camera.position[0],
              y: state.camera.position[1],
              z: state.camera.position[2],
              duration: 1,
            },
            state.sectionId
          )
          .to(
            camera.rotation,
            {
              x: state.camera.rotation[0],
              y: state.camera.rotation[1],
              z: state.camera.rotation[2],
              duration: 1,
            },
            state.sectionId
          )
          .to(
            object.position,
            {
              x: state.object.position[0],
              y: state.object.position[1],
              z: state.object.position[2],
              duration: 1,
            },
            state.sectionId
          )
          .to(
            object.rotation,
            {
              x: state.object.rotation[0],
              y: state.object.rotation[1],
              z: state.object.rotation[2],
              duration: 1,
            },
            state.sectionId
          )
          .to(
            object.scale,
            {
              x: state.object.scale,
              y: state.object.scale,
              z: state.object.scale,
              duration: 1,
            },
            state.sectionId
          )
          .to(
            material.color,
            {
              r: color.r,
              g: color.g,
              b: color.b,
              duration: 1,
            },
            state.sectionId
          )
          .to(
            material,
            {
              distort: state.material.distort,
              radius: state.material.radius,
              duration: 1,
            },
            state.sectionId
          );
      });

      ScrollTrigger.refresh();

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    },
    { dependencies: [camera, materialRef, objectRef] }
  );

  return null;
}
