import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';

interface GlassViewProps extends ViewProps {
  intensity?: number;
  borderRadius?: number;
}

export function GlassView({ children, style, intensity = 60, borderRadius = 28, ...props }: GlassViewProps) {
  const { colors, isDark } = useTheme();

  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          styles.webGlass,
          {
            backgroundColor: colors.surfaceGlass,
            borderRadius,
            borderColor: colors.glassBorder,
          },
          style,
        ]}
        {...props}>
        {children}
      </View>
    );
  }

  return (
    <View style={[{ borderRadius, overflow: 'hidden' }, style]} {...props}>
      <BlurView
        intensity={intensity}
        tint={isDark ? 'dark' : 'light'}
        style={[StyleSheet.absoluteFill, { borderRadius }]}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: colors.surfaceGlass,
            borderRadius,
            borderWidth: 1,
            borderColor: colors.glassBorder,
          },
        ]}
      />
      <View style={{ position: 'relative' }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  webGlass: {
    borderWidth: 1,
    backdropFilter: 'blur(20px)',
  } as object,
});
