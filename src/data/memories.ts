export type MemoryCategory = "baby" | "her" | "friendship";

export interface MemoryItem {
  id: number;
  image: string;
  caption: string;
  date?: string;
  category?: MemoryCategory;
  /** Optional natural aspect ratio (width / height) computed on load */
  aspectRatio?: number;
  /** Marks locally uploaded preview images so object URLs can be revoked safely */
  isLocalUpload?: boolean;
}

/**
 * Nithya's curated memory chapters:
 * - Little Nithya (Baby photos: baby-1.jpeg to baby-9.jpeg)
 * - Radiant Nithya (Her photos: her-1.jpeg to her-9.jpeg)
 * - Our Friendship (friendship-1.jpeg)
 */
export const memories: MemoryItem[] = [
  // Chapter: Little Nithya (Baby)
  {
    id: 1,
    image: "/images/nithya/baby-1.jpeg",
    caption: "Tiny footsteps, endless wonder",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 2,
    image: "/images/nithya/baby-2.jpeg",
    caption: "A smile that lit up every room",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 3,
    image: "/images/nithya/baby-3.jpeg",
    caption: "Pure innocence and starry eyes",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 4,
    image: "/images/nithya/baby-4.jpeg",
    caption: "Sweetest little daydreamer",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 5,
    image: "/images/nithya/baby-5.jpeg",
    caption: "Moments wrapped in warmth",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 6,
    image: "/images/nithya/baby-6.jpeg",
    caption: "Little giggles, big heart",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 7,
    image: "/images/nithya/baby-7.jpeg",
    caption: "Where all the magic first began",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 8,
    image: "/images/nithya/baby-8.jpeg",
    caption: "Cherished childhood sunshine",
    date: "Little Nithya",
    category: "baby",
  },
  {
    id: 9,
    image: "/images/nithya/baby-9.jpeg",
    caption: "Forever precious",
    date: "Little Nithya",
    category: "baby",
  },

  // Chapter: Radiant Nithya (Her)
  {
    id: 10,
    image: "/images/nithya/her-1.jpeg",
    caption: "Grace in every glance",
    date: "Nithya",
    category: "her",
  },
  {
    id: 11,
    image: "/images/nithya/her-2.jpeg",
    caption: "A golden glow that never fades",
    date: "Nithya",
    category: "her",
  },
  {
    id: 12,
    image: "/images/nithya/her-3.jpeg",
    caption: "Radiant smiles and quiet magic",
    date: "Nithya",
    category: "her",
  },
  {
    id: 13,
    image: "/images/nithya/her-4.jpeg",
    caption: "Unforgettable elegance",
    date: "Nithya",
    category: "her",
  },
  {
    id: 14,
    image: "/images/nithya/her-5.jpeg",
    caption: "Joy that brightens the universe",
    date: "Nithya",
    category: "her",
  },
  {
    id: 15,
    image: "/images/nithya/her-6.jpeg",
    caption: "Simply timeless",
    date: "Nithya",
    category: "her",
  },
  {
    id: 16,
    image: "/images/nithya/her-7.jpeg",
    caption: "Shining brighter every year",
    date: "Nithya",
    category: "her",
  },
  {
    id: 17,
    image: "/images/nithya/her-8.jpeg",
    caption: "Moments of pure happiness",
    date: "Nithya",
    category: "her",
  },
  {
    id: 18,
    image: "/images/nithya/her-9.jpeg",
    caption: "Always unforgettable",
    date: "Nithya",
    category: "her",
  },

  // Chapter: Our Friendship
  {
    id: 19,
    image: "/images/nithya/friendship-1.jpeg",
    caption: "Two souls, one timeless friendship",
    date: "Our Friendship",
    category: "friendship",
  },
];
