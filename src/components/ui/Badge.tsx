import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';

type BadgeVariant = 'verified' | 'featured' | 'new' | 'default' | 'warning';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function Badge({ label, variant = 'default', icon }: BadgeProps) {
  const { colors, radius, spacing } = useTheme();

  const config = {
    verified: { bg: colors.successLight, text: colors.verified, iconName: 'checkmark-circle' as const },
    featured: { bg: colors.warningLight, text: colors.featured, iconName: 'star' as const },
    new: { bg: colors.successLight, text: colors.new, iconName: undefined },
    warning: { bg: colors.warningLight, text: colors.warning, iconName: undefined },
    default: { bg: colors.secondary, text: colors.primary, iconName: undefined },
  }[variant];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.bg,
          borderRadius: radius.sm,
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.xs,
        },
      ]}>
      {(icon ?? config.iconName) ? (
        <Ionicons name={icon ?? config.iconName!} size={12} color={config.text} style={{ marginRight: 4 }} />
      ) : null}
      <Text style={[styles.text, { color: config.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
  text: { fontSize: 11, fontFamily: 'Inter_600SemiBold', fontWeight: '600' },
});
