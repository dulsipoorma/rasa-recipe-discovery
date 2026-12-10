import { call, put } from 'redux-saga/effects';
import type { ThunkAction } from '@reduxjs/toolkit';

export function* dispatchThunk<Result>(
  thunk: ThunkAction<PromiseLike<Result>, unknown, unknown, never>,
): Generator<unknown, Result, unknown> {
  const pending = yield put(thunk as never);
  return (yield call(() => pending)) as Result;
}
