"use client";

import { useEffect, useState } from "react";

type DeviceCapability = "checking" | "webgl" | "fallback";

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function hasWebGLSupport(): boolean {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");

  return Boolean(context);
}

export function useDevicePerformance(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>("checking");

  useEffect(() => {
    const navigatorWithMemory = navigator as NavigatorWithMemory;
    const isTouchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;
    const isSmallViewport = window.matchMedia("(max-width: 767px)").matches;
    const lowCoreCount =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const lowMemory =
      typeof navigatorWithMemory.deviceMemory === "number" &&
      navigatorWithMemory.deviceMemory <= 4;
    const saveData = Boolean(navigatorWithMemory.connection?.saveData);

    if (
      isTouchDevice ||
      isSmallViewport ||
      lowCoreCount ||
      lowMemory ||
      saveData ||
      !hasWebGLSupport()
    ) {
      setCapability("fallback");
      return;
    }

    setCapability("webgl");
  }, []);

  return capability;
}
