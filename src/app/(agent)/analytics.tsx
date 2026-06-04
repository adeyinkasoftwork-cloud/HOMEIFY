import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

const MOCK_CHART = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];

export default function AnalyticsScreen() {
  const { colors, spacing, radius } = useTheme();
  const max = Math.max(...MOCK_CHART);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Analytics" />
      <View style={{ padding: spacing.lg }}>
        {[
          { label: 'Views', value: '12,450' },
          { label: 'Inquiries', value: '186' },
          { label: 'Bookings', value: '42' },
          { label: 'Conversion Rate', value: '3.4%' },
        ].map((m) => (
          <View key={m.label} style={[styles.metric, { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.sm }]}>
            <Text style={{ color: colors.textMuted, fontSize: 13 }}>{m.label}</Text>
            <Text style={{ color: colors.text, fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 4 }}>{m.value}</Text>
          </View>
        ))}
        <Text style={[styles.chartTitle, { color: colors.text, marginTop: spacing.xl }]}>Property Performance</Text>
        <View style={[styles.chart, { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginTop: spacing.md }]}>
          <View style={styles.bars}>
            {MOCK_CHART.map((v, i) => (
              <View key={i} style={styles.barCol}>
                <View style={[styles.bar, { height: (v / max) * 120, backgroundColor: colors.primary, borderRadius: 4 }]} />
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  metric: {},
  chartTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  chart: { height: 180 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 140 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: { width: 12, minHeight: 4 },
});
