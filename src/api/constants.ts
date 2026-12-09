export const API_ERRORS = {
  network: "Can't reach the server. Check your connection and try again.",
  timeout: 'The server took too long to respond. Please try again.',
  server: 'The server had a problem. Please try again in a moment.',
  generic: 'Something went wrong. Please try again.',
} as const;

export type ApiError = {
  status?: number | string;
  data?: { message?: string } | null;
};

export function getErrorMessage(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return API_ERRORS.generic;
  }
  const err = error as ApiError;
  if (err.status === 'FETCH_ERROR') return API_ERRORS.network;
  if (err.status === 'TIMEOUT_ERROR') return API_ERRORS.timeout;
  if (typeof err.status === 'number') {
    if (err.status >= 500) return API_ERRORS.server;
    if (err.status >= 400 && err.data?.message) return err.data.message;
  }
  return API_ERRORS.generic;
}
