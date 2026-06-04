import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '@/core/theme/ThemeContext';
import { useAgentStore } from '@/stores/agent-store';
import { useAuthStore } from '@/stores/auth-store';
import { formatNumber } from '@/utils/format';
import { mockData } from '@/data/mock';

const STATS: { key: string; label: string; icon: keyof typeof Ionicons.glyphMap; route: string }[] = [
  { key: 'listings', label: 'Total Listings', icon: 'home', route: '/(agent)/manage-listings' },
  { key: 'active', label: 'Active', icon: 'checkmark-circle', route: '/(agent)/manage-listings?filter=active' },
  { key: 'leads', label: 'Leads', icon: 'people', route: '/(agent)/leads' },
  { key: 'views', label: 'Views', icon: 'eye', route: '/(agent)/analytics' },
  { key: 'messages', label: 'Messages', icon: 'chatbubbles', route: '/(main)/(tabs)/chat' },
  { key: 'bookings', label: 'Bookings', icon: 'calendar', route: '/bookings' },
];

export default function AgentDashboard() {
  const { colors, spacing, radius, shadows } = useTheme();
  const insets = useSafeAreaInsets();
  const listings = useAgentStore((s) => s.myListings);
  const leads = useAgentStore((s) => s.leads);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const agent = mockData.agents[0];

  const active = listings.filter((l) => l.status === 'active').length;
  const totalViews = listings.reduce((s, l) => s + l.views, 0);

  const values: Record<string, number> = {
    listings: listings.length,
    active,
    leads: leads.length,
    views: totalViews,
    messages: 12,
    bookings: 5,
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 40 }}>
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={[styles.header, { paddingTop: insets.top + 20, paddingHorizontal: spacing.lg, paddingBottom: spacing.xxxl }]}>
        <View style={styles.profileRow}>
          <Image source={{ uri: user?.avatar ?? agent.avatar }} style={styles.avatar} />
          <View style={{ flex: 1, marginLeft: spacing.lg }}>
            <Text style={styles.agentName}>{user?.firstName ?? agent.name.split(' ')[0]} {user?.lastName ?? ''}</Text>
            <Text style={styles.agentRole}>Verified Agent</Text>
            <View style={styles.stars}>
              <Ionicons name="star" size={14} color={colors.accentGold} />
              <Text style={styles.rating}>{agent.rating.toFixed(1)} · {formatNumber(agent.reviewCount)} reviews</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <View style={[styles.statsGrid, { paddingHorizontal: spacing.lg, marginTop: -spacing.xl }]}>
        {STATS.map((s) => (
          <Pressable
            key={s.key}
            onPress={() => router.push(s.route as never)}
            style={[styles.statCard, { backgroundColor: colors.surface, borderRadius: radius.xl, ...shadows.md }]}>
            <Ionicons name={s.icon} size={22} color={colors.primary} />
            <Text style={[styles.statVal, { color: colors.text }]}>{formatNumber(values[s.key])}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>{s.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ padding: spacing.lg }}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
        {[
          { label: 'Create Listing', route: '/(agent)/create-listing', icon: 'add-circle' as const },
          { label: 'Analytics', route: '/(agent)/analytics', icon: 'bar-chart' as const },
          { label: 'Settings', route: '/settings', icon: 'settings' as const },
        ].map((a) => (
          <Pressable key={a.label} onPress={() => router.push(a.route as never)} style={[styles.action, { backgroundColor: colors.surface, borderRadius: radius.lg, marginTop: spacing.sm, ...shadows.sm }]}>
            <Ionicons name={a.icon} size={22} color={colors.primary} />
            <Text style={{ color: colors.text, flex: 1, marginLeft: spacing.md, fontFamily: 'Inter_600SemiBold' }}>{a.label}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        ))}
        <Pressable onPress={() => { logout(); router.replace('/(auth)/welcome'); }} style={{ marginTop: spacing.xxl, alignItems: 'center' }}>
          <Text style={{ color: colors.error, fontFamily: 'Inter_600SemiBold' }}>Logout</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: 'rgba(255,255,255,0.35)' },
  agentName: { color: '#fff', fontSize: 22, fontFamily: 'Inter_700Bold' },
  agentRole: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
  stars: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 4 },
  rating: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { width: '47%', padding: 18 },
  statVal: { fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 10 },
  statLabel: { fontSize: 12, marginTop: 4, fontFamily: 'Inter_500Medium' },
  sectionTitle: { fontSize: 20, fontFamily: 'Inter_700Bold', marginBottom: 8 },
  action: { flexDirection: 'row', alignItems: 'center', padding: 18 },
});
