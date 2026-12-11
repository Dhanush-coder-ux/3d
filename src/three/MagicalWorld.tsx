import { Component, Suspense, type ReactNode, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useDevicePerformance } from "../hooks/useDevicePerformance";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useExperienceStore } from "../store/experienceStore";
import { CameraController } from "./CameraController";
import { SceneManager } from "./SceneManager";

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SimplifiedUniverseBackdrop() {
  const setLoaded = useExperienceStore((s) => s.setLoaded);
  useEffect(() => {
    setLoaded(true);
  }, [setLoaded]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,#2a174c_0%,#140b26_58%,#0b0616_100%)]">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#f4b8d4]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-8 h-72 w-72 rounded-full bg-[#c9b6f2]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-6 h-56 w-56 rounded-full bg-[#f3d59b]/10 blur-3xl" />
    </div>
  );
}

export function MagicalWorld() {
  const performance = useDevicePerformance();
  const reducedMotion = useReducedMotion();
  const setLoaded = useExperienceStore((s) => s.setLoaded);

  if (!performance.supportsWebGL) {
    return <SimplifiedUniverseBackdrop />;
  }

  return (
    <div className="fixed inset-0 z-0">
      <CanvasErrorBoundary fallback={<SimplifiedUniverseBackdrop />}>
        <Canvas
          dpr={performance.dpr}
          camera={{ position: [0, 0.2, 6.2], fov: performance.isMobile ? 56 : 48, near: 0.1, far: 160 }}
          gl={{
            antialias: performance.tier !== "lite",
            powerPreference: "high-performance",
            alpha: false,
          }}
          onCreated={() => {
            setLoaded(true);
          }}
        >
          <Suspense fallback={null}>
            <CameraController reducedMotion={reducedMotion} />
            <SceneManager
              performance={performance}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
