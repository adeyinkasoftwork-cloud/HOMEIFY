import { ScrollView, StyleSheet, Text } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

export default function TermsScreen() {
  const { colors, spacing } = useTheme();
  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Terms & Privacy" />
      <Text style={{ color: colors.textSecondary, padding: spacing.lg, lineHeight: 22 }}>
        EstateNG Terms of Service and Privacy Policy. This is placeholder legal content for the MVP frontend.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
