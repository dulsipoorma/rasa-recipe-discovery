export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
};

export type SignInRequest = { username: string; password: string };
export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
};
