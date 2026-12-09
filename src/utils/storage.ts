import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export const StorageKeys = {
  FAVOURITES: 'favourites',
  USER_PROFILE: 'user_profile',
  THEME_MODE: 'theme_mode',
} as const;
