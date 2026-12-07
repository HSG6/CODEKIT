import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '@codekit/shared-types';
import { arabicTranslations } from './translations';

const messages = {
  en: {
    overview: 'Overview',
    allTools: 'All Tools',
    code: 'Code',
    github: 'GitHub',
    packages: 'Packages',
    apis: 'APIs',
    security: 'Security',
    design: 'Design',
    ai: 'AI Lab',
    extensions: 'Extensions',
    workspace: 'Workspace',
    openSource: 'Open Source',
    search: 'Search tools, pages, and actions…',
    command: 'Command palette',
    language: 'Arabic',
    theme: 'Dark mode',
    favorites: 'Favorites',
    recent: 'Recent activity',
    noResults: 'No results found',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    run: 'Run',
    input: 'Input',
    output: 'Output',
    source: 'Source',
    updated: 'Updated',
    loading: 'Loading…',
    error: 'Something went wrong',
    back: 'Back to tools',
    tryAgain: 'Try again',
    localOnly: 'Runs locally in your browser',
    privacy: 'Privacy-first',
    free: 'Open source',
    heroEyebrow: 'The developer workspace, reimagined',
    heroTitle: 'Everything developers need.',
    heroTitleAccent: 'One powerful workspace.',
    heroDescription:
      'CodeKit brings code intelligence, GitHub insights, package analytics, API testing, security review, design tools, and AI assistance into one calm, fast workspace.',
    getStarted: 'Explore the toolkit',
    viewGitHub: 'View on GitHub',
    trusted: 'Real data. Local-first processing. Built for the flow of shipping.',
    featured: 'Featured toolkit',
    featuredDescription: 'Start with the tools developers reach for every day.',
    explore: 'Explore all tools',
    categories: 'Built around your workflow',
    categoriesDescription: 'Ten focused workspaces, one coherent product.',
    why: 'A better daily driver',
    whyDescription: 'Less tab switching. More signal. More shipping.',
    openSourceTitle: 'Built in the open',
    openSourceDescription:
      'CodeKit is designed for the community: transparent APIs, local-first storage, and contribution-friendly architecture.',
    faq: 'Frequently asked questions',
    dashboard: 'Developer dashboard',
    dashboardDescription: 'Your local workspace at a glance.',
    popular: 'Popular tools',
    newTools: 'Latest tools',
    quickStart: 'Quick start',
    noFavorites: 'No favorites yet',
    browseTools: 'Browse tools',
    openDashboard: 'Open dashboard',
    home: 'Home'
  },
  ar: {
    overview: 'نظرة عامة',
    allTools: 'جميع الأدوات',
    code: 'الكود',
    github: 'GitHub',
    packages: 'الحزم',
    apis: 'واجهات API',
    security: 'الأمان',
    design: 'التصميم',
    ai: 'مختبر الذكاء',
    extensions: 'الإضافات',
    workspace: 'مساحة العمل',
    openSource: 'المصادر المفتوحة',
    search: 'ابحث في الأدوات والصفحات والإجراءات…',
    command: 'لوحة الأوامر',
    language: 'English',
    theme: 'الوضع الداكن',
    favorites: 'المفضلة',
    recent: 'النشاط الأخير',
    noResults: 'لا توجد نتائج',
    copy: 'نسخ',
    copied: 'تم النسخ',
    clear: 'مسح',
    run: 'تشغيل',
    input: 'المدخلات',
    output: 'المخرجات',
    source: 'المصدر',
    updated: 'آخر تحديث',
    loading: 'جارٍ التحميل…',
    error: 'حدث خطأ ما',
    back: 'العودة للأدوات',
    tryAgain: 'حاول مجدداً',
    localOnly: 'يعمل محلياً في متصفحك',
    privacy: 'الخصوصية أولاً',
    free: 'مفتوح المصدر',
    heroEyebrow: 'مساحة عمل المطور، بصورة جديدة',
    heroTitle: 'كل ما يحتاجه المطورون.',
    heroTitleAccent: 'في مساحة عمل واحدة.',
    heroDescription:
      'يجمع CodeKit ذكاء الكود وبيانات GitHub وتحليل الحزم واختبار API ومراجعة الأمان وأدوات التصميم ومساعدة الذكاء الاصطناعي في مساحة هادئة وسريعة.',
    getStarted: 'استكشف الأدوات',
    viewGitHub: 'شاهده على GitHub',
    trusted: 'بيانات حقيقية. معالجة محلية أولياً. مصمم لحركة العمل.',
    featured: 'الأدوات المميزة',
    featuredDescription: 'ابدأ بالأدوات التي يستخدمها المطورون يومياً.',
    explore: 'استكشف جميع الأدوات',
    categories: 'مبني حول سير عملك',
    categoriesDescription: 'عشر مساحات متخصصة ومنتج واحد متماسك.',
    why: 'سائق يومي أفضل',
    whyDescription: 'تنقل أقل. إشارة أوضح. شحن أسرع.',
    openSourceTitle: 'يُبنى المفتوح',
    openSourceDescription: 'صُمّم CodeKit للمجتمع: واجهات شفافة وتخزين محلي وبنية ترحّب بالمساهمات.',
    faq: 'الأسئلة الشائعة',
    dashboard: 'لوحة المطور',
    dashboardDescription: 'نظرة على مساحة العمل المحلية.',
    popular: 'الأدوات الشائعة',
    newTools: 'أحدث الأدوات',
    quickStart: 'بداية سريعة',
    noFavorites: 'لا توجد مفضلة بعد',
    browseTools: 'تصفح الأدوات',
    openDashboard: 'افتح اللوحة',
    home: 'الرئيسية'
  }
} as const;

type MessageKey = keyof typeof messages.en;
type TranslationKey = MessageKey | (string & {});
interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
  isRtl: boolean;
}
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => (localStorage.getItem('codekit-locale') as Locale) || 'en');
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);
  const value = useMemo(
    () => ({
      locale,
      setLocale: (next: Locale) => {
        localStorage.setItem('codekit-locale', next);
        setLocale(next);
        document.documentElement.lang = next;
        document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
      },
      t: (key: TranslationKey) => {
        if (locale === 'ar') {
          const sharedMessage = (messages.ar as Record<MessageKey, string>)[key as MessageKey];
          if (sharedMessage) return sharedMessage;
          return arabicTranslations[key] ?? key;
        }
        const sharedMessage = (messages.en as Record<MessageKey, string>)[key as MessageKey];
        return sharedMessage ?? key;
      },
      isRtl: locale === 'ar'
    }),
    [locale]
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside LocaleProvider');
  return value;
}
