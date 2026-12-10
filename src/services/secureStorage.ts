import * as Keychain from 'react-native-keychain';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

const SERVICE = 'com.rasa.auth';

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Keychain.setGenericPassword('tokens', JSON.stringify(tokens), {
    service: SERVICE,
  });
}

export async function loadTokens(): Promise<AuthTokens | null> {
  const creds = await Keychain.getGenericPassword({ service: SERVICE });
  if (!creds) return null;
  try {
    return JSON.parse(creds.password) as AuthTokens;
  } catch {
    return null;
  }
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}
