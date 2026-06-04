import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { SearchBar } from '@/components/ui/SearchBar';
import { PropertyCard } from '@/components/property/PropertyCard';
import type { PropertyCategory } from '@/core/types';
import { propertyService } from '@/services/property-service';
import { usePropertyStore } from '@/stores/property-store';
import { useSettingsStore } from '@/stores/settings-store';
import { useAuthStore } from '@/stores/auth-store';
import { useNotificationStore } from '@/stores/notification-store';
import { defaultFilters } from '@/core/types';

const CATEGORIES: { label: string; value: PropertyCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Buy', value: 'buy' },
  { label: 'Rent', value: 'rent' },
  { label: 'Lease', value: 'lease' },
  { label: 'Shortlet', value: 'shortlet' },
];

function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      <Pressable onPress={onSeeAll}>
        <Text style={[styles.seeAll, { color: colors.primary }]}>View All</Text>
      </Pressable>
    </View>
  );
}

export default function HomeScreen() {
  const { colors, spacing, radius } = useTheme();
  const insets = useSafeAreaInsets();
  const category = usePropertyStore((s) => s.category);
  const setCategory = usePropertyStore((s) => s.setCategory);
  const location = useSettingsStore((s) => s.selectedLocation);
  const user = useAuthStore((s) => s.user);
  const unread = useNotificationStore((s) => s.unreadCount());

  const cat = category;
  const featured = propertyService.getFeatured(cat)[0];
  const featuredList = propertyService.getFeatured(cat).slice(1, 6);
  const popular = propertyService.getPopular(cat).slice(0, 6);
  const nearby = propertyService.search({ ...defaultFilters, city: location }, cat).slice(0, 6);
  const recent = propertyService.getRecent(cat).slice(0, 6);
  const luxury = propertyService.getLuxury(cat).slice(0, 6);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={[styles.header, { paddingTop: insets.top + spacing.md, paddingHorizontal: spacing.lg }]}>
          <Image
            source={{ uri: user?.avatar ?? 'https://i.pravatar.cc/150?u=homeuser' }}
            style={[styles.avatar, { borderColor: colors.border }]}
          />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>Hi, {user?.firstName ?? 'Guest'}</Text>
            <Pressable style={styles.locRow} onPress={() => router.push('/settings/location')}>
              <Ionicons name="location" size={16} color={colors.primary} />
              <Text style={[styles.locText, { color: colors.text }]}>{location}</Text>
              <Ionicons name="chevron-down" size={14} color={colors.textMuted} />
            </Pressable>
          </View>
          <Pressable onPress={() => router.push('/notifications')} style={[styles.bell, { backgroundColor: colors.surface, borderRadius: radius.pill }]}>
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
            {unread > 0 && <View style={[styles.dot, { backgroundColor: colors.error }]} />}
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <SearchBar onPress={() => router.push('/(main)/(tabs)/search')} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.sm, marginTop: spacing.lg }}>
          {CATEGORIES.map((c) => {
            const active = (c.value === 'all' && category === 'rent') || c.value === category;
            const onPress = () => setCategory(c.value === 'all' ? 'rent' : c.value);
            return (
              <Pressable
                key={c.label}
                onPress={onPress}
                style={[styles.catPill, { backgroundColor: active ? colors.primary : colors.surface, borderRadius: radius.pill, borderWidth: active ? 0 : 1, borderColor: colors.border }]}>
                <Text style={{ color: active ? colors.textInverse : colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 14 }}>{c.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xxl }}>
          <SectionHeader title="Featured Listings" onSeeAll={() => router.push('/listings/featured')} />
          {featured ? <PropertyCard property={featured} variant="featured" /> : null}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
            {featuredList.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 260 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xxl }}>
          <SectionHeader title="Popular" onSeeAll={() => router.push('/listings/popular')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {popular.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 200 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xxl }}>
          <SectionHeader title="Nearby" onSeeAll={() => router.push('/listings/nearby')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {nearby.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 200 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xxl }}>
          <SectionHeader title="Recently Added" onSeeAll={() => router.push('/listings/recent')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {recent.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 200 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xxl }}>
          <SectionHeader title="Luxury Collection" onSeeAll={() => router.push('/listings/luxury')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {luxury.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 200 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>

        <Pressable
          onPress={() => router.push('/map')}
          style={[styles.mapCta, { backgroundColor: colors.primary, margin: spacing.lg, borderRadius: radius.xxl }]}>
          <Ionicons name="map" size={28} color={colors.textInverse} />
          <View style={{ marginLeft: spacing.lg, flex: 1 }}>
            <Text style={{ color: colors.textInverse, fontFamily: 'Inter_600SemiBold', fontSize: 16 }}>Explore on Map</Text>
            <Text style={{ color: colors.secondary, fontSize: 13, marginTop: 4 }}>Live property pins near you</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={colors.textInverse} />
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2 },
  greeting: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  locText: { fontSize: 17, fontFamily: 'Inter_700Bold' },
  bell: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4 },
  catPill: { paddingHorizontal: 20, paddingVertical: 10, marginRight: 8 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  seeAll: { fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  mapCta: { flexDirection: 'row', alignItems: 'center', padding: 20 },
});
