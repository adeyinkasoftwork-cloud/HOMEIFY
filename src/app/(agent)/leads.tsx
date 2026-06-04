import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAgentStore } from '@/stores/agent-store';

export default function LeadsScreen() {
  const { colors, spacing, radius } = useTheme();
  const leads = useAgentStore((s) => s.leads);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Leads" />
      <FlatList
        data={leads}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/(agent)/lead-detail', params: { id: item.id } })}
            style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.sm, padding: spacing.lg }]}>
            <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold' }}>{item.name}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 4 }}>{item.email}</Text>
            <View style={[styles.badge, { backgroundColor: colors.secondary, marginTop: 8, alignSelf: 'flex-start', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 }]}>
              <Text style={{ color: colors.primary, fontSize: 11, textTransform: 'capitalize' }}>{item.status}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {},
  badge: {},
});
