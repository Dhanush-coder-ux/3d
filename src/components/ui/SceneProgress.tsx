import { ArrowUp, Gauge } from "lucide-react";
import { useExperienceStore } from "../../store/experienceStore";

interface SceneProgressProps {
  onNavigateScene: (index: number) => void;
  onBackToTop: () => void;
}

const CHAPTER_NAMES = [
  "Enchanted World",
  "Memories",
  "Wish Garden",
  "Celebration",
  "Letter",
  "Finale",
];

export function SceneProgress({
  onNavigateScene,
  onBackToTop,
}: SceneProgressProps) {
  const currentScene = useExperienceStore((s) => s.currentScene);
  const qualityOverride = useExperienceStore((s) => s.qualityOverride);
  const setQualityOverride = useExperienceStore((s) => s.setQualityOverride);

  const cycleQuality = () => {
    const next =
      qualityOverride === "auto"
        ? "lite"
        : qualityOverride === "lite"
          ? "high"
          : "auto";
    setQualityOverride(next);
  };

  return (
    <>
      {/* Subtle left-edge quality pill (useful for older Android phones) */}
      <button
        type="button"
        onClick={cycleQuality}
        title="Switch 3D rendering detail"
        className="glass-dream fixed top-4 left-4 z-40 flex h-10 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium tracking-wide text-pearl/75 transition hover:text-champagne active:scale-95"
      >
        <Gauge className="h-3.5 w-3.5 text-champagne/80" />
        <span className="capitalize">{qualityOverride}</span>
      </button>

      {/* Minimal chapter dots */}
      <nav
        aria-label="Story chapters"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-champagne/20 bg-[#140b26]/65 px-3.5 py-2 backdrop-blur-md"
      >
        {CHAPTER_NAMES.map((name, idx) => {
          const sceneNumber = idx + 1;
          const active = currentScene === sceneNumber;
          return (
            <button
              key={name}
              type="button"
              onClick={() => onNavigateScene(sceneNumber)}
              aria-label={`Go to ${name}`}
              title={name}
              className={`h-2 rounded-full transition-all duration-300 ${
                active
                  ? "w-6 bg-champagne shadow-[0_0_12px_rgba(243,213,155,0.75)]"
                  : "w-2 bg-pearl/30 hover:bg-blush/70"
              }`}
            />
          );
        })}

        {currentScene > 1 && (
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            title="Back to top"
            className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-champagne/15 text-champagne transition hover:bg-champagne/30"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        )}
      </nav>
    </>
  );
}
