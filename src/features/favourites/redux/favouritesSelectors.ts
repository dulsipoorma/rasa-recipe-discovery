import type { RootState } from '@/redux/store';

export const selectFavourites = (state: RootState) => state.favourites.items;
export const selectFavouriteCount = (state: RootState) =>
  state.favourites.items.length;
export const selectIsFavourite = (state: RootState, mealId: string) =>
  state.favourites.items.some(item => item.idMeal === mealId);
