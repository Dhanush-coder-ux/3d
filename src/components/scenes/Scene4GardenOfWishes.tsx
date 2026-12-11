import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Flower2, Sparkles } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useExperienceStore } from "../../store/experienceStore";
import { soundEngine } from "../audio/SoundEngine";
import { RevealText } from "../animations/RevealText";

export function Scene4GardenOfWishes() {
  const bloomedFlowers = useExperienceStore((s) => s.bloomedFlowers);
  const bloomFlower = useExperienceStore((s) => s.bloomFlower);
  const reducedMotion = useReducedMotion();
  const wishes = birthdayContent.gardenOfWishes.wishes;
  const listRef = useRef<HTMLDivElement>(null);

  const handleTouchFlower = (id: number) => {
    bloomFlower(id);
    soundEngine.playBloomChime();
  };

  useEffect(() => {
    if (reducedMotion || !listRef.current) return;
    const ctx = gsap.context(() => {
      bloomedFlowers.forEach((id) => {
        const card = listRef.current?.querySelector(`[data-wish-id="${id}"]`);
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0.4, scale: 0.96, y: 8 },
            { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: "power3.out" }
          );
        }
      });
    }, listRef);
    return () => ctx.revert();
  }, [bloomedFlowers, reducedMotion]);

  return (
    <section
      id="scene-3"
      data-scene-index="3"
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-between px-4 py-24 sm:px-8"
    >
      <RevealText className="max-w-xl text-center">
        <h2 className="font-display text-blush-glow text-3xl font-medium text-pearl sm:text-5xl">
          {birthdayContent.gardenOfWishes.headline}
        </h2>
        <p className="mt-3 text-sm font-light text-pearl/75 sm:text-base">
          {birthdayContent.gardenOfWishes.instruction}
        </p>
      </RevealText>

      {/* Window into 3D blooming flowers */}
      <div className="h-36 sm:h-44" aria-hidden="true" />

      {/* Interactive wish flower cards */}
      <div
        ref={listRef}
        className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-3.5 sm:grid-cols-2"
      >
        {wishes.map((wish, idx) => {
          const isBloomed = bloomedFlowers.includes(wish.id);
          return (
            <button
              key={wish.id}
              type="button"
              data-wish-id={wish.id}
              onClick={() => handleTouchFlower(wish.id)}
              className={`glass-dream group flex min-h-[104px] items-center gap-4 rounded-2xl p-4 text-left transition duration-300 active:scale-[0.98] ${
                isBloomed
                  ? "border-champagne/55 shadow-[0_0_28px_rgba(244,184,212,0.28)]"
                  : "border-white/15 hover:border-blush/40"
              }`}
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                  isBloomed
                    ? "scale-110 border-champagne bg-blush/25 text-champagne shadow-[0_0_20px_rgba(243,213,155,0.45)]"
                    : "border-white/20 bg-white/5 text-blush/80"
                }`}
              >
                {isBloomed ? (
                  <Sparkles className="h-5 w-5" />
                ) : (
                  <Flower2 className="h-5 w-5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                {isBloomed ? (
                  <p className="font-script text-xl leading-snug text-pearl">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                ) : (
                  <div>
                    <p className="font-display text-base text-champagne/90">
                      Wish Blossom {idx + 1}
                    </p>
                    <p className="mt-0.5 text-xs text-pearl/60">
                      Tap to bloom this flower
                    </p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
