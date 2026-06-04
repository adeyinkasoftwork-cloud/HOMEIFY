import type { AppLanguage } from '@/stores/settings-store';

const en = {
  language: 'Language',
  languageHint: 'App text updates immediately when you select a language.',
  home: 'Home',
  search: 'Search',
  saved: 'Saved',
  profile: 'Profile',
  bookNow: 'Book Now',
};

const ha: typeof en = { ...en, language: 'Harshe', home: 'Gida' };
const yo: typeof en = { ...en, language: 'Èdè', home: 'Ilé' };
const ig: typeof en = { ...en, language: 'Asụsụ', home: 'Ụlọ' };

export const translations: Record<AppLanguage, typeof en> = { en, ha, yo, ig };
