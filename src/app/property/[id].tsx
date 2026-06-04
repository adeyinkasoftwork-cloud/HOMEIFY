import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { ShareSheet } from '@/components/ui/ShareSheet';
import { PropertyCard } from '@/components/property/PropertyCard';
import { propertyService } from '@/services/property-service';
import { usePropertyStore } from '@/stores/property-store';
import { BathIcon } from '@/components/ui/BathIcon';

const { width } = Dimensions.get('window');
const TABS = ['Overview', 'Gallery', 'Review'] as const;

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, spacing, radius } = useTheme();
  const insets = useSafeAreaInsets();
  const property = propertyService.getById(id!);
  const toggleFavorite = usePropertyStore((s) => s.toggleFavorite);
  const isFavorite = usePropertyStore((s) => s.isFavorite(id!));
  const addToCompare = usePropertyStore((s) => s.addToCompare);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (property?.id) usePropertyStore.getState().addRecentlyViewed(property.id);
  }, [property?.id]);

  if (!property) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const similar = propertyService.getSimilar(property);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View>
          <FlatList
            data={property.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => setGalleryIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
            renderItem={({ item }) => (
              <Pressable onPress={() => router.push({ pathname: '/property/gallery', params: { id: property.id, index: String(galleryIndex) } })}>
                <Image source={{ uri: item }} style={{ width, height: 340 }} contentFit="cover" />
              </Pressable>
            )}
            keyExtractor={(_, i) => String(i)}
          />
          <View style={[styles.topBar, { paddingTop: insets.top + 8, paddingHorizontal: spacing.lg }]}>
            <Pressable onPress={() => router.back()} style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
              <Ionicons name="chevron-back" size={24} color={colors.text} />
            </Pressable>
            <View style={{ flexDirection: 'row' }}>
              <Pressable onPress={() => toggleFavorite(property.id)} style={[styles.iconBtn, { backgroundColor: colors.surface, marginRight: 8 }]}>
                <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? colors.error : colors.text} />
              </Pressable>
              <Pressable onPress={() => setShareOpen(true)} style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
                <Ionicons name="share-outline" size={22} color={colors.text} />
              </Pressable>
            </View>
          </View>
          <View style={[styles.thumbs, { bottom: 24, left: spacing.lg }]}>
            {property.images.slice(0, 4).map((img, i) => (
              <Image key={i} source={{ uri: img }} style={[styles.thumb, { borderColor: i === galleryIndex ? colors.primary : 'transparent' }]} />
            ))}
            {property.images.length > 4 && (
              <View style={[styles.thumb, styles.moreThumb, { backgroundColor: colors.overlay }]}>
                <Text style={{ color: '#fff', fontFamily: 'Inter_600SemiBold' }}>+{property.images.length - 4}</Text>
              </View>
            )}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderTopLeftRadius: radius.xxl, borderTopRightRadius: radius.xxl, marginTop: -28, padding: spacing.lg }]}>
          <View style={[styles.luxBadge, { backgroundColor: colors.secondary }]}>
            <Ionicons name="ribbon-outline" size={14} color={colors.primary} />
            <Text style={{ color: colors.primary, marginLeft: 6, fontFamily: 'Inter_600SemiBold', fontSize: 12 }}>Luxury Residence</Text>
          </View>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={colors.star} />
            <Text style={{ color: colors.text, marginLeft: 4, fontFamily: 'Inter_600SemiBold' }}>
              {property.rating.toFixed(1)} ({property.reviewCount} Reviews)
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{property.title}</Text>
          <Text style={{ color: colors.textMuted, marginTop: 4 }}>{property.location}</Text>

          <View style={[styles.tabs, { marginTop: spacing.lg }]}>
            {TABS.map((t) => (
              <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}>
                <Text style={{ color: tab === t ? colors.primary : colors.textMuted, fontFamily: 'Inter_600SemiBold' }}>{t}</Text>
              </Pressable>
            ))}
          </View>

          {tab === 'Overview' && (
            <>
              <View style={[styles.specs, { marginTop: spacing.lg }]}>
                <SpecBox icon="bed-outline" label={`${property.bedrooms} Beds`} colors={colors} />
                <SpecBox bath label={`${property.bathrooms} Baths`} colors={colors} />
                <SpecBox icon="resize-outline" label={`${property.area} ${property.areaUnit}`} colors={colors} />
              </View>
              <Text style={[styles.section, { color: colors.text, marginTop: spacing.xl }]}>Description</Text>
              <Text style={{ color: colors.textSecondary, lineHeight: 24, marginTop: 8 }}>{property.description}</Text>
              <Text style={[styles.section, { color: colors.text, marginTop: spacing.xl }]}>Amenities</Text>
              <View style={styles.tags}>
                {property.amenities.map((a) => (
                  <View key={a} style={[styles.tag, { backgroundColor: colors.borderLight, borderRadius: radius.pill }]}>
                    <Text style={{ color: colors.text, fontSize: 13 }}>{a}</Text>
                  </View>
                ))}
              </View>
            </>
          )}
          {tab === 'Gallery' && (
            <View style={styles.galleryGrid}>
              {property.images.map((img, i) => (
                <Image key={i} source={{ uri: img }} style={[styles.gImg, { borderRadius: radius.md }]} contentFit="cover" />
              ))}
            </View>
          )}
          {tab === 'Review' && (
            <Text style={{ color: colors.textSecondary, marginTop: 16, lineHeight: 22 }}>
              Excellent property with great amenities. Verified tenants recommend this listing.
            </Text>
          )}

          <Text style={[styles.section, { color: colors.text, marginTop: spacing.xxl }]}>Similar Properties</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
            {similar.map((p) => (
              <View key={p.id} style={{ marginRight: spacing.md, width: 260 }}>
                <PropertyCard property={p} variant="vertical" />
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 12, borderTopColor: colors.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>Price</Text>
          <Text style={{ color: colors.text, fontSize: 20, fontFamily: 'Inter_700Bold' }}>{property.priceLabel}</Text>
        </View>
        <Pressable onPress={() => addToCompare(property.id)} style={{ padding: 12, marginRight: 4 }}>
          <Ionicons name="git-compare-outline" size={24} color={colors.primary} />
        </Pressable>
        <Button title="Contact" variant="outline" onPress={() => router.push({ pathname: '/contact/[id]', params: { id: property.agentId, propertyId: property.id } })} style={{ marginRight: 8 }} />
        <Button title="Book Now" onPress={() => router.push({ pathname: '/booking', params: { propertyId: property.id } })} />
      </View>

      <ShareSheet visible={shareOpen} property={property} onClose={() => setShareOpen(false)} />
    </View>
  );
}

function SpecBox({ icon, bath, label, colors }: { icon?: keyof typeof Ionicons.glyphMap; bath?: boolean; label: string; colors: { border: string; text: string } }) {
  return (
    <View style={[styles.specBox, { borderColor: colors.border }]}>
      {bath ? <BathIcon size={20} color={colors.text} /> : <Ionicons name={icon!} size={20} color={colors.text} />}
      <Text style={{ color: colors.text, marginTop: 6, fontFamily: 'Inter_500Medium', fontSize: 13 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between' },
  iconBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  thumbs: { position: 'absolute', flexDirection: 'row', gap: 8 },
  thumb: { width: 48, height: 48, borderRadius: 10, borderWidth: 2 },
  moreThumb: { alignItems: 'center', justifyContent: 'center' },
  card: {},
  luxBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  title: { fontSize: 26, fontFamily: 'Inter_700Bold', marginTop: 8 },
  tabs: { flexDirection: 'row', gap: 24 },
  tab: { paddingBottom: 8 },
  specs: { flexDirection: 'row', gap: 10 },
  specBox: { flex: 1, borderWidth: 1, borderRadius: 16, padding: 14, alignItems: 'center' },
  section: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  tag: { paddingHorizontal: 14, paddingVertical: 8 },
  galleryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  gImg: { width: (width - 48) / 2, height: 100 },
  footer: { flexDirection: 'row', alignItems: 'center', padding: 16, borderTopWidth: 1, position: 'absolute', bottom: 0, left: 0, right: 0 },
});
