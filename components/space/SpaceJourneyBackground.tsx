"use client";

import { useEffect } from "react";

type Rgb = [number, number, number];

interface JourneyStop {
  accent: Rgb;
  background: Rgb;
  border: Rgb;
  end: string;
  foreground: Rgb;
  hazeOpacity: number;
  mid: string;
  muted: Rgb;
  progress: number;
  starOpacity: number;
  start: string;
  sunOpacity: number;
  sunScale: number;
  surface: Rgb;
  surfaceHover: Rgb;
}

const journeyStops: JourneyStop[] = [
  {
    accent: [125, 211, 252],
    background: [2, 6, 23],
    border: [96, 165, 250],
    end: "#060a1c",
    foreground: [248, 250, 252],
    hazeOpacity: 0.12,
    mid: "#08142a",
    muted: [159, 176, 205],
    progress: 0,
    starOpacity: 0.92,
    start: "#020617",
    sunOpacity: 0,
    sunScale: 0.82,
    surface: [8, 17, 36],
    surfaceHover: [15, 31, 62],
  },
  {
    accent: [217, 70, 239],
    background: [8, 9, 30],
    border: [168, 85, 247],
    end: "#2a1045",
    foreground: [248, 250, 252],
    hazeOpacity: 0.26,
    mid: "#25113d",
    muted: [197, 181, 221],
    progress: 0.18,
    starOpacity: 0.58,
    start: "#071326",
    sunOpacity: 0.34,
    sunScale: 0.94,
    surface: [20, 18, 46],
    surfaceHover: [40, 24, 72],
  },
  {
    accent: [251, 191, 36],
    background: [31, 18, 42],
    border: [249, 115, 22],
    end: "#c15b19",
    foreground: [255, 251, 235],
    hazeOpacity: 0.42,
    mid: "#7a2559",
    muted: [254, 215, 170],
    progress: 0.34,
    starOpacity: 0.18,
    start: "#2d174f",
    sunOpacity: 0.58,
    sunScale: 1.08,
    surface: [60, 24, 54],
    surfaceHover: [86, 34, 64],
  },
  {
    accent: [251, 146, 60],
    background: [52, 22, 44],
    border: [251, 146, 60],
    end: "#ef9f3f",
    foreground: [255, 247, 237],
    hazeOpacity: 0.5,
    mid: "#be3f75",
    muted: [253, 224, 190],
    progress: 0.48,
    starOpacity: 0.06,
    start: "#4c1d54",
    sunOpacity: 0.48,
    sunScale: 1,
    surface: [76, 29, 50],
    surfaceHover: [112, 39, 56],
  },
  {
    accent: [34, 211, 238],
    background: [3, 10, 28],
    border: [56, 189, 248],
    end: "#071a3f",
    foreground: [241, 245, 249],
    hazeOpacity: 0.22,
    mid: "#0d2a55",
    muted: [169, 191, 219],
    progress: 0.64,
    starOpacity: 0.2,
    start: "#020617",
    sunOpacity: 0.16,
    sunScale: 0.92,
    surface: [8, 18, 42],
    surfaceHover: [12, 38, 74],
  },
  {
    accent: [251, 146, 60],
    background: [16, 32, 58],
    border: [250, 204, 21],
    end: "#df7f2c",
    foreground: [255, 251, 235],
    hazeOpacity: 0.46,
    mid: "#315a8d",
    muted: [230, 235, 228],
    progress: 0.8,
    starOpacity: 0.08,
    start: "#12335f",
    sunOpacity: 0.38,
    sunScale: 0.98,
    surface: [22, 42, 66],
    surfaceHover: [44, 66, 86],
  },
  {
    accent: [14, 116, 144],
    background: [255, 244, 214],
    border: [14, 116, 144],
    end: "#f8c96c",
    foreground: [7, 21, 40],
    hazeOpacity: 0.56,
    mid: "#ffd26f",
    muted: [49, 69, 90],
    progress: 0.92,
    starOpacity: 0,
    start: "#8ec5ee",
    sunOpacity: 0.28,
    sunScale: 0.9,
    surface: [255, 251, 235],
    surfaceHover: [255, 247, 214],
  },
  {
    accent: [180, 83, 9],
    background: [255, 247, 214],
    border: [217, 119, 6],
    end: "#fff2b8",
    foreground: [9, 20, 38],
    hazeOpacity: 0.42,
    mid: "#ffe08a",
    muted: [78, 70, 57],
    progress: 1,
    starOpacity: 0,
    start: "#fff9d8",
    sunOpacity: 0.18,
    sunScale: 0.86,
    surface: [255, 252, 240],
    surfaceHover: [255, 247, 220],
  },
];

