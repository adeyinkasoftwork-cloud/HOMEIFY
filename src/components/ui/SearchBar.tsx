import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
  editable?: boolean;
  onPress?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search location, city, property...',
  onFilterPress,
  editable = true,
  onPress,
}: SearchBarProps) {
  const { colors, radius, shadows, spacing } = useTheme();

  const content = (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          ...shadows.sm,
        },
      ]}>
      <Ionicons name="search" size={20} color={colors.textMuted} style={{ marginLeft: spacing.lg }} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        editable={editable && !onPress}
        style={[styles.input, { color: colors.text }]}
        pointerEvents={onPress ? 'none' : 'auto'}
      />
      <Pressable
        onPress={onFilterPress ?? (() => router.push('/filter'))}
        style={[styles.filterBtn, { backgroundColor: colors.primary, borderRadius: radius.md }]}>
        <Ionicons name="options-outline" size={20} color={colors.textInverse} />
      </Pressable>
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{content}</Pressable>;
  }
  return content;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 52,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontFamily: 'Inter_400Regular',
  },
  filterBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
});
