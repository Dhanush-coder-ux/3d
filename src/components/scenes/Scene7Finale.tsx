import { RotateCcw } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { RevealText } from "../animations/RevealText";

interface Scene7FinaleProps {
  onReplay: () => void;
}

export function Scene7Finale({ onReplay }: Scene7FinaleProps) {
  return (
    <section
      id="scene-6"
      data-scene-index="6"
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-between px-6 py-24 text-center"
    >
      <div className="h-4" aria-hidden="true" />

      {/* Breathing room for the 3D Starry Golden Heart */}
      <div className="h-56 sm:h-64" aria-hidden="true" />

      <RevealText className="mb-8 flex max-w-xl flex-col items-center">
        <h2 className="font-display text-champagne-glow text-4xl font-medium text-pearl sm:text-6xl">
          {birthdayContent.finale.headline}
        </h2>
        <p className="mt-3 text-base font-light text-blush-soft/90 sm:text-lg">
          {birthdayContent.finale.subheadline}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="glass-dream mt-8 inline-flex items-center gap-2 rounded-full border-champagne/50 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-champagne uppercase transition hover:border-champagne hover:shadow-[0_0_32px_rgba(243,213,155,0.4)] active:scale-95"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{birthdayContent.finale.replayButton}</span>
        </button>
      </RevealText>
    </section>
  );
}
