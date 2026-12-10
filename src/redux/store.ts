import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { baseApi } from '@/api/baseApi';
import { authSagaActions } from '@/features/auth/saga/authSaga';
import { favouritesSagaActions } from '@/features/favourites/saga/favouritesSaga';
import { rootReducer } from './rootReducer';
import { rootSaga } from './rootSaga';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      baseApi.middleware,
      sagaMiddleware,
    ),
});

sagaMiddleware.run(rootSaga);
store.dispatch(authSagaActions.restore());
store.dispatch(favouritesSagaActions.restore());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
