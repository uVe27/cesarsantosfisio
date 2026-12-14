export type Locale = 'es' | 'en' | 'fr';

export const locales: Locale[] = ['es', 'en', 'fr'];

export const defaultLocale: Locale = 'es';

export const translations = {
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Sobre mí',
    'nav.repo': 'Salud Integrativa',
    'nav.guide': 'Guía de Afrontamiento',
    'nav.contact': 'Contacto',
    'skipToContent': 'Saltar al contenido principal',
    'themeToggle': 'Cambiar tema de color',
    'footer.copyright': '© {year} Cesar Santos. Fisioterapia y Salud Integrativa.',
    'footer.legal': 'Aviso Legal y Privacidad',
    'footer.cookies': 'Configuración de cookies',
    'lang.label': 'Seleccionar idioma',
    'latestPosts': 'Últimos artículos y notas clínicas',
    'readMore': 'Leer artículo completo',
    'viewAll': 'Ver todas las publicaciones',
    'doiLabel': 'Estudio científico analizado (DOI)',
    'pubmedLabel': 'Ver estudio original en PubMed',
    'authorLabel': 'Divulgación y síntesis por',
    'publishedLabel': 'Publicado el',
    'categoryLabel': 'Especialidad',
    'contactTitle': 'Contacto',
    'contactSubtitle': 'Consultas, docencia y colaboraciones profesionales',
    'academicCv': 'Mi Historia y Formación',
    'manifestoTitle': 'Ciencia, Resiliencia y Salud Integrativa'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About me',
    'nav.repo': 'Integrative Health',
    'nav.guide': 'Coping Guide',
    'nav.contact': 'Contact',
    'skipToContent': 'Skip to main content',
    'themeToggle': 'Toggle color theme',
    'footer.copyright': '© {year} Cesar Santos. Physiotherapy & Integrative Health.',
    'footer.legal': 'Legal Notice & Privacy Policy',
    'footer.cookies': 'Cookie Settings',
    'lang.label': 'Select language',
    'latestPosts': 'Latest articles and clinical notes',
    'readMore': 'Read full article',
    'viewAll': 'View all publications',
    'doiLabel': 'Analyzed scientific study (DOI)',
    'pubmedLabel': 'View original study on PubMed',
    'authorLabel': 'Dissemination and synthesis by',
    'publishedLabel': 'Published on',
    'categoryLabel': 'Specialty',
    'contactTitle': 'Contact',
    'contactSubtitle': 'Consultations, teaching, and professional collaborations',
    'academicCv': 'My Story & Education',
    'manifestoTitle': 'Science, Resilience & Integrative Health'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.repo': 'Santé Intégrative',
    'nav.guide': 'Guide d\'adaptation',
    'nav.contact': 'Contact',
    'skipToContent': 'Aller au contenu principal',
    'themeToggle': 'Changer le thème de couleur',
    'footer.copyright': '© {year} Cesar Santos. Physiothérapie & Santé Intégrative.',
    'footer.legal': 'Mentions Légales & Confidentialité',
    'footer.cookies': 'Gestion des cookies',
    'lang.label': 'Sélectionner la langue',
    'latestPosts': 'Derniers articles et notes cliniques',
    'readMore': 'Lire l\'article complet',
    'viewAll': 'Voir toutes les publications',
    'doiLabel': 'Étude scientifique analysée (DOI)',
    'pubmedLabel': 'Voir l\'étude originale sur PubMed',
    'authorLabel': 'Vulgarisation et synthèse par',
    'publishedLabel': 'Publié le',
    'categoryLabel': 'Spécialité',
    'contactTitle': 'Contact',
    'contactSubtitle': 'Consultations, enseignement et collaborations professionnelles',
    'academicCv': 'Mon Histoire & Formation',
    'manifestoTitle': 'Science, Résilience & Santé Intégrative'
  }
} as const;

export function useTranslations(locale: Locale) {
  return function t(key: keyof typeof translations['es'], interpolations?: Record<string, string | number>) {
    let text = translations[locale][key] || translations[defaultLocale][key] || '';
    if (interpolations) {
      Object.entries(interpolations).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  };
}

export function getWithBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL.slice(0, -1) 
    : import.meta.env.BASE_URL;
  const cleanPath = path.startsWith('/') ? path : '/' + path;
  return `${base}${cleanPath}`;
}

