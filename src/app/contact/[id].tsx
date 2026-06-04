import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/core/theme/ThemeContext';
import { propertyService } from '@/services/property-service';
import { mockData } from '@/data/mock';

export default function ContactAgentScreen() {
  const { id, propertyId } = useLocalSearchParams<{ id: string; propertyId?: string }>();
  const { colors, spacing, radius } = useTheme();
  const agent = mockData.agents.find((a) => a.id === id);
  const property = propertyId ? propertyService.getById(propertyId) : null;

  if (!agent) return null;

  const conv = mockData.conversations.find((c) => c.agentId === agent.id);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Contact Agent" />
      <View style={{ padding: spacing.lg, alignItems: 'center' }}>
        <Image source={{ uri: agent.avatar }} style={[styles.avatar, { borderColor: colors.primary }]} />
        <Text style={[styles.name, { color: colors.text }]}>{agent.name}</Text>
        <Text style={{ color: colors.textSecondary }}>{agent.title}</Text>
        <Text style={{ color: colors.star, marginTop: 8 }}>★ {agent.rating.toFixed(1)} ({agent.reviewCount} reviews)</Text>
        {property && (
          <View style={[styles.prop, { backgroundColor: colors.surface, borderRadius: radius.lg, marginTop: spacing.xl }]}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Regarding</Text>
            <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold', marginTop: 4 }}>{property.title}</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{property.address}</Text>
          </View>
        )}
        <Button title="Send Message" fullWidth onPress={() => router.push(`/chat/${conv?.id ?? agent.id}`)} style={{ marginTop: spacing.xl }} />
        <Button title="Call Agent" variant="outline" fullWidth onPress={() => Linking.openURL(`tel:${agent.phone}`)} style={{ marginTop: spacing.md }} />
        <Button title="Email Agent" variant="outline" fullWidth onPress={() => Linking.openURL(`mailto:${agent.email}`)} style={{ marginTop: spacing.md }} />
        <Pressable onPress={() => router.push({ pathname: '/booking', params: { propertyId: property?.id, type: 'inspection' } })} style={{ marginTop: spacing.lg }}>
          <Text style={{ color: colors.primary, fontFamily: 'Inter_600SemiBold' }}>Book a Visit Instead</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3 },
  name: { fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 16 },
  prop: { width: '100%', padding: 16 },
});
