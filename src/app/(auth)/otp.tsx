import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';

export default function OtpScreen() {
  const { colors, spacing, radius } = useTheme();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const verify = () => {
    if (otp.join('').length === 6) {
      router.push({ pathname: '/(auth)/reset-password', params: { email } });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title="Verify OTP" />
      <Text style={{ color: colors.textSecondary, marginBottom: 24, fontFamily: 'Inter_400Regular' }}>
        Enter the 6-digit code sent to {email}
      </Text>
      <View style={styles.otpRow}>
        {otp.map((digit, i) => (
          <TextInput
            key={i}
            value={digit}
            maxLength={1}
            keyboardType="number-pad"
            style={[styles.otpBox, { borderColor: colors.border, color: colors.text, borderRadius: radius.md, backgroundColor: colors.surface }]}
            onChangeText={(v) => {
              const next = [...otp];
              next[i] = v;
              setOtp(next);
            }}
          />
        ))}
      </View>
      <Button title="Verify" onPress={verify} fullWidth style={{ marginTop: 32 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  otpBox: { flex: 1, height: 52, borderWidth: 1, textAlign: 'center', fontSize: 20, fontFamily: 'Inter_600SemiBold' },
});
