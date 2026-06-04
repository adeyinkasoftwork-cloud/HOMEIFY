import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTheme } from '@/core/theme/ThemeContext';
import { useBookingStore } from '@/stores/booking-store';
import { propertyService } from '@/services/property-service';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, spacing } = useTheme();
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === id));
  const updateBooking = useBookingStore((s) => s.updateBooking);
  const cancelBooking = useBookingStore((s) => s.cancelBooking);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [notes, setNotes] = useState(booking?.notes ?? '');

  if (!booking) return null;
  const property = propertyService.getById(booking.propertyId);

  const save = () => {
    updateBooking(booking.id, { notes });
    Alert.alert('Saved', 'Booking updated successfully');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Edit Booking" />
      <View style={{ padding: spacing.lg }}>
        <Text style={{ color: colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 }}>{property?.title}</Text>
        <Text style={{ color: colors.textSecondary, marginTop: 8 }}>{property?.address}</Text>
        <Text style={{ color: colors.primary, marginTop: 12, fontFamily: 'Inter_600SemiBold' }}>Status: {booking.status}</Text>
        <Button title="Change Date" variant="outline" onPress={() => setShowDate(true)} style={{ marginTop: 16 }} />
        {showDate && (
          <DateTimePicker
            value={new Date(booking.date)}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, d) => {
              setShowDate(Platform.OS === 'ios');
              if (d) updateBooking(booking.id, { date: d.toISOString().split('T')[0] });
            }}
          />
        )}
        <Button title="Change Time" variant="outline" onPress={() => setShowTime(true)} style={{ marginTop: 8 }} />
        {showTime && (
          <DateTimePicker
            value={new Date()}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, d) => {
              setShowTime(Platform.OS === 'ios');
              if (d) updateBooking(booking.id, { time: `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}` });
            }}
          />
        )}
        <Input label="Notes" value={notes} onChangeText={setNotes} multiline />
        <Button title="Save Changes" onPress={save} fullWidth />
        <Button title="Cancel Booking" variant="danger" onPress={() => { cancelBooking(booking.id); router.back(); }} fullWidth style={{ marginTop: 12 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
