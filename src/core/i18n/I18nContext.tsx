import React, { createContext, useContext, useMemo } from 'react';

import { translations } from './translations';
import { useSettingsStore } from '@/stores/settings-store';

const I18nContext = createContext<{ t: (key: keyof typeof translations.en) => string }>({ t: (k) => k });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const language = useSettingsStore((s) => s.language);
  const value = useMemo(
    () => ({
      t: (key: keyof typeof translations.en) => translations[language][key] ?? translations.en[key],
    }),
    [language],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
