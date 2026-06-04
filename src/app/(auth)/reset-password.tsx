import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

export default function ResetPasswordScreen() {
  const { colors, spacing } = useTheme();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = () => {
    const e: Record<string, string> = {};
    if (password.length < 6) e.password = 'Min 6 characters';
    if (password !== confirm) e.confirm = 'Passwords must match';
    setErrors(e);
    if (Object.keys(e).length === 0) router.replace('/(auth)/login');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title="Reset Password" />
      <Input label="New Password" value={password} onChangeText={setPassword} secureTextEntry error={errors.password} />
      <Input label="Confirm Password" value={confirm} onChangeText={setConfirm} secureTextEntry error={errors.confirm} />
      <Button title="Reset Password" onPress={submit} fullWidth />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
