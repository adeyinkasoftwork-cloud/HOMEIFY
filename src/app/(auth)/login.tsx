import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAuthStore } from '@/stores/auth-store';

export default function LoginScreen() {
  const { colors, spacing } = useTheme();
  const login = useAuthStore((s) => s.login);
  const accountType = useAuthStore((s) => s.accountType);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = 'Valid email required';
    if (!password || password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    await login(email, password);
    setLoading(false);
    if (accountType === 'agent' || accountType === 'owner') {
      router.replace('/(agent)/dashboard');
    } else {
      router.replace('/(main)/(tabs)/home');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenHeader title="Log In" />
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={errors.email} />
      <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry error={errors.password} />
      <View style={styles.row}>
        <Pressable onPress={() => setRemember(!remember)} style={styles.remember}>
          <Ionicons name={remember ? 'checkbox' : 'square-outline'} size={22} color={colors.primary} />
          <Text style={{ color: colors.text, marginLeft: 8, fontFamily: 'Inter_400Regular' }}>Remember Me</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/(auth)/forgot-password')}>
          <Text style={{ color: colors.primary, fontFamily: 'Inter_500Medium' }}>Forgot Password?</Text>
        </Pressable>
      </View>
      <Button title={loading ? 'Signing in...' : 'Log In'} onPress={handleLogin} fullWidth disabled={loading} />
      <Pressable style={[styles.biometric, { borderColor: colors.border }]} onPress={() => {}}>
        <Ionicons name="finger-print" size={28} color={colors.primary} />
        <Text style={{ color: colors.textSecondary, marginTop: 8, fontFamily: 'Inter_400Regular' }}>Use Biometric Login</Text>
      </Pressable>
      <Text style={[styles.footer, { color: colors.textSecondary }]}>
        Don&apos;t have an account?{' '}
        <Text style={{ color: colors.primary }} onPress={() => router.push('/(auth)/account-type')}>
          Sign Up
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  remember: { flexDirection: 'row', alignItems: 'center' },
  biometric: { alignItems: 'center', padding: 20, borderWidth: 1, borderRadius: 16, marginTop: 24 },
  footer: { textAlign: 'center', marginTop: 32, fontSize: 14 },
});
