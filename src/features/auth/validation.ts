export const SIGN_IN_ERRORS = {
  usernameRequired: 'Username is required',
  usernameMin: 'Username must be at least 3 characters',
  passwordRequired: 'Password is required',
  passwordMin: 'Password must be at least 6 characters',
  nameRequired: 'This field is required',
} as const;

export const usernameRules = {
  required: SIGN_IN_ERRORS.usernameRequired,
  minLength: { value: 3, message: SIGN_IN_ERRORS.usernameMin },
};

export const passwordRules = {
  required: SIGN_IN_ERRORS.passwordRequired,
  minLength: { value: 6, message: SIGN_IN_ERRORS.passwordMin },
};

export const nameRules = {
  required: SIGN_IN_ERRORS.nameRequired,
};
