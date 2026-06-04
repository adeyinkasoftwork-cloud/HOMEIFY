import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useAgentStore } from '@/stores/agent-store';
import type { LeadStatus } from '@/core/types';

const STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'converted', 'lost'];

export default function LeadDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, spacing, radius } = useTheme();
  const lead = useAgentStore((s) => s.leads.find((l) => l.id === id));
  const updateLeadStatus = useAgentStore((s) => s.updateLeadStatus);

  if (!lead) return null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Lead Detail" />
      <View style={{ padding: spacing.lg }}>
        <Text style={[styles.name, { color: colors.text }]}>{lead.name}</Text>
        <Text style={{ color: colors.textSecondary }}>{lead.email} · {lead.phone}</Text>
        <Text style={[styles.section, { color: colors.text, marginTop: spacing.xl }]}>Status</Text>
        <View style={styles.statusRow}>
          {STATUSES.map((s) => (
            <Button key={s} title={s} size="sm" variant={lead.status === s ? 'primary' : 'outline'} onPress={() => updateLeadStatus(lead.id, s)} style={{ marginRight: 6, marginBottom: 6 }} />
          ))}
        </View>
        <Text style={[styles.section, { color: colors.text, marginTop: spacing.lg }]}>Notes</Text>
        <Text style={{ color: colors.textSecondary, lineHeight: 22 }}>{lead.notes}</Text>
        <Text style={[styles.section, { color: colors.text, marginTop: spacing.xl }]}>Activity Timeline</Text>
        {lead.activities.map((a) => (
          <View key={a.id} style={[styles.activity, { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm }]}>
            <Text style={{ color: colors.text, fontFamily: 'Inter_500Medium' }}>{a.action}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 11, marginTop: 4 }}>{new Date(a.createdAt).toLocaleString()}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  name: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  section: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 8 },
  statusRow: { flexDirection: 'row', flexWrap: 'wrap' },
  activity: {},
});
