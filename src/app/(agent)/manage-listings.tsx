import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useAgentStore } from '@/stores/agent-store';

export default function ManageListingsScreen() {
  const { colors, spacing, radius } = useTheme();
  const listings = useAgentStore((s) => s.myListings);
  const updateStatus = useAgentStore((s) => s.updateListingStatus);
  const deleteListing = useAgentStore((s) => s.deleteListing);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="My Listings" rightAction={<Button title="+ New" size="sm" onPress={() => router.push('/(agent)/create-listing')} />} />
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.md, padding: spacing.md }]}>
            <Image source={{ uri: item.images[0] }} style={{ width: 80, height: 60, borderRadius: 8 }} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold' }} numberOfLines={1}>{item.title}</Text>
              <Text style={{ color: colors.primary, marginTop: 4 }}>{item.priceLabel}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2, textTransform: 'capitalize' }}>{item.status}</Text>
            </View>
            <View>
              {item.status === 'active' ? (
                <Pressable onPress={() => updateStatus(item.id, 'paused')}>
                  <Text style={{ color: colors.warning, fontSize: 12 }}>Pause</Text>
                </Pressable>
              ) : (
                <Pressable onPress={() => updateStatus(item.id, 'active')}>
                  <Text style={{ color: colors.success, fontSize: 12 }}>Activate</Text>
                </Pressable>
              )}
              <Pressable onPress={() => deleteListing(item.id)} style={{ marginTop: 8 }}>
                <Text style={{ color: colors.error, fontSize: 12 }}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { flexDirection: 'row', alignItems: 'center' },
});
