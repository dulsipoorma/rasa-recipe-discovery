import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MealSummary } from '@/features/recipes/types';

type FavouritesState = { items: MealSummary[] };
const initialState: FavouritesState = { items: [] };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    setFavourites(state, action: PayloadAction<MealSummary[]>) {
      state.items = action.payload;
    },
    toggleFavourite(state, action: PayloadAction<MealSummary>) {
      const idx = state.items.findIndex(
        item => item.idMeal === action.payload.idMeal,
      );
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.unshift(action.payload);
      }
    },
  },
});

export const { setFavourites, toggleFavourite } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
