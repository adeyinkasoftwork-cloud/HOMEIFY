import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAuthStore } from '@/stores/auth-store';

export default function SignupScreen() {
  const { colors, spacing } = useTheme();
  const signup = useAuthStore((s) => s.signup);
  const accountType = useAuthStore((s) => s.accountType) ?? 'seeker';
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords must match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);
    await signup({ ...form, accountType });
    setLoading(false);
    if (accountType === 'agent' || accountType === 'owner') {
      router.replace('/(agent)/dashboard');
    } else {
      router.replace('/(main)/(tabs)/home');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
      <ScreenHeader title="Create Account" />
      <Input label="First Name" value={form.firstName} onChangeText={(v) => update('firstName', v)} error={errors.firstName} />
      <Input label="Last Name" value={form.lastName} onChangeText={(v) => update('lastName', v)} error={errors.lastName} />
      <Input label="Email" value={form.email} onChangeText={(v) => update('email', v)} keyboardType="email-address" autoCapitalize="none" error={errors.email} />
      <Input label="Phone Number" value={form.phone} onChangeText={(v) => update('phone', v)} keyboardType="phone-pad" error={errors.phone} />
      <Input label="Password" value={form.password} onChangeText={(v) => update('password', v)} secureTextEntry error={errors.password} />
      <Input label="Confirm Password" value={form.confirmPassword} onChangeText={(v) => update('confirmPassword', v)} secureTextEntry error={errors.confirmPassword} />
      <Button title={loading ? 'Creating...' : 'Create Account'} onPress={handleSignup} fullWidth disabled={loading} style={{ marginTop: 8 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
