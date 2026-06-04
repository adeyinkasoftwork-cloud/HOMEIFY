import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';

interface SegmentedControlProps<T extends string> {
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const { colors, radius, spacing } = useTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[
              styles.pill,
              {
                backgroundColor: active ? colors.primary : colors.borderLight,
                borderRadius: radius.pill,
                paddingHorizontal: spacing.lg,
                paddingVertical: spacing.sm,
              },
            ]}>
            <Text
              style={{
                color: active ? colors.textInverse : colors.textSecondary,
                fontFamily: active ? 'Inter_600SemiBold' : 'Inter_500Medium',
                fontSize: 14,
              }}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pill: { marginRight: 0 },
});
