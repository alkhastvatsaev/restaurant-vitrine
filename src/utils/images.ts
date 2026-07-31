import type { Dish } from '../config/site';

/** Chemins images fixes — jamais dans la config métier */
export const IMAGES = {
  logo: '/images/logo.png',
  hero: '/images/hero.jpg',
  about: '/images/about.jpg',
  og: '/images/hero.jpg',
  dish: (slot: 1 | 2 | 3 | 4 | 5 | 6) => `/images/dish-${slot}.jpg` as const,
} as const;

export function dishImage(dish: Dish): string | undefined {
  if (!dish.imageSlot) return undefined;
  return IMAGES.dish(dish.imageSlot);
}
