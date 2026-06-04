import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { format } from 'date-fns';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/core/theme/ThemeContext';
import { useBookingStore } from '@/stores/booking-store';
import { propertyService } from '@/services/property-service';
import { useAuthStore } from '@/stores/auth-store';

export default function BookingsListScreen() {
  const { colors, spacing, radius } = useTheme();
  const bookings = useBookingStore((s) => s.bookings);
  const accountType = useAuthStore((s) => s.accountType);
  const isAgent = accountType === 'agent' || accountType === 'owner';
  const confirmBooking = useBookingStore((s) => s.confirmBooking);
  const rejectBooking = useBookingStore((s) => s.rejectBooking);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Bookings"
        rightAction={<Button title="+ New" size="sm" onPress={() => router.push('/booking')} />}
      />
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        ListEmptyComponent={<Text style={{ color: colors.textMuted, textAlign: 'center', marginTop: 40 }}>No bookings yet</Text>}
        renderItem={({ item }) => {
          const property = propertyService.getById(item.propertyId);
          return (
            <Pressable
              onPress={() => router.push(`/bookings/${item.id}`)}
              style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.md, padding: spacing.lg }]}>
              <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold' }}>{property?.title ?? 'Property'}</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 4 }}>
                {item.type === 'inspection' ? 'Inspection' : 'Virtual Tour'} · {format(new Date(item.date), 'MMM d, yyyy')} at {item.time}
              </Text>
              <Text style={{ color: item.status === 'confirmed' ? colors.success : item.status === 'rejected' ? colors.error : colors.warning, marginTop: 8, textTransform: 'capitalize' }}>
                {item.ownerConfirmed ? 'Confirmed by owner' : item.status}
              </Text>
              {isAgent && item.status === 'pending' && (
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                  <Button title="Accept" size="sm" onPress={() => confirmBooking(item.id)} />
                  <Button title="Reject" size="sm" variant="outline" onPress={() => rejectBooking(item.id)} />
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {},
});
