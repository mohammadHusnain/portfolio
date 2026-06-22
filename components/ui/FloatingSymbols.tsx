"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const symbolLayers = [
  {
    depth: 10,
    symbols: [
      { char: "✦", left: "8%", size: "1.05rem", top: "18%" },
      { char: "◇", left: "88%", size: "1rem", top: "28%" },
      { char: "╱", left: "16%", size: "1.15rem", top: "72%" },
    ],
  },
  {
    depth: 18,
    symbols: [
      { char: "→", left: "78%", size: "1.1rem", top: "14%" },
      { char: "○", left: "6%", size: "0.95rem", top: "48%" },
      { char: "↗", left: "92%", size: "1rem", top: "66%" },
    ],
  },
  {
    depth: 26,
    symbols: [
      { char: "✦", left: "24%", size: "0.9rem", top: "32%" },
      { char: "◇", left: "68%", size: "1.2rem", top: "82%" },
      { char: "╱", left: "44%", size: "1rem", top: "10%" },
    ],
  },
] as const;

export function FloatingSymbols() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    damping: 30,
    stiffness: 120,
    mass: 0.55,
  });
  const smoothY = useSpring(pointerY, {
    damping: 30,
    stiffness: 120,
    mass: 0.55,
  });
  const layerOneX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const layerOneY = useTransform(smoothY, [-1, 1], [-7, 7]);
  const layerTwoX = useTransform(smoothX, [-1, 1], [18, -18]);
  const layerTwoY = useTransform(smoothY, [-1, 1], [12, -12]);
  const layerThreeX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const layerThreeY = useTransform(smoothY, [-1, 1], [18, -18]);
  const layerMotion = [
    { x: layerOneX, y: layerOneY },
    { x: layerTwoX, y: layerTwoY },
    { x: layerThreeX, y: layerThreeY },
  ];

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [pointerX, pointerY, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[3] overflow-hidden"
    >
      {symbolLayers.map((layer, layerIndex) => (
        <motion.div
          className="absolute inset-0"
          key={layer.depth}
          style={layerMotion[layerIndex]}
        >
          {layer.symbols.map((symbol, symbolIndex) => (
            <span
              className="ambient-symbol absolute"
              key={`${symbol.char}-${symbol.left}-${symbol.top}`}
              style={{
                animationDelay: `${(layerIndex + symbolIndex) * 0.42}s`,
                fontSize: symbol.size,
                left: symbol.left,
                top: symbol.top,
              }}
            >
              {symbol.char}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
