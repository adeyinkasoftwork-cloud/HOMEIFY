import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import type { AccountType } from '@/core/types';
import { useAuthStore } from '@/stores/auth-store';

const OPTIONS: { type: AccountType; label: string; desc: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { type: 'seeker', label: 'Property Seeker', desc: 'Buy, rent, or lease properties', icon: 'search' },
  { type: 'agent', label: 'Agent', desc: 'List properties and manage leads', icon: 'briefcase' },
  { type: 'owner', label: 'Property Owner', desc: 'Upload and manage your listings', icon: 'business' },
];

export default function AccountTypeScreen() {
  const { colors, radius, spacing, shadows } = useTheme();
  const setAccountType = useAuthStore((s) => s.setAccountType);
  const [selected, setSelected] = useState<AccountType | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Account Type" />
      <View style={{ padding: spacing.lg }}>
        <Text style={[styles.heading, { color: colors.text }]}>How will you use EstateNG?</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Select your account type to personalize your experience.</Text>
        {OPTIONS.map((opt) => {
          const active = selected === opt.type;
          return (
            <Pressable
              key={opt.type}
              onPress={() => setSelected(opt.type)}
              style={[
                styles.option,
                {
                  backgroundColor: colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                  borderRadius: radius.lg,
                  borderWidth: active ? 2 : 1,
                  ...shadows.sm,
                  marginTop: spacing.md,
                },
              ]}>
              <View style={[styles.iconWrap, { backgroundColor: active ? colors.secondary : colors.borderLight }]}>
                <Ionicons name={opt.icon} size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.lg }}>
                <Text style={[styles.optTitle, { color: colors.text }]}>{opt.label}</Text>
                <Text style={[styles.optDesc, { color: colors.textSecondary }]}>{opt.desc}</Text>
              </View>
              {active && <Ionicons name="checkmark-circle" size={24} color={colors.primary} />}
            </Pressable>
          );
        })}
        <Button
          title="Continue"
          fullWidth
          disabled={!selected}
          onPress={() => {
            if (selected) {
              setAccountType(selected);
              router.push('/(auth)/signup');
            }
          }}
          style={{ marginTop: spacing.xxxl }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  sub: { fontSize: 14, fontFamily: 'Inter_400Regular', marginTop: 8, marginBottom: 8 },
  option: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  iconWrap: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  optTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  optDesc: { fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 2 },
});
