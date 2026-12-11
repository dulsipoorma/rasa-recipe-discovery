import type { MealSummary } from '@/features/recipes/types';
import { storage, StorageKeys } from '@/utils/storage';

function isStoredMeal(value: unknown): value is MealSummary {
  if (!value || typeof value !== 'object') return false;
  const m = value as Record<string, unknown>;
  return (
    typeof m.idMeal === 'string' &&
    typeof m.strMeal === 'string' &&
    typeof m.strMealThumb === 'string'
  );
}

export function loadFavourites(): MealSummary[] {
  const raw = storage.getString(StorageKeys.FAVOURITES);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isStoredMeal) : [];
  } catch {
    return [];
  }
}

export function saveFavourites(items: MealSummary[]): void {
  storage.set(StorageKeys.FAVOURITES, JSON.stringify(items));
}
