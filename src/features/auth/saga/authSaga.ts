import { createAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from 'redux-saga/effects';
import { API_ERRORS, getErrorMessage } from '@/api/constants';
import { dispatchThunk } from '@/redux/dispatchThunk';
import {
  clearTokens,
  loadTokens,
  saveTokens,
  type AuthTokens,
} from '@/services/secureStorage';
import { storage, StorageKeys } from '@/utils/storage';
import { authApi, type AuthSession } from '../api/auth.api';
import {
  loginFailure,
  loginRequest,
  loginSuccess,
  logoutDone,
} from '../redux/authSlice';
import type { AuthUser, SignInRequest } from '../types';

export const authSagaActions = {
  login: createAction<SignInRequest>('authSaga/login'),
  restore: createAction('authSaga/restore'),
  logout: createAction('authSaga/logout'),
};

function saveUser(user: AuthUser) {
  storage.set(StorageKeys.USER_PROFILE, JSON.stringify(user));
}

function loadUser(): AuthUser | null {
  const raw = storage.getString(StorageKeys.USER_PROFILE);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function* loginSaga(action: ReturnType<typeof authSagaActions.login>) {
  try {
    yield put(loginRequest());
    const result = (yield call(
      dispatchThunk,
      authApi.endpoints.login.initiate(action.payload) as never,
    )) as { data?: AuthSession; error?: unknown };

    if ('error' in result && result.error) {
      yield put(loginFailure(getErrorMessage(result.error)));
      return;
    }
    if (!result.data) {
      yield put(loginFailure(API_ERRORS.generic));
      return;
    }
    const { accessToken, refreshToken, user } = result.data;
    yield call(saveTokens, { accessToken, refreshToken });
    yield call(saveUser, user);
    yield put(loginSuccess({ token: accessToken, user }));
  } catch {
    yield put(loginFailure(API_ERRORS.generic));
  }
}

function* restoreSessionSaga() {
  const tokens = (yield call(loadTokens)) as AuthTokens | null;
  const user = (yield call(loadUser)) as AuthUser | null;
  if (tokens?.accessToken && user) {
    yield put(loginSuccess({ token: tokens.accessToken, user }));
  } else {
    yield put(logoutDone());
  }
}

function* logoutSaga() {
  yield call(clearTokens);
  storage.remove(StorageKeys.USER_PROFILE);
  yield put(logoutDone());
}

export function* authSaga() {
  yield takeLatest(authSagaActions.login.type, loginSaga);
  yield takeLatest(authSagaActions.restore.type, restoreSessionSaga);
  yield takeLatest(authSagaActions.logout.type, logoutSaga);
}
