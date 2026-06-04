import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

export default function ForgotPasswordScreen() {
  const { colors, spacing } = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Valid email required');
      return;
    }
    router.push({ pathname: '/(auth)/otp', params: { email } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title="Forgot Password" />
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" error={error} />
      <Button title="Send OTP" onPress={submit} fullWidth />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
