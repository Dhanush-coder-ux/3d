import { useMemo, useRef } from "react";
import { Heart } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import type { MemoryCategory } from "../../data/memories";
import { useExperienceStore } from "../../store/experienceStore";
import { RevealText } from "../animations/RevealText";
import { MemoryCard } from "../gallery/MemoryCard";

const CHAPTER_FILTERS: Array<{
  key: "all" | MemoryCategory;
  label: string;
}> = [
  { key: "all", label: "All Moments" },
  { key: "baby", label: "Little Nithya" },
  { key: "her", label: "Nithya" },
  { key: "friendship", label: "Our Friendship" },
];

export function Scene3Memories() {
  const memories = useExperienceStore((s) => s.memories);
  const activeCategory = useExperienceStore((s) => s.activeMemoryCategory);
  const setActiveCategory = useExperienceStore((s) => s.setActiveMemoryCategory);
  const setActiveMemoryId = useExperienceStore((s) => s.setActiveMemoryId);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const friendshipMemories = useMemo(
    () => memories.filter((m) => m.category === "friendship"),
    [memories]
  );

  const filteredMemories = useMemo(() => {
    if (activeCategory === "all") {
      // Keep the swipeable gallery focused; friendship keepsake has its own spotlight card below when viewing All
      return memories.filter((m) => m.category !== "friendship");
    }
    return memories.filter((m) => m.category === activeCategory);
  }, [memories, activeCategory]);

  return (
    <section
      id="scene-2"
      data-scene-index="2"
      className="relative z-10 flex min-h-dvh w-full flex-col justify-center px-4 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <RevealText className="mb-7 text-center">
          <h2 className="font-display text-champagne-glow text-3xl font-medium text-pearl sm:text-5xl">
            {birthdayContent.memoriesSection.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light text-pearl/75 sm:text-base">
            {birthdayContent.memoriesSection.subheadline}
          </p>

          {/* Memory Chapter Tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {CHAPTER_FILTERS.map((tab) => {
              const count =
                tab.key === "all"
                  ? memories.length
                  : memories.filter((m) => m.category === tab.key).length;
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.key);
                    scrollerRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition active:scale-95 ${
                    isActive
                      ? "border-champagne bg-champagne/20 text-champagne shadow-[0_0_20px_rgba(243,213,155,0.28)]"
                      : "border-white/15 bg-white/5 text-pearl/75 hover:border-champagne/40 hover:text-pearl"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </RevealText>

        {/* Featured Friendship Keepsake Spotlight when browsing All Moments */}
        {activeCategory === "all" && friendshipMemories.length > 0 && (
          <div className="mb-8">
            <div className="glass-dream mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-3xl border-champagne/40 p-4 sm:flex-row sm:p-5">
              <button
                type="button"
                onClick={() => setActiveMemoryId(friendshipMemories[0].id)}
                className="group relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-champagne/35 bg-[#190e2f]/80 sm:w-56"
              >
                <img
                  src={friendshipMemories[0].image}
                  alt={friendshipMemories[0].caption}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <div className="text-center sm:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/15 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-blush-soft">
                  <Heart className="h-3 w-3 text-blush" />
                  Our Friendship Keepsake
                </span>
                <h3 className="font-display mt-2.5 text-2xl text-champagne">
                  Us, Together in Time
                </h3>
                <p className="font-script mt-1 text-2xl text-pearl/95">
                  &ldquo;{friendshipMemories[0].caption}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setActiveMemoryId(friendshipMemories[0].id)}
                  className="mt-3 text-xs font-medium tracking-wider text-champagne/90 underline decoration-champagne/40 underline-offset-4 hover:text-champagne"
                >
                  Open full keepsake →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile-first horizontal swipe gallery + desktop 3-col grid */}
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3"
        >
          {filteredMemories.map((memory) => (
            <div
              key={memory.id}
              className="w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none"
            >
              <MemoryCard
                memory={memory}
                onOpen={(id) => setActiveMemoryId(id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