export const routeTranslationMap: Record<string, Record<Locale, string>> = {
  // Main page routes
  '': { es: '', en: '', fr: '' },
  '/': { es: '', en: '', fr: '' },
  'sobre-mi': { es: 'sobre-mi', en: 'about-me', fr: 'a-propos' },
  'about-me': { es: 'sobre-mi', en: 'about-me', fr: 'a-propos' },
  'a-propos': { es: 'sobre-mi', en: 'about-me', fr: 'a-propos' },

  'desmitificando-el-dolor': { es: 'desmitificando-el-dolor', en: 'demystifying-pain', fr: 'demystifier-la-douleur' },
  'demystifying-pain': { es: 'desmitificando-el-dolor', en: 'demystifying-pain', fr: 'demystifier-la-douleur' },
  'demystifier-la-douleur': { es: 'desmitificando-el-dolor', en: 'demystifying-pain', fr: 'demystifier-la-douleur' },

  'guia-afrontamiento': { es: 'guia-afrontamiento', en: 'coping-guide', fr: 'guide-adaptation' },
  'coping-guide': { es: 'guia-afrontamiento', en: 'coping-guide', fr: 'guide-adaptation' },
  'guide-adaptation': { es: 'guia-afrontamiento', en: 'coping-guide', fr: 'guide-adaptation' },

  'contacto': { es: 'contacto', en: 'contact', fr: 'contact' },
  'contact': { es: 'contacto', en: 'contact', fr: 'contact' },

  'aviso-legal': { es: 'aviso-legal', en: 'aviso-legal', fr: 'aviso-legal' },

  // Article slug routes
  'equilibrio-estatuas-estabilidad-dinamica': { es: 'equilibrio-estatuas-estabilidad-dinamica', en: 'balance-statues-dynamic-stability', fr: 'equilibre-statues-stabilite-dynamique' },
  'balance-statues-dynamic-stability': { es: 'equilibrio-estatuas-estabilidad-dinamica', en: 'balance-statues-dynamic-stability', fr: 'equilibre-statues-stabilite-dynamique' },
  'equilibre-statues-stabilite-dynamique': { es: 'equilibrio-estatuas-estabilidad-dinamica', en: 'balance-statues-dynamic-stability', fr: 'equilibre-statues-stabilite-dynamique' },

  'freno-cerebro-control-prefrontal': { es: 'freno-cerebro-control-prefrontal', en: 'brain-brake-prefrontal-control', fr: 'frein-cerveau-controle-prefrontal' },
  'brain-brake-prefrontal-control': { es: 'freno-cerebro-control-prefrontal', en: 'brain-brake-prefrontal-control', fr: 'frein-cerveau-controle-prefrontal' },
  'frein-cerveau-controle-prefrontal': { es: 'freno-cerebro-control-prefrontal', en: 'brain-brake-prefrontal-control', fr: 'frein-cerveau-controle-prefrontal' },

  'resonancia-edad-no-dolor': { es: 'resonancia-edad-no-dolor', en: 'mri-age-not-pain', fr: 'irm-age-pas-douleur' },
  'mri-age-not-pain': { es: 'resonancia-edad-no-dolor', en: 'mri-age-not-pain', fr: 'irm-age-pas-douleur' },
  'irm-age-pas-douleur': { es: 'resonancia-edad-no-dolor', en: 'mri-age-not-pain', fr: 'irm-age-pas-douleur' },

  'ciatica-dolor-irradiado-pronostico': { es: 'ciatica-dolor-irradiado-pronostico', en: 'sciatica-radiating-pain-prognosis', fr: 'sciatique-douleur-irradiee-pronostic' },
  'sciatica-radiating-pain-prognosis': { es: 'ciatica-dolor-irradiado-pronostico', en: 'sciatica-radiating-pain-prognosis', fr: 'sciatique-douleur-irradiee-pronostic' },
  'sciatique-douleur-irradiee-pronostic': { es: 'ciatica-dolor-irradiado-pronostico', en: 'sciatica-radiating-pain-prognosis', fr: 'sciatique-douleur-irradiee-pronostic' },

  'tendinopatias-fascitis-plantar-carga-progresiva': { es: 'tendinopatias-fascitis-plantar-carga-progresiva', en: 'tendinopathies-plantar-fasciitis-progressive-loading', fr: 'tendinopathies-fasciite-plantaire-charge-progressive' },
  'tendinopathies-plantar-fasciitis-progressive-loading': { es: 'tendinopatias-fascitis-plantar-carga-progresiva', en: 'tendinopathies-plantar-fasciitis-progressive-loading', fr: 'tendinopathies-fasciite-plantaire-charge-progressive' },
  'tendinopathies-fasciite-plantaire-charge-progressive': { es: 'tendinopatias-fascitis-plantar-carga-progresiva', en: 'tendinopathies-plantar-fasciitis-progressive-loading', fr: 'tendinopathies-fasciite-plantaire-charge-progressive' },

  'pni-sueno-dolor-persistente': { es: 'pni-sueno-dolor-persistente', en: 'pni-sleep-persistent-pain', fr: 'pni-sommeil-douleur-persistante' },
  'pni-sleep-persistent-pain': { es: 'pni-sueno-dolor-persistente', en: 'pni-sleep-persistent-pain', fr: 'pni-sommeil-douleur-persistante' },
  'pni-sommeil-douleur-persistante': { es: 'pni-sueno-dolor-persistente', en: 'pni-sleep-persistent-pain', fr: 'pni-sommeil-douleur-persistante' },

  'artrosis-rodilla-ejercicio-desgaste': { es: 'artrosis-rodilla-ejercicio-desgaste', en: 'knee-osteoarthritis-exercise-running-myth', fr: 'arthrose-genou-exercice-usure-cartilage' },
  'knee-osteoarthritis-exercise-running-myth': { es: 'artrosis-rodilla-ejercicio-desgaste', en: 'knee-osteoarthritis-exercise-running-myth', fr: 'arthrose-genou-exercice-usure-cartilage' },
  'arthrose-genou-exercice-usure-cartilage': { es: 'artrosis-rodilla-ejercicio-desgaste', en: 'knee-osteoarthritis-exercise-running-myth', fr: 'arthrose-genou-exercice-usure-cartilage' },

  'estres-cronico-cortisol-dolor-muscular-pni': { es: 'estres-cronico-cortisol-dolor-muscular-pni', en: 'chronic-stress-cortisol-muscle-pain-pni', fr: 'stress-chronique-cortisol-douleur-musculaire-pni' },
  'chronic-stress-cortisol-muscle-pain-pni': { es: 'estres-cronico-cortisol-dolor-muscular-pni', en: 'chronic-stress-cortisol-muscle-pain-pni', fr: 'stress-chronique-cortisol-douleur-musculaire-pni' },
  'stress-chronique-cortisol-douleur-musculaire-pni': { es: 'estres-cronico-cortisol-dolor-muscular-pni', en: 'chronic-stress-cortisol-muscle-pain-pni', fr: 'stress-chronique-cortisol-douleur-musculaire-pni' },

  'dolor-hombro-manguito-rotador-cirugia-ejercicio': { es: 'dolor-hombro-manguito-rotador-cirugia-ejercicio', en: 'shoulder-rotator-cuff-pain-surgery-vs-exercise', fr: 'douleur-epaule-coiffe-rotateurs-chirurgie-exercice' },
  'shoulder-rotator-cuff-pain-surgery-vs-exercise': { es: 'dolor-hombro-manguito-rotador-cirugia-ejercicio', en: 'shoulder-rotator-cuff-pain-surgery-vs-exercise', fr: 'douleur-epaule-coiffe-rotateurs-chirurgie-exercice' },
  'douleur-epaule-coiffe-rotateurs-chirurgie-exercice': { es: 'dolor-hombro-manguito-rotador-cirugia-ejercicio', en: 'shoulder-rotator-cuff-pain-surgery-vs-exercise', fr: 'douleur-epaule-coiffe-rotateurs-chirurgie-exercice' }
};

export function getLocalizedPath(path: string, locale: Locale): string {
  // Remove leading locale prefix if present (/en/ or /fr/)
  let cleanPath = path.replace(/^\/(en|fr)(\/|$)/, '/').replace(/^\/+/, '').replace(/\/+$/, '');
  
  const base = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL.slice(0, -1) 
    : import.meta.env.BASE_URL;

  if (cleanPath === '') {
    return locale === defaultLocale ? `${base}/` : `${base}/${locale}`;
  }

  // Handle nested paths (e.g. desmitificando-el-dolor/equilibrio-estatuas-estabilidad-dinamica)
  const segments = cleanPath.split('/');
  const translatedSegments = segments.map(segment => {
    if (routeTranslationMap[segment] && routeTranslationMap[segment][locale]) {
      return routeTranslationMap[segment][locale];
    }
    return segment;
  });

  const finalSlug = translatedSegments.join('/');

  if (locale === defaultLocale) {
    return `${base}/${finalSlug}`;
  }
  return `${base}/${locale}/${finalSlug}`;
}
