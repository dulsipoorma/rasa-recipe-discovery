import {
  passwordRules,
  SIGN_IN_ERRORS,
  usernameRules,
} from '@/features/auth/validation';

describe('auth validation rules', () => {
  it('enforces required and minimum lengths', () => {
    expect(usernameRules.required).toBe(SIGN_IN_ERRORS.usernameRequired);
    expect(usernameRules.minLength.value).toBe(3);
    expect(passwordRules.required).toBe(SIGN_IN_ERRORS.passwordRequired);
    expect(passwordRules.minLength.value).toBe(6);
  });
});
