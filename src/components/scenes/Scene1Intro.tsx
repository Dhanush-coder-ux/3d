import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useExperienceStore } from "../../store/experienceStore";
import { soundEngine } from "../audio/SoundEngine";

export function Scene1Intro() {
  const isLoaded = useExperienceStore((s) => s.isLoaded);
  const isEnteringPortal = useExperienceStore((s) => s.isEnteringPortal);
  const startPortalEntry = useExperienceStore((s) => s.startPortalEntry);
  const completePortalEntry = useExperienceStore((s) => s.completePortalEntry);
  const setMusicEnabled = useExperienceStore((s) => s.setMusicEnabled);
  const reducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded || !contentRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-stagger",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.22,
          ease: "power3.out",
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [isLoaded, reducedMotion]);

  const handleEnter = () => {
    if (isEnteringPortal) return;
    startPortalEntry();
    void soundEngine.playPortalChime();
    setMusicEnabled(true);

    if (reducedMotion) {
      completePortalEntry();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        completePortalEntry();
      },
    });

    if (contentRef.current) {
      tl.to(contentRef.current, {
        opacity: 0,
        scale: 1.06,
        duration: 0.7,
        ease: "power2.in",
      });
    }

    if (flashRef.current) {
      tl.to(
        flashRef.current,
        {
          opacity: 1,
          duration: 0.85,
          ease: "power2.inOut",
        },
        0.35
      );
    }
  };

  return (
    <section
      ref={rootRef}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-between px-6 pt-20 pb-14 text-center"
    >
      {/* Top poetic intro */}
      <div ref={contentRef} className="my-auto flex max-w-xl flex-col items-center">
        <h1 className="intro-stagger font-display text-champagne-glow text-3xl leading-snug font-medium text-pearl sm:text-5xl">
          {birthdayContent.intro.headline}
        </h1>

        <p className="intro-stagger mt-4 max-w-md text-sm font-light tracking-wide text-blush-soft/85 sm:text-base">
          {birthdayContent.intro.subheadline}
        </p>

        {/* Spacer over the central 3D portal */}
        <div className="h-44 sm:h-52" aria-hidden="true" />

        <button
          type="button"
          onClick={handleEnter}
          disabled={isEnteringPortal}
          className="intro-stagger group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-champagne/65 bg-gradient-to-r from-[#f3d59b]/25 via-[#f4b8d4]/25 to-[#c9b6f2]/25 px-8 py-4 text-xs font-semibold tracking-[0.22em] text-champagne-bright uppercase shadow-[0_0_38px_rgba(243,213,155,0.35)] backdrop-blur-md transition duration-300 hover:border-champagne hover:shadow-[0_0_52px_rgba(243,213,155,0.55)] active:scale-95 disabled:opacity-70"
        >
          <Sparkles className="h-4 w-4 text-champagne transition-transform duration-500 group-hover:rotate-45" />
          <span>{birthdayContent.intro.ctaLabel}</span>
        </button>
      </div>

      {/* Expanding golden-lavender light veil during portal traversal */}
      <div
        ref={flashRef}
        className="pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_center,#fff5e4_0%,#f4b8d4_40%,#160b2b_100%)] opacity-0"
      />
    </section>
  );
}
