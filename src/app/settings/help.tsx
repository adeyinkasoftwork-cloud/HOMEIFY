import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { FAQ } from '@/data/faq';

export default function HelpScreen() {
  const { colors, spacing, radius } = useTheme();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Help Center" />
      <View style={{ padding: spacing.lg }}>
        <Text style={{ color: colors.textSecondary, marginBottom: spacing.lg }}>Frequently Asked Questions</Text>
        {FAQ.map((item, i) => (
          <Pressable
            key={i}
            onPress={() => setOpen(open === i ? null : i)}
            style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.sm, padding: spacing.lg }]}>
            <View style={styles.qRow}>
              <Text style={{ color: colors.text, flex: 1, fontFamily: 'Inter_600SemiBold' }}>{item.q}</Text>
              <Ionicons name={open === i ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textMuted} />
            </View>
            {open === i && <Text style={{ color: colors.textSecondary, marginTop: 12, lineHeight: 22 }}>{item.a}</Text>}
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {},
  qRow: { flexDirection: 'row', alignItems: 'center' },
});
