import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { AppNavigator } from '@/navigation/AppNavigator';
import { store } from '@/redux/store';
import { ThemeProvider } from '@/theme/ThemeContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <ThemeProvider>
          <AppNavigator />
        </ThemeProvider>
      </Provider>
    </SafeAreaProvider>
  );
}
