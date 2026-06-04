import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';

export default function WelcomeScreen() {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.logoBox}>
        <Image source={require('@/assets/images/logo.png')} style={{ width: 200, height: 64 }} resizeMode="contain" />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>Welcome to Homeify</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        A calm, premium marketplace for modern Nigerian real estate.
      </Text>
      <View style={[styles.actions, { paddingHorizontal: spacing.xxl }]}>
        <Button title="Log In" onPress={() => router.push('/(auth)/login')} fullWidth />
        <Button
          title="Create Account"
          variant="outline"
          onPress={() => router.push('/(auth)/account-type')}
          fullWidth
          style={{ marginTop: spacing.md }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingHorizontal: 24 },
  logoBox: { backgroundColor: '#000', paddingHorizontal: 24, paddingVertical: 20, borderRadius: 20, marginBottom: 8 },
  title: { fontSize: 28, fontFamily: 'Inter_700Bold', marginTop: 24, textAlign: 'center' },
  subtitle: { fontSize: 15, fontFamily: 'Inter_400Regular', textAlign: 'center', marginTop: 12, lineHeight: 22, paddingHorizontal: 20 },
  actions: { width: '100%', marginTop: 'auto' },
});