function clampProgress(progress: number) {
  return Math.min(Math.max(progress, 0), 1);
}

function getStops(progress: number) {
  const clamped = clampProgress(progress);
  const nextIndex = journeyStops.findIndex((stop) => stop.progress >= clamped);
  const firstStop = journeyStops[0]!;
  const lastStop = journeyStops[journeyStops.length - 1]!;

  if (nextIndex <= 0) {
    return {
      from: firstStop,
      localProgress: 0,
      to: firstStop,
    };
  }

  const from = journeyStops[nextIndex - 1] ?? firstStop;
  const to = journeyStops[nextIndex] ?? lastStop;
  const span = to.progress - from.progress || 1;

  return {
    from,
    localProgress: (clamped - from.progress) / span,
    to,
  };
}

function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

function mixRgb(from: Rgb, to: Rgb, progress: number) {
  return from
    .map((channel, index) => Math.round(lerp(channel, to[index] ?? channel, progress)))
    .join(" ");
}

function hexToRgb(hex: string): Rgb {
  const value = parseInt(hex.replace("#", ""), 16);

  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mixColor(from: string, to: string, progress: number) {
  const fromRgb = hexToRgb(from);
  const toRgb = hexToRgb(to);

  return `rgb(${fromRgb.map((channel, index) => Math.round(lerp(channel, toRgb[index] ?? channel, progress))).join(" ")})`;
}

function setJourneyProgress(progress: number) {
  const root = document.documentElement;
  const { from, localProgress, to } = getStops(progress);
  const mixNumber = (start: number, end: number) =>
    lerp(start, end, localProgress).toFixed(3);

  root.style.setProperty(
    "--space-gradient-start",
    mixColor(from.start, to.start, localProgress)
  );
  root.style.setProperty(
    "--space-gradient-mid",
    mixColor(from.mid, to.mid, localProgress)
  );
  root.style.setProperty(
    "--space-gradient-end",
    mixColor(from.end, to.end, localProgress)
  );
  root.style.setProperty(
    "--space-stars-opacity",
    mixNumber(from.starOpacity, to.starOpacity)
  );
  root.style.setProperty(
    "--space-sun-opacity",
    mixNumber(from.sunOpacity, to.sunOpacity)
  );
  root.style.setProperty(
    "--space-sun-scale",
    mixNumber(from.sunScale, to.sunScale)
  );
  root.style.setProperty(
    "--space-haze-opacity",
    mixNumber(from.hazeOpacity, to.hazeOpacity)
  );
  root.style.setProperty(
    "--color-background",
    mixRgb(from.background, to.background, localProgress)
  );
  root.style.setProperty(
    "--color-surface",
    mixRgb(from.surface, to.surface, localProgress)
  );
  root.style.setProperty(
    "--color-surface-hover",
    mixRgb(from.surfaceHover, to.surfaceHover, localProgress)
  );
  root.style.setProperty(
    "--color-foreground",
    mixRgb(from.foreground, to.foreground, localProgress)
  );
  root.style.setProperty(
    "--color-muted",
    mixRgb(from.muted, to.muted, localProgress)
  );
  root.style.setProperty(
    "--color-accent",
    mixRgb(from.accent, to.accent, localProgress)
  );
  root.style.setProperty(
    "--color-border",
    mixRgb(from.border, to.border, localProgress)
  );
}

export function SpaceJourneyBackground() {
  useEffect(() => {
    let frameId = 0;

    function update() {
      frameId = 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setJourneyProgress(window.scrollY / maxScroll);
    }

    function queueUpdate() {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return (
    <div aria-hidden="true" className="space-background">
      <div className="space-background__stars" />
      <div className="space-background__sun" />
      <div className="space-background__haze" />
    </div>
  );
}
