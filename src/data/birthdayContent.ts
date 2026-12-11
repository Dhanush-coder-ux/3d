export interface WishItem {
  id: number;
  message: string;
  petalColor: string;
  glowColor: string;
}

export const birthdayContent = {
  recipientName: "Nithya",

  intro: {
    headline: "Somewhere in this universe, a little magic is waiting...",
    subheadline: "An experience created just for you.",
    ctaLabel: "ENTER YOUR WORLD ✨",
    loadingText: "Awakening the stars for Nithya...",
  },

  enchantedWorld: {
    headline: "Welcome to your little universe, Nithya.",
    subheadline:
      "Drift gently through floating islands, starlit rivers, and skies painted in lavender dreams.",
    scrollHint: "Scroll softly to explore",
  },

  memoriesSection: {
    headline: "Constellations of Moments",
    subheadline: "Tap any photograph to step closer into the memory.",
    emptyFrameTitle: "Awaiting a Memory",
    emptyFrameHint: "Placed in /images/nithya/",
  },

  gardenOfWishes: {
    headline: "The Lavender Wish Garden",
    instruction: "Touch each glowing flower to awaken a wish written for you.",
    wishes: [
      {
        id: 1,
        message: "You deserve all the beautiful things this universe has to offer.",
        petalColor: "#f4b8d4",
        glowColor: "#fde2ef",
      },
      {
        id: 2,
        message: "May every little dream find its way to you.",
        petalColor: "#c9b6f2",
        glowColor: "#e6dcff",
      },
      {
        id: 3,
        message: "Keep smiling and keep shining.",
        petalColor: "#f3d59b",
        glowColor: "#fff2d1",
      },
      {
        id: 4,
        message: "May every sunrise bring gentle wonder and quiet joy.",
        petalColor: "#f2a7c8",
        glowColor: "#ffdcf0",
      },
    ] as WishItem[],
  },

  celebration: {
    headline: "Happy Birthday, Nithya!",
    instruction: "Close your eyes, make a wish and tap the magic button.",
    wishButton: "MAKE A WISH ✨",
    postWishTitle: "Happy Birthday, Nithya!",
    postWishSubtitle: "Your wish has been carried into the stars ✨",
    replayLabel: "Relight the Candles",
  },

  letter: {
    headline: "Sealed in Stardust",
    tapHint: "Tap the golden wax seal to unfold your letter",
    sealInitial: "N",
    closeHint: "Tap outside or fold letter",
    message: `Dear Nithya,

Today is all about you.

I hope your life is filled with happiness, beautiful memories, endless smiles and wonderful surprises.

May you achieve everything your heart wishes for.

Never stop smiling, keep shining and always be happy.

Wishing you the most beautiful birthday!

Happy Birthday, Nithya ❤️`,
  },

  finale: {
    headline: "Happy Birthday, Nithya ❤️",
    subheadline: "May your world always be filled with magic.",
    replayButton: "Replay the Universe ✨",
  },

  /**
   * Optional replaceable audio tracks in `public/audio/`.
   * If files are not provided, the app automatically uses a gentle built-in
   * Web Audio celesta & ambient pad synthesizer so sound still works seamlessly.
   */
  audio: {
    trackTitle: "Magale",
    backgroundMusic: "/audio/magale.mp3",
    portalChime: "/audio/portal-chime.mp3",
    celebrationSound: "/audio/celebration.mp3",
  },
} as const;
