import { lazy, Suspense, useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AudioControls } from "../components/audio/AudioControls";
import { Scene1Intro } from "../components/scenes/Scene1Intro";
import { Scene2EnchantedWorld } from "../components/scenes/Scene2EnchantedWorld";
import { Scene3Memories } from "../components/scenes/Scene3Memories";
import { Scene4GardenOfWishes } from "../components/scenes/Scene4GardenOfWishes";
import { Scene5Celebration } from "../components/scenes/Scene5Celebration";
import { Scene6Letter } from "../components/scenes/Scene6Letter";
import { Scene7Finale } from "../components/scenes/Scene7Finale";
import { LoadingScreen } from "../components/ui/LoadingScreen";
import { SceneProgress } from "../components/ui/SceneProgress";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useExperienceStore } from "../store/experienceStore";

const MagicalWorld = lazy(() =>
  import("../three/MagicalWorld").then((m) => ({ default: m.MagicalWorld }))
);
const MemoryLightbox = lazy(() =>
  import("../components/gallery/MemoryLightbox").then((m) => ({
    default: m.MemoryLightbox,
  }))
);

gsap.registerPlugin(ScrollTrigger);

export function BirthdayExperience() {
  const isLoaded = useExperienceStore((s) => s.isLoaded);
  const hasEntered = useExperienceStore((s) => s.hasEntered);
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);
  const setCurrentScene = useExperienceStore((s) => s.setCurrentScene);
  const resetExperience = useExperienceStore((s) => s.resetExperience);
  const reducedMotion = useReducedMotion();

  const storyRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!hasEntered) return;

    window.scrollTo({ top: 0, behavior: "auto" });

    let lenis: Lenis | null = null;
    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
    }

    const tick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (!storyRef.current) return;

      ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      const sections = gsap.utils.toArray<HTMLElement>("[data-scene-index]");
      sections.forEach((section) => {
        const idx = Number(section.dataset.sceneIndex ?? 1);
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setCurrentScene(idx),
          onEnterBack: () => setCurrentScene(idx),
        });
      });
    }, storyRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [hasEntered, reducedMotion, setScrollProgress, setCurrentScene]);

  const handleNavigateScene = useCallback(
    (sceneNumber: number) => {
      const target = document.getElementById(`scene-${sceneNumber}`);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [reducedMotion]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    resetExperience();
  }, [resetExperience]);

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden bg-[#120a21] text-pearl">
      <LoadingScreen visible={!isLoaded} />

      {/* Persistent Interactive 3D Universe (lazy-loaded) */}
      <Suspense fallback={null}>
        <MagicalWorld />
      </Suspense>

      {/* Minimal Floating Audio Controls */}
      <AudioControls />

      {!hasEntered ? (
        <Scene1Intro />
      ) : (
        <div ref={storyRef} className="relative z-10">
          <SceneProgress
            onNavigateScene={handleNavigateScene}
            onBackToTop={handleBackToTop}
          />
          <Scene2EnchantedWorld />
          <Scene3Memories />
          <Scene4GardenOfWishes />
          <Scene5Celebration />
          <Scene6Letter />
          <Scene7Finale onReplay={handleReplay} />
        </div>
      )}

      {/* Lightbox (lazy-loaded) */}
      <Suspense fallback={null}>
        <MemoryLightbox />
      </Suspense>
    </main>
  );
}
