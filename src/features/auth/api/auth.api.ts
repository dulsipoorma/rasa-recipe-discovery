import { baseApi } from '@/api/baseApi';
import type { AuthUser, RegisterRequest, SignInRequest } from '../types';

type SignInResponse = AuthUser & { accessToken: string; refreshToken: string };
export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: build => ({
    login: build.mutation<AuthSession, SignInRequest>({
      query: body => ({
        url: 'https://dummyjson.com/auth/login',
        method: 'POST',
        body,
      }),
      transformResponse: ({
        accessToken,
        refreshToken,
        ...user
      }: SignInResponse): AuthSession => ({
        accessToken,
        refreshToken,
        user,
      }),
    }),
    register: build.mutation<AuthUser, RegisterRequest>({
      query: body => ({
        url: 'https://dummyjson.com/users/add',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useRegisterMutation } = authApi;
