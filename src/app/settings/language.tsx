import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useSettingsStore, type AppLanguage } from '@/stores/settings-store';
import { useI18n } from '@/core/i18n/I18nContext';

const LANGUAGES: { code: AppLanguage; label: string }[] = [
  { code: 'en', label: 'English (Default)' },
  { code: 'ha', label: 'Hausa' },
  { code: 'yo', label: 'Yorùbá' },
  { code: 'ig', label: 'Igbo' },
];

export default function LanguageScreen() {
  const { colors, spacing, radius } = useTheme();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const resetLanguage = useSettingsStore((s) => s.resetLanguage);
  const { t } = useI18n();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title={t('language')} />
      <Text style={{ color: colors.textSecondary, marginVertical: 16 }}>{t('languageHint')}</Text>
      {LANGUAGES.map((l) => (
        <Pressable
          key={l.code}
          onPress={() => setLanguage(l.code)}
          style={[styles.option, { backgroundColor: colors.surface, borderColor: language === l.code ? colors.primary : colors.border, borderRadius: radius.lg, borderWidth: language === l.code ? 2 : 1, marginTop: spacing.sm, padding: spacing.lg }]}>
          <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold' }}>{l.label}</Text>
        </Pressable>
      ))}
      <Button title="Reset to English" variant="outline" onPress={resetLanguage} fullWidth style={{ marginTop: spacing.xxxl }} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 }, option: {} });
