import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import type { Property, PropertyCategory, PropertyType } from '@/core/types';
import { useAgentStore } from '@/stores/agent-store';

const STEPS = ['Property Info', 'Location', 'Pricing', 'Amenities', 'Images', 'Review', 'Publish'];

export default function CreateListingScreen() {
  const { colors, spacing } = useTheme();
  const addListing = useAgentStore((s) => s.addListing);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: '',
    description: '',
    city: 'Lagos',
    location: '',
    price: '',
    category: 'rent' as PropertyCategory,
    type: 'flat' as PropertyType,
    bedrooms: '2',
    bathrooms: '2',
    area: '1000',
    amenities: 'Parking, Security',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validateStep = () => {
    const e: Record<string, string> = {};
    if (step === 0 && !form.title.trim()) e.title = 'Required';
    if (step === 1 && !form.location.trim()) e.location = 'Required';
    if (step === 2 && !form.price.trim()) e.price = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) setStep(step + 1);
    else publish();
  };

  const publish = () => {
    const property: Property = {
      id: `prop-new-${Date.now()}`,
      title: form.title,
      description: form.description || 'New listing',
      category: form.category,
      type: form.type,
      price: Number(form.price) || 0,
      priceLabel: `₦${form.price}`,
      currency: 'NGN',
      location: `${form.location}, ${form.city}`,
      city: form.city,
      state: 'Lagos',
      address: form.location,
      latitude: 6.5,
      longitude: 3.4,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      areaUnit: 'sqft',
      images: ['https://picsum.photos/seed/newlisting/800/600'],
      amenities: form.amenities.split(',').map((a) => a.trim()),
      features: [],
      furnished: false,
      petFriendly: false,
      parking: true,
      swimmingPool: false,
      gym: false,
      security: true,
      verified: false,
      featured: false,
      isNew: true,
      rating: 0,
      reviewCount: 0,
      agentId: 'agent-1',
      status: 'active',
      createdAt: new Date().toISOString(),
      views: 0,
    };
    addListing(property);
    router.replace('/(agent)/manage-listings');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title={`Create Listing (${step + 1}/${STEPS.length})`} />
      <View style={[styles.progress, { backgroundColor: colors.borderLight, marginHorizontal: spacing.lg }]}>
        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${((step + 1) / STEPS.length) * 100}%` }]} />
      </View>
      <Text style={{ color: colors.textSecondary, padding: spacing.lg, fontFamily: 'Inter_500Medium' }}>{STEPS[step]}</Text>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingTop: 0 }}>
        {step === 0 && (
          <>
            <Input label="Title" value={form.title} onChangeText={(v) => update('title', v)} error={errors.title} />
            <Input label="Description" value={form.description} onChangeText={(v) => update('description', v)} multiline />
          </>
        )}
        {step === 1 && (
          <>
            <Input label="City" value={form.city} onChangeText={(v) => update('city', v)} />
            <Input label="Area / Location" value={form.location} onChangeText={(v) => update('location', v)} error={errors.location} />
          </>
        )}
        {step === 2 && (
          <>
            <Input label="Price (NGN)" value={form.price} onChangeText={(v) => update('price', v)} keyboardType="numeric" error={errors.price} />
            <Input label="Bedrooms" value={form.bedrooms} onChangeText={(v) => update('bedrooms', v)} keyboardType="numeric" />
            <Input label="Bathrooms" value={form.bathrooms} onChangeText={(v) => update('bathrooms', v)} keyboardType="numeric" />
          </>
        )}
        {step === 3 && <Input label="Amenities (comma separated)" value={form.amenities} onChangeText={(v) => update('amenities', v)} />}
        {step === 4 && <Text style={{ color: colors.textSecondary }}>Image upload placeholder — mock image will be used on publish.</Text>}
        {step === 5 && (
          <View>
            <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 16 }}>Review</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 8 }}>{form.title}</Text>
            <Text style={{ color: colors.textSecondary }}>{form.location}, {form.city}</Text>
            <Text style={{ color: colors.primary, marginTop: 8, fontFamily: 'Inter_700Bold' }}>₦{form.price}</Text>
          </View>
        )}
        {step === 6 && <Text style={{ color: colors.text }}>Ready to publish your listing?</Text>}
      </ScrollView>
      <View style={{ padding: spacing.lg, flexDirection: 'row', gap: 8 }}>
        {step > 0 && <Button title="Back" variant="outline" onPress={() => setStep(step - 1)} style={{ flex: 1 }} />}
        <Button title={step === STEPS.length - 1 ? 'Publish' : 'Next'} onPress={next} style={{ flex: 2 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progress: { height: 4, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%' },
});
