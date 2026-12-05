/**
 * mush-lab: the UI languages. The translations are in src/main/webapp/i18n/<lang>/*.json.
 * The build merges the files of one language into i18n/<lang>.json.
 */
export const DEFAULT_LOCALE = 'en';

// The session storage key (react-jhipster Storage.session, the value is JSON, for example "de").
export const LOCALE_STORAGE_KEY = 'locale';

// The URL query parameter, for example /login?lang=ar
export const LOCALE_URL_PARAM = 'lang';

export const languages: Record<string, { name: string; rtl?: boolean }> = {
  en: { name: 'English' },
  de: { name: 'Deutsch' },
  ar: { name: 'العربية', rtl: true },
};

export const locales = Object.keys(languages);

export const isRTL = (lang: string): boolean => Boolean(languages[lang]?.rtl);
