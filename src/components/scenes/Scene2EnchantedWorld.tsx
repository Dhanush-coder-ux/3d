import { ChevronDown } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { RevealText } from "../animations/RevealText";

export function Scene2EnchantedWorld() {
  return (
    <section
      id="scene-1"
      data-scene-index="1"
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-between px-6 pt-24 pb-20 text-center"
    >
      <RevealText className="mt-4 max-w-2xl">
        <h2 className="font-display text-champagne-glow text-4xl leading-tight font-medium text-pearl sm:text-6xl">
          {birthdayContent.enchantedWorld.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed font-light text-pearl/80 sm:text-base">
          {birthdayContent.enchantedWorld.subheadline}
        </p>
      </RevealText>

      <div className="animate-float-slow flex flex-col items-center gap-2 text-champagne/80">
        <span className="text-[11px] uppercase tracking-[0.26em]">
          {birthdayContent.enchantedWorld.scrollHint}
        </span>
        <ChevronDown className="h-5 w-5" />
      </div>
    </section>
  );
}
