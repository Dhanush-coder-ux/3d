import { useEffect, useMemo, useState } from "react";
import { useExperienceStore } from "../store/experienceStore";

export type PerformanceTier = "high" | "medium" | "lite";

export interface DevicePerformanceProfile {
  tier: PerformanceTier;
  isMobile: boolean;
  supportsWebGL: boolean;
  dpr: [number, number];
  particleScale: number;
  starCount: number;
  shadowMapEnabled: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useDevicePerformance(): DevicePerformanceProfile {
  const qualityOverride = useExperienceStore((s) => s.qualityOverride);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 390
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return useMemo(() => {
    const supportsWebGL = detectWebGLSupport();
    const isMobile = viewportWidth < 768;

    const nav = typeof navigator !== "undefined" ? navigator : undefined;
    const cores = nav?.hardwareConcurrency ?? 4;
    const memory = (nav as Navigator & { deviceMemory?: number })?.deviceMemory ?? 4;

    let detectedTier: PerformanceTier = "high";
    if (cores <= 4 || memory <= 3 || isMobile) {
      detectedTier = cores <= 2 || memory <= 2 ? "lite" : "medium";
    }

    const tier: PerformanceTier =
      qualityOverride === "auto"
        ? detectedTier
        : qualityOverride === "lite"
          ? "lite"
          : "high";

    if (tier === "lite") {
      return {
        tier,
        isMobile,
        supportsWebGL,
        dpr: [1, 1.25],
        particleScale: 0.42,
        starCount: 700,
        shadowMapEnabled: false,
      };
    }

    if (tier === "medium") {
      return {
        tier,
        isMobile,
        supportsWebGL,
        dpr: [1, 1.5],
        particleScale: 0.68,
        starCount: 1300,
        shadowMapEnabled: false,
      };
    }

    return {
      tier,
      isMobile,
      supportsWebGL,
      dpr: [1, 2],
      particleScale: 1,
      starCount: 2200,
      shadowMapEnabled: true,
    };
  }, [qualityOverride, viewportWidth]);
}
