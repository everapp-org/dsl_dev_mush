import axios from 'axios';
import { TranslatorContext } from 'react-jhipster';
import { createSlice } from '@reduxjs/toolkit';

import { AppThunk } from 'app/config/store';
import { isRTL } from 'app/config/languages';

const initialState = {
  currentLocale: '',
};

export type LocaleState = Readonly<typeof initialState>;

/** Sets the lang and dir attributes of the html element. Arabic gives dir="rtl". */
export const applyDocumentLocale = (locale: string) => {
  const html = document.documentElement;
  html.setAttribute('lang', locale);
  html.setAttribute('dir', isRTL(locale) ? 'rtl' : 'ltr');
};

export const LocaleSlice = createSlice({
  name: 'locale',
  initialState: initialState as LocaleState,
  reducers: {
    updateLocale(state, action) {
      state.currentLocale = action.payload;
    },
  },
});

export const { updateLocale } = LocaleSlice.actions;

export const setLocale: (locale: string) => AppThunk<Promise<void>> = locale => async dispatch => {
  if (!Object.keys(TranslatorContext.context.translations).includes(locale)) {
    const response = await axios.get(`i18n/${locale}.json?_=${I18N_HASH}`, { baseURL: '' });
    TranslatorContext.registerTranslations(locale, response.data);
  }
  TranslatorContext.setLocale(locale);
  applyDocumentLocale(locale);
  dispatch(updateLocale(locale));
};

export default LocaleSlice.reducer;
