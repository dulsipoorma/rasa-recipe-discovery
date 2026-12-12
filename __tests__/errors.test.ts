import { API_ERRORS, getErrorMessage } from '@/api/constants';

describe('getErrorMessage', () => {
  test.each([
    [{ status: 'FETCH_ERROR' }, API_ERRORS.network],
    [{ status: 'TIMEOUT_ERROR' }, API_ERRORS.timeout],
    [{ status: 503, data: null }, API_ERRORS.server],
    [
      { status: 401, data: { message: 'Invalid credentials' } },
      'Invalid credentials',
    ],
  ])('maps %o', (error, expected) => {
    expect(getErrorMessage(error)).toBe(expected);
  });
});
