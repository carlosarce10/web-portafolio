import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en/common.json';
import es from '@/locales/es/common.json';

/** Arranca i18next con el idioma guardado; sin uno, español. */
export function initI18n() {
  const i18n = createInstance();

  void i18n.use(initReactI18next).init({
    resources: {
      es: { common: es },
      en: { common: en },
    },
    lng: localStorage.getItem('lng') ?? 'es',
    fallbackLng: 'es',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });

  i18n.on('languageChanged', (lng) => {
    try {
      localStorage.setItem('lng', lng);
    } catch {
      // Sin localStorage (modo privado) el idioma dura lo que la visita.
    }
  });
}
