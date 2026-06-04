import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import type { Property } from '@/core/types';
import { usePropertyStore } from '@/stores/property-store';
import { BathIcon } from '@/components/ui/BathIcon';

interface PropertyCardProps {
  property: Property;
  variant?: 'featured' | 'compact' | 'horizontal' | 'vertical';
}

export function PropertyCard({ property, variant = 'featured' }: PropertyCardProps) {
  const { colors, radius, shadows, spacing } = useTheme();
  const toggleFavorite = usePropertyStore((s) => s.toggleFavorite);
  const isFavorite = usePropertyStore((s) => s.isFavorite(property.id));

  const open = () => {
    usePropertyStore.getState().addRecentlyViewed(property.id);
    router.push(`/property/${property.id}`);
  };

  const categoryLabel = property.category === 'buy' ? 'Sale' : property.category === 'rent' ? 'Rent' : property.category;

  if (variant === 'horizontal' || variant === 'compact') {
    return (
      <Pressable onPress={open} style={[styles.hCard, { backgroundColor: colors.surface, borderRadius: radius.lg, ...shadows.sm }]}>
        <Image source={{ uri: property.images[0] }} style={[styles.hImage, { borderRadius: radius.md }]} contentFit="cover" />
        <View style={styles.hContent}>
          <Text style={[styles.hTitle, { color: colors.text }]} numberOfLines={1}>{property.title}</Text>
          <Text style={[styles.hLoc, { color: colors.textMuted }]} numberOfLines={1}>{property.location}</Text>
          <View style={styles.hMeta}>
            <Meta icon="bed-outline" value={String(property.bedrooms)} colors={colors} />
            <Meta bath value={String(property.bathrooms)} colors={colors} />
            <Meta icon="resize-outline" value={`${property.area}`} colors={colors} />
          </View>
          <Text style={[styles.hPrice, { color: colors.primary }]}>{property.priceLabel}</Text>
        </View>
        <Pressable onPress={() => toggleFavorite(property.id)} hitSlop={12} style={styles.hHeart}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={20} color={isFavorite ? colors.error : colors.textMuted} />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={open} style={[styles.featured, { backgroundColor: colors.surface, borderRadius: radius.xxl, ...shadows.md, width: variant === 'vertical' ? 280 : undefined }]}>
      <View>
        <Image source={{ uri: property.images[0] }} style={[styles.fImage, { borderTopLeftRadius: radius.xxl, borderTopRightRadius: radius.xxl }]} contentFit="cover" />
        <View style={[styles.tagRent, { backgroundColor: colors.surface, borderRadius: radius.pill }]}>
          <View style={[styles.dot, { backgroundColor: colors.rent }]} />
          <Text style={[styles.tagText, { color: colors.text }]}>{categoryLabel}</Text>
        </View>
        <View style={[styles.tagRating, { backgroundColor: colors.surface, borderRadius: radius.pill }]}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={[styles.tagText, { color: colors.text, marginLeft: 4 }]}>{property.rating.toFixed(1)}</Text>
        </View>
        <Pressable onPress={() => toggleFavorite(property.id)} style={[styles.fHeart, { backgroundColor: colors.surface }]}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={20} color={isFavorite ? colors.error : colors.text} />
        </Pressable>
      </View>
      <View style={{ padding: spacing.lg }}>
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.fTitle, { color: colors.text }]} numberOfLines={1}>{property.title}</Text>
            <Text style={[styles.fLoc, { color: colors.textMuted }]} numberOfLines={1}>{property.location}</Text>
          </View>
          <Text style={[styles.fPrice, { color: colors.text }]}>{property.priceLabel}</Text>
        </View>
        <View style={[styles.fMeta, { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.borderLight }]}>
          <Meta icon="bed-outline" label="Beds" value={String(property.bedrooms)} colors={colors} />
          <Meta bath label="Baths" value={String(property.bathrooms)} colors={colors} />
          <Meta icon="resize-outline" label="Sqft" value={String(property.area)} colors={colors} />
        </View>
      </View>
    </Pressable>
  );
}

function Meta({ icon, bath, label, value, colors }: { icon?: keyof typeof Ionicons.glyphMap; bath?: boolean; label?: string; value: string; colors: { textMuted: string; text: string } }) {
  return (
    <View style={styles.metaItem}>
      {bath ? <BathIcon size={16} color={colors.textMuted} /> : <Ionicons name={icon!} size={16} color={colors.textMuted} />}
      <Text style={[styles.metaVal, { color: colors.text }]}>{value}</Text>
      {label ? <Text style={[styles.metaLbl, { color: colors.textMuted }]}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  featured: { marginBottom: 16, overflow: 'hidden' },
  fImage: { width: '100%', height: 200 },
  tagRent: { position: 'absolute', top: 14, left: 14, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, gap: 6 },
  tagRating: { position: 'absolute', top: 14, right: 14, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6 },
  tagText: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  fHeart: { position: 'absolute', bottom: 14, right: 14, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  fTitle: { fontSize: 18, fontFamily: 'Inter_700Bold' },
  fLoc: { fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 4 },
  fPrice: { fontSize: 17, fontFamily: 'Inter_700Bold' },
  fMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  metaItem: { alignItems: 'center', gap: 4 },
  metaVal: { fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  metaLbl: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  hCard: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  hImage: { width: 88, height: 88 },
  hContent: { flex: 1, marginLeft: 12 },
  hTitle: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  hLoc: { fontSize: 12, marginTop: 2 },
  hMeta: { flexDirection: 'row', gap: 10, marginTop: 6 },
  hPrice: { fontSize: 14, fontFamily: 'Inter_700Bold', marginTop: 6 },
  hHeart: { padding: 8 },
});
