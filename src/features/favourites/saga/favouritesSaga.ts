import { createAction } from '@reduxjs/toolkit';
import { call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import type { MealSummary } from '@/features/recipes/types';
import { selectFavourites } from '../redux/favouritesSelectors';
import { setFavourites, toggleFavourite } from '../redux/favouritesSlice';
import { loadFavourites, saveFavourites } from '../utils/favouritesStorage';

export const favouritesSagaActions = {
  restore: createAction('favouritesSaga/restore'),
  toggle: createAction<MealSummary>('favouritesSaga/toggle'),
};

function* restoreFavouritesSaga() {
  const items = (yield call(loadFavourites)) as MealSummary[];
  yield put(setFavourites(items));
}

function* toggleFavouriteSaga(
  action: ReturnType<typeof favouritesSagaActions.toggle>,
) {
  yield put(toggleFavourite(action.payload));
  const items = (yield select(selectFavourites)) as MealSummary[];
  yield call(saveFavourites, items);
}

export function* favouritesSaga() {
  yield takeLatest(favouritesSagaActions.restore.type, restoreFavouritesSaga);
  yield takeEvery(favouritesSagaActions.toggle.type, toggleFavouriteSaga);
}
