import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { MemoryItem } from "../../data/memories";
import { birthdayContent } from "../../data/birthdayContent";
import { useExperienceStore } from "../../store/experienceStore";

interface MemoryCardProps {
  memory: MemoryItem;
  onOpen: (id: number) => void;
}

export function MemoryCard({ memory, onOpen }: MemoryCardProps) {
  const [imgStatus, setImgStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const setMemoryAspectRatio = useExperienceStore((s) => s.setMemoryAspectRatio);

  return (
    <button
      type="button"
      onClick={() => onOpen(memory.id)}
      className="glass-dream group relative flex w-full flex-col overflow-hidden rounded-2xl p-2.5 text-left transition duration-300 active:scale-[0.98]"
    >
      {/* Subtle golden outer shimmer */}
      <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl border border-champagne/30 bg-[#190e2f]/75">
        {imgStatus !== "error" && (
          <img
            src={memory.image}
            alt={memory.caption}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              setImgStatus("loaded");
              const target = e.currentTarget;
              if (target.naturalWidth > 0 && target.naturalHeight > 0) {
                setMemoryAspectRatio(
                  memory.id,
                  target.naturalWidth / target.naturalHeight
                );
              }
            }}
            onError={() => setImgStatus("error")}
            className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] ${
              imgStatus === "loaded" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {imgStatus === "error" && (
          <div className="flex flex-col items-center justify-center px-4 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10">
              <Sparkles className="h-5 w-5 text-champagne" />
            </div>
            <p className="font-display text-base text-champagne">
              {birthdayContent.memoriesSection.emptyFrameTitle}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-pearl/60">
              {birthdayContent.memoriesSection.emptyFrameHint}
            </p>
          </div>
        )}
      </div>

      <div className="px-1.5 pt-3 pb-1">
        {memory.date && (
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne/80">
            {memory.date}
          </p>
        )}
        <p className="font-script mt-0.5 text-xl text-pearl/95">
          {memory.caption}
        </p>
      </div>
    </button>
  );
}
