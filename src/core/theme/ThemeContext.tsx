import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme as useSystemScheme } from 'react-native';

import { getColors, palette, paletteDark, radius, shadows, spacing, typography } from './tokens';
import type { ColorScheme } from './tokens';
import { useSettingsStore } from '@/stores/settings-store';

export interface Theme {
  colors: ReturnType<typeof getColors>;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  shadows: typeof shadows;
  isDark: boolean;
  scheme: ColorScheme;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useSystemScheme();
  const appearance = useSettingsStore((s) => s.appearance);
  const themePreset = useSettingsStore((s) => s.themePreset);

  const scheme: ColorScheme = useMemo(() => {
    if (appearance === 'system') return systemScheme === 'dark' ? 'dark' : 'light';
    return appearance;
  }, [appearance, systemScheme]);

  const theme = useMemo<Theme>(
    () => ({
      colors: getColors(scheme, themePreset),
      spacing,
      radius,
      typography,
      shadows,
      isDark: scheme === 'dark',
      scheme,
    }),
    [scheme, themePreset],
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      colors: getColors('light'),
      spacing,
      radius,
      typography,
      shadows,
      isDark: false,
      scheme: 'light',
    };
  }
  return ctx;
}
