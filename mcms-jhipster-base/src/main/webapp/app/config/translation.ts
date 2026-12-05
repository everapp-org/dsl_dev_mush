import { Storage, TranslatorContext } from 'react-jhipster';

import { setLocale } from 'app/shared/reducers/locale';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, LOCALE_URL_PARAM, languages } from './languages';

TranslatorContext.setDefaultLocale(DEFAULT_LOCALE);
TranslatorContext.setRenderInnerTextForMissingKeys(true);

/**
 * The first language of the page: the URL parameter "lang", else the session storage key "locale", else English.
 * A valid URL parameter is also written to the session storage.
 */
export const initialLocale = (): string => {
  const fromUrl = new URLSearchParams(window.location.search).get(LOCALE_URL_PARAM);
  if (fromUrl && languages[fromUrl]) {
    Storage.session.set(LOCALE_STORAGE_KEY, fromUrl);
    return fromUrl;
  }
  const stored = Storage.session.get(LOCALE_STORAGE_KEY);
  return stored && languages[stored] ? stored : DEFAULT_LOCALE;
};

export const registerLocale = store => store.dispatch(setLocale(initialLocale()));
