import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from '../types';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  restoring: boolean;
  error: string | null;
};

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  restoring: true,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(
      state,
      action: PayloadAction<{ token: string; user: AuthUser }>,
    ) {
      state.loading = false;
      state.restoring = false;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = null;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.restoring = false;
      state.error = action.payload;
    },
    logoutDone(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.restoring = false;
      state.error = null;
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure, logoutDone } =
  authSlice.actions;
export const authReducer = authSlice.reducer;
