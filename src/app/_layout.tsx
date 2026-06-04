import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { I18nProvider } from '@/core/i18n/I18nContext';
import { ThemeProvider } from '@/core/theme/ThemeContext';
import { useSettingsStore } from '@/stores/settings-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const appearance = useSettingsStore((s) => s.appearance);
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <I18nProvider>
        <StatusBar style={appearance === 'dark' ? 'light' : 'auto'} />
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="splash" options={{ animation: 'fade' }} />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(main)" />
          <Stack.Screen name="property/[id]" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="property/gallery" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
          <Stack.Screen name="filter" options={{ presentation: 'modal' }} />
          <Stack.Screen name="map" />
          <Stack.Screen name="compare" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="chat/[id]" />
          <Stack.Screen name="booking" />
          <Stack.Screen name="listings/[section]" />
          <Stack.Screen name="contact/[id]" />
          <Stack.Screen name="bookings" />
          <Stack.Screen name="(agent)" />
        </Stack>
        </I18nProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
