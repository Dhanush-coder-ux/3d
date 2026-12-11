import { useEffect, useState } from "react";
import { Music, Volume2, VolumeX, Sparkles } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { useExperienceStore } from "../../store/experienceStore";
import { soundEngine } from "./SoundEngine";

export function AudioControls() {
  const musicEnabled = useExperienceStore((s) => s.musicEnabled);
  const sfxEnabled = useExperienceStore((s) => s.sfxEnabled);
  const volume = useExperienceStore((s) => s.volume);
  const toggleMusic = useExperienceStore((s) => s.toggleMusic);
  const toggleSfx = useExperienceStore((s) => s.toggleSfx);
  const setVolume = useExperienceStore((s) => s.setVolume);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    soundEngine.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    soundEngine.setSfxEnabled(sfxEnabled);
  }, [sfxEnabled]);

  useEffect(() => {
    if (musicEnabled) {
      void soundEngine.startMusic();
    } else {
      soundEngine.stopMusic();
    }
  }, [musicEnabled]);

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
      {expanded && (
        <div className="glass-dream flex items-center gap-2.5 rounded-full px-3 py-1.5 text-xs text-pearl/90 transition-all">
          <button
            type="button"
            onClick={toggleSfx}
            aria-label={sfxEnabled ? "Mute sound effects" : "Enable sound effects"}
            className={`flex items-center gap-1 rounded-full px-2 py-1 transition ${
              sfxEnabled
                ? "bg-champagne/20 text-champagne"
                : "text-pearl/50 hover:text-pearl/80"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>SFX</span>
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Audio volume"
            className="h-1 w-16 cursor-pointer accent-[#f3d59b] sm:w-20"
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          toggleMusic();
        }}
        aria-label={musicEnabled ? "Pause background music" : "Play background music"}
        className={`glass-dream flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-medium tracking-wide transition active:scale-95 ${
          musicEnabled
            ? "border-champagne/50 text-champagne"
            : "text-pearl/80 hover:text-pearl"
        }`}
      >
        {musicEnabled ? (
          <Music className="h-4 w-4 animate-pulse" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
        <span className="hidden sm:inline">
          {musicEnabled ? `${birthdayContent.audio.trackTitle} ♪` : "Music"}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle audio settings"
        className="glass-dream flex h-10 w-10 items-center justify-center rounded-full text-pearl/80 transition hover:text-champagne active:scale-95"
      >
        <Volume2 className="h-4 w-4" />
      </button>
    </div>
  );
}
