import { create } from "zustand";
import {
  memories as defaultMemories,
  type MemoryCategory,
  type MemoryItem,
} from "../data/memories";

export type QualityOverride = "auto" | "high" | "lite";

interface ExperienceState {
  isLoaded: boolean;
  hasEntered: boolean;
  isEnteringPortal: boolean;
  currentScene: number;
  scrollProgress: number;

  memories: MemoryItem[];
  activeMemoryId: number | null;
  activeMemoryCategory: "all" | MemoryCategory;

  bloomedFlowers: number[];
  wishMade: boolean;
  letterOpened: boolean;

  musicEnabled: boolean;
  sfxEnabled: boolean;
  volume: number;
  qualityOverride: QualityOverride;

  setLoaded: (loaded: boolean) => void;
  startPortalEntry: () => void;
  completePortalEntry: () => void;
  setCurrentScene: (sceneIndex: number) => void;
  setScrollProgress: (progress: number) => void;

  setActiveMemoryId: (id: number | null) => void;
  setActiveMemoryCategory: (category: "all" | MemoryCategory) => void;
  setMemoryAspectRatio: (id: number, aspectRatio: number) => void;

  bloomFlower: (id: number) => void;
  makeWish: () => void;
  resetWish: () => void;
  setLetterOpened: (open: boolean) => void;

  toggleMusic: () => void;
  setMusicEnabled: (enabled: boolean) => void;
  toggleSfx: () => void;
  setVolume: (vol: number) => void;
  setQualityOverride: (q: QualityOverride) => void;
  resetExperience: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  isLoaded: false,
  hasEntered: false,
  isEnteringPortal: false,
  currentScene: 0,
  scrollProgress: 0,

  memories: defaultMemories,
  activeMemoryId: null,
  activeMemoryCategory: "all",

  bloomedFlowers: [],
  wishMade: false,
  letterOpened: false,

  musicEnabled: false,
  sfxEnabled: true,
  volume: 0.45,
  qualityOverride: "auto",

  setLoaded: (loaded) => set({ isLoaded: loaded }),
  startPortalEntry: () => set({ isEnteringPortal: true }),
  completePortalEntry: () =>
    set({ hasEntered: true, isEnteringPortal: false, currentScene: 1 }),
  setCurrentScene: (currentScene) => set({ currentScene }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),

  setActiveMemoryId: (activeMemoryId) => set({ activeMemoryId }),
  setActiveMemoryCategory: (activeMemoryCategory) =>
    set({ activeMemoryCategory }),

  setMemoryAspectRatio: (id, aspectRatio) =>
    set((state) => ({
      memories: state.memories.map((m) =>
        m.id === id && !m.aspectRatio ? { ...m, aspectRatio } : m
      ),
    })),

  bloomFlower: (id) =>
    set((state) =>
      state.bloomedFlowers.includes(id)
        ? state
        : { bloomedFlowers: [...state.bloomedFlowers, id] }
    ),

  makeWish: () => set({ wishMade: true }),
  resetWish: () => set({ wishMade: false }),
  setLetterOpened: (letterOpened) => set({ letterOpened }),

  toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
  setMusicEnabled: (musicEnabled) => set({ musicEnabled }),
  toggleSfx: () => set((state) => ({ sfxEnabled: !state.sfxEnabled })),
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
  setQualityOverride: (qualityOverride) => set({ qualityOverride }),

  resetExperience: () =>
    set({
      hasEntered: false,
      isEnteringPortal: false,
      currentScene: 0,
      scrollProgress: 0,
      activeMemoryId: null,
      bloomedFlowers: [],
      wishMade: false,
      letterOpened: false,
    }),
}));
