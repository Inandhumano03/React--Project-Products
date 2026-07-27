export const CATEGORIES = [
  "Coffee",
  "Tea",
  "Desserts",
] as const;

export type Category = (typeof CATEGORIES)[number];