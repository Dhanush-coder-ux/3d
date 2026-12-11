import { useEffect, useRef } from "react";
import gsap from "gsap";
import { RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useExperienceStore } from "../../store/experienceStore";
import { soundEngine } from "../audio/SoundEngine";
import { RevealText } from "../animations/RevealText";

export function Scene5Celebration() {
  const wishMade = useExperienceStore((s) => s.wishMade);
  const makeWish = useExperienceStore((s) => s.makeWish);
  const resetWish = useExperienceStore((s) => s.resetWish);
  const reducedMotion = useReducedMotion();
  const celebrationTitleRef = useRef<HTMLDivElement>(null);

  const handleMakeWish = () => {
    makeWish();
    void soundEngine.playCelebrationSound();
  };

  useEffect(() => {
    if (!wishMade || !celebrationTitleRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        celebrationTitleRef.current,
        { opacity: 0, scale: 0.88, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: "back.out(1.4)",
        }
      );
    }, celebrationTitleRef);
    return () => ctx.revert();
  }, [wishMade, reducedMotion]);

  return (
    <section
      id="scene-4"
      data-scene-index="4"
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-between px-6 py-24 text-center"
    >
      <RevealText className="max-w-xl">
        <h2 className="font-display text-champagne-glow text-4xl font-medium text-pearl sm:text-6xl">
          {birthdayContent.celebration.headline}
        </h2>
      </RevealText>

      {/* Central breathing room for the 3D Birthday Cake & Fireworks */}
      <div className="h-56 sm:h-64" aria-hidden="true" />

      <div className="flex max-w-md flex-col items-center">
        {!wishMade ? (
          <>
            <p className="mb-5 text-sm font-light text-pearl/85 sm:text-base">
              {birthdayContent.celebration.instruction}
            </p>
            <button
              type="button"
              onClick={handleMakeWish}
              className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full border border-champagne/70 bg-gradient-to-r from-[#f3d59b]/30 via-[#f4b8d4]/30 to-[#c9b6f2]/30 px-8 py-4 text-xs font-semibold tracking-[0.22em] text-champagne-bright uppercase shadow-[0_0_40px_rgba(243,213,155,0.35)] backdrop-blur-md transition active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-champagne" />
              <span>{birthdayContent.celebration.wishButton}</span>
            </button>
          </>
        ) : (
          <div ref={celebrationTitleRef} className="glass-dream rounded-3xl px-7 py-6">
            <p className="font-display text-champagne-glow text-3xl text-champagne sm:text-4xl">
              {birthdayContent.celebration.postWishTitle}
            </p>
            <p className="mt-2 text-sm text-pearl/85">
              {birthdayContent.celebration.postWishSubtitle}
            </p>
            <button
              type="button"
              onClick={resetWish}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-pearl/85 transition hover:bg-white/20 active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{birthdayContent.celebration.replayLabel}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
