import { all, fork } from 'redux-saga/effects';
import { authSaga } from '@/features/auth/saga/authSaga';
import { favouritesSaga } from '@/features/favourites/saga/favouritesSaga';

export function* rootSaga() {
  yield all([fork(authSaga), fork(favouritesSaga)]);
}
