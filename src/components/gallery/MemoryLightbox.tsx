import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import gsap from "gsap";
import { useExperienceStore } from "../../store/experienceStore";
import { birthdayContent } from "../../data/birthdayContent";

export function MemoryLightbox() {
  const memories = useExperienceStore((s) => s.memories);
  const activeMemoryId = useExperienceStore((s) => s.activeMemoryId);
  const setActiveMemoryId = useExperienceStore((s) => s.setActiveMemoryId);

  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const currentIndex = memories.findIndex((m) => m.id === activeMemoryId);
  const currentMemory = currentIndex >= 0 ? memories[currentIndex] : null;

  useEffect(() => {
    setImgError(false);
  }, [activeMemoryId]);

  useEffect(() => {
    if (!currentMemory || !cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.94, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [currentMemory]);

  const goPrev = useCallback(() => {
    if (memories.length === 0 || currentIndex < 0) return;
    const prevIndex = (currentIndex - 1 + memories.length) % memories.length;
    setActiveMemoryId(memories[prevIndex].id);
  }, [memories, currentIndex, setActiveMemoryId]);

  const goNext = useCallback(() => {
    if (memories.length === 0 || currentIndex < 0) return;
    const nextIndex = (currentIndex + 1) % memories.length;
    setActiveMemoryId(memories[nextIndex].id);
  }, [memories, currentIndex, setActiveMemoryId]);

  useEffect(() => {
    if (!currentMemory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMemoryId(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentMemory, goPrev, goNext, setActiveMemoryId]);

  if (!currentMemory) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Memory viewer"
      onClick={() => setActiveMemoryId(null)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const deltaX = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) > 48) {
          if (deltaX > 0) goPrev();
          else goNext();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0618]/85 p-4 backdrop-blur-xl"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="glass-dream relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl p-4 sm:p-6"
      >
        {/* Top bar */}
        <div className="mb-3 flex items-center justify-between text-xs text-pearl/70">
          <span>
            {currentIndex + 1} / {memories.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveMemoryId(null)}
            aria-label="Close memory viewer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-pearl transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Preserved-aspect-ratio photograph */}
        <div className="relative flex max-h-[60vh] min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-champagne/30 bg-[#150c29]">
          {!imgError ? (
            <img
              src={currentMemory.image}
              alt={currentMemory.caption}
              onError={() => setImgError(true)}
              className="max-h-[60vh] w-auto max-w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <Sparkles className="mb-3 h-8 w-8 text-champagne" />
              <p className="font-display text-lg text-champagne">
                {birthdayContent.memoriesSection.emptyFrameTitle}
              </p>
              <p className="mt-1 text-xs text-pearl/65">
                {birthdayContent.memoriesSection.emptyFrameHint}
              </p>
            </div>
          )}
        </div>

        {/* Caption & navigation */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/30 bg-white/5 text-champagne transition active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="min-w-0 text-center">
            {currentMemory.date && (
              <p className="text-[11px] uppercase tracking-[0.2em] text-champagne/80">
                {currentMemory.date}
              </p>
            )}
            <p className="font-script mt-0.5 truncate text-2xl text-pearl">
              {currentMemory.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/30 bg-white/5 text-champagne transition active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-center text-[11px] text-pearl/45">
          Swipe left or right to browse memories
        </p>
      </div>
    </div>
  );
}
