import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { useAuthStore } from '@/stores/auth-store';
import { usePropertyStore } from '@/stores/property-store';
import { useBookingStore } from '@/stores/booking-store';
import { useFavoriteProperties } from '@/hooks/use-property-data';

const MENU = [
  { icon: 'heart' as const, label: 'Saved Properties', route: '/(main)/(tabs)/favorites', color: '#E11D48' },
  { icon: 'calendar' as const, label: 'Bookings', route: '/bookings', color: '#1B4D3E' },
  { icon: 'time' as const, label: 'Recently Viewed', route: '/settings/recent', color: '#3B82F6' },
  { icon: 'git-compare' as const, label: 'Compare Properties', route: '/compare', color: '#8B5CF6' },
  { icon: 'settings' as const, label: 'Settings', route: '/settings', color: '#6B7280' },
  { icon: 'help-circle' as const, label: 'Help Center', route: '/settings/help', color: '#F59E0B' },
];

export default function ProfileScreen() {
  const { colors, spacing, radius } = useTheme();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const favorites = useFavoriteProperties();
  const bookingCount = useBookingStore((s) => s.bookings.length);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 120 }}>
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={[styles.header, { paddingTop: insets.top + 24 }]}>
        <Image source={{ uri: user?.avatar ?? 'https://i.pravatar.cc/150?u=profile' }} style={styles.avatar} />
        <Text style={styles.name}>{user ? `${user.firstName} ${user.lastName}` : 'Guest'}</Text>
        <Text style={styles.email}>{user?.email ?? 'guest@homeify.ng'}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{favorites.length}</Text>
            <Text style={styles.statLbl}>Saved</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statNum}>{bookingCount}</Text>
            <Text style={styles.statLbl}>Bookings</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={{ padding: spacing.lg, marginTop: -spacing.xl }}>
        {MENU.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => router.push(item.route as never)}
            style={[styles.menuItem, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.sm, ...{ shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 } }]}>
            <View style={[styles.menuIcon, { backgroundColor: `${item.color}18` }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        ))}
        <Pressable
          onPress={() => { logout(); router.replace('/(auth)/welcome'); }}
          style={[styles.menuItem, { backgroundColor: colors.errorLight, borderRadius: radius.lg, marginTop: spacing.md }]}>
          <Ionicons name="log-out-outline" size={22} color={colors.error} />
          <Text style={[styles.menuLabel, { color: colors.error, marginLeft: spacing.md }]}>Logout</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'center', paddingBottom: 40, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 4, borderColor: 'rgba(255,255,255,0.4)' },
  name: { color: '#fff', fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 16 },
  email: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 4 },
  stats: { flexDirection: 'row', marginTop: 28, alignItems: 'center' },
  stat: { alignItems: 'center', paddingHorizontal: 32 },
  statNum: { color: '#fff', fontSize: 22, fontFamily: 'Inter_700Bold' },
  statLbl: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 4 },
  divider: { width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.3)' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 18 },
  menuIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, marginLeft: 14, fontSize: 16, fontFamily: 'Inter_600SemiBold' },
});
