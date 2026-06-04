import { useMemo, useState } from 'react';
import { Alert, FlatList, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router, useLocalSearchParams } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { PropertyCard } from '@/components/property/PropertyCard';
import type { BookingType } from '@/core/types';
import { propertyService } from '@/services/property-service';
import { useBookingStore } from '@/stores/booking-store';
import { mockData } from '@/data/mock';

export default function BookingScreen() {
  const { propertyId: initialId } = useLocalSearchParams<{ propertyId?: string; type?: BookingType }>();
  const { colors, spacing, radius } = useTheme();
  const createBooking = useBookingStore((s) => s.createBooking);
  const [propertyId, setPropertyId] = useState(initialId ?? '');
  const [type, setType] = useState<BookingType>('inspection');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [pickerMode, setPickerMode] = useState<'list' | 'form' | 'done'>('form');
  const [query, setQuery] = useState('');

  const property = propertyId ? propertyService.getById(propertyId) : null;
  const list = useMemo(() => {
    const q = query.toLowerCase();
    return mockData.properties.filter((p) => !q || p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)).slice(0, 20);
  }, [query]);

  const submit = () => {
    if (!propertyId) {
      Alert.alert('Select property', 'Please choose a property to book');
      return;
    }
    createBooking({
      propertyId,
      type,
      date: date.toISOString().split('T')[0],
      time: `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`,
      address: property?.address,
    });
    setPickerMode('done');
  };

  if (pickerMode === 'done') {
    return (
      <View style={[styles.center, { backgroundColor: colors.background, padding: spacing.lg }]}>
        <View style={[styles.success, { backgroundColor: colors.successLight }]}>
          <IoniconsCheck colors={colors} />
        </View>
        <Text style={[styles.doneTitle, { color: colors.text }]}>Booking Submitted</Text>
        <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
          Pending owner confirmation. You will receive a notification when confirmed.
        </Text>
        <Button title="My Bookings" fullWidth onPress={() => router.replace('/bookings')} style={{ marginTop: 32 }} />
        <Button title="Done" variant="outline" fullWidth onPress={() => router.back()} style={{ marginTop: 12 }} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Book a Visit" />
      <View style={{ padding: spacing.lg }}>
        <Text style={[styles.label, { color: colors.text }]}>Select Property</Text>
        {!property ? (
          <>
            <Button title="Browse Properties" variant="outline" onPress={() => setPickerMode('list')} />
            {pickerMode === 'list' && (
              <FlatList
                data={list}
                keyExtractor={(i) => i.id}
                style={{ maxHeight: 280, marginTop: 12 }}
                renderItem={({ item }) => (
                  <Pressable onPress={() => { setPropertyId(item.id); setPickerMode('form'); }} style={{ marginBottom: 8 }}>
                    <PropertyCard property={item} variant="horizontal" />
                  </Pressable>
                )}
              />
            )}
          </>
        ) : (
          <View>
            <PropertyCard property={property} variant="horizontal" />
            <Text style={{ color: colors.textSecondary, marginTop: 8 }}>{property.address}</Text>
            <Pressable onPress={() => { setPropertyId(''); setPickerMode('list'); }}>
              <Text style={{ color: colors.primary, marginTop: 8, fontFamily: 'Inter_600SemiBold' }}>Change property</Text>
            </Pressable>
          </View>
        )}

        <Text style={[styles.label, { color: colors.text, marginTop: spacing.xl }]}>Visit Type</Text>
        <View style={styles.row}>
          {(['inspection', 'virtual_tour'] as BookingType[]).map((t) => (
            <Button key={t} title={t === 'inspection' ? 'Inspection' : 'Virtual Tour'} variant={type === t ? 'primary' : 'outline'} onPress={() => setType(t)} style={{ flex: 1, marginRight: 8 }} />
          ))}
        </View>

        <Text style={[styles.label, { color: colors.text, marginTop: spacing.xl }]}>Date & Time</Text>
        <Button title={`Date: ${date.toLocaleDateString()}`} variant="outline" onPress={() => setShowDate(true)} />
        {showDate && (
          <DateTimePicker value={date} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} minimumDate={new Date()} onChange={(_, d) => { if (Platform.OS !== 'ios') setShowDate(false); if (d) setDate(d); }} />
        )}
        <Button title={`Time: ${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}`} variant="outline" onPress={() => setShowTime(true)} style={{ marginTop: 8 }} />
        {showTime && (
          <DateTimePicker value={time} mode="time" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={(_, d) => { if (Platform.OS !== 'ios') setShowTime(false); if (d) setTime(d); }} />
        )}

        <Button title="Submit Booking" onPress={submit} fullWidth style={{ marginTop: spacing.xxxl }} />
      </View>
    </ScrollView>
  );
}

function IoniconsCheck({ colors }: { colors: { success: string } }) {
  return <Text style={{ fontSize: 40, color: colors.success }}>✓</Text>;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 12 },
  row: { flexDirection: 'row' },
  success: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  doneTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 24 },
});
