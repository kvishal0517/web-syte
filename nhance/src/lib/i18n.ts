// Region configuration
export interface Region {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  multiplier: number;
  languages: string[];
  taxLabel: string;
  phonePrefix: string;
}

export const regions: Record<string, Region> = {
  IN: {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    multiplier: 80,
    languages: ['en', 'hi'],
    taxLabel: 'incl. GST',
    phonePrefix: '+91',
  },
  US: {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    multiplier: 1,
    languages: ['en', 'es'],
    taxLabel: 'plus tax',
    phonePrefix: '+1',
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    multiplier: 0.8,
    languages: ['en'],
    taxLabel: 'incl. VAT',
    phonePrefix: '+44',
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'د.إ',
    multiplier: 3.7,
    languages: ['en', 'ar'],
    taxLabel: 'incl. VAT',
    phonePrefix: '+971',
  },
  SG: {
    code: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    multiplier: 1.35,
    languages: ['en'],
    taxLabel: 'incl. GST',
    phonePrefix: '+65',
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    multiplier: 0.92,
    languages: ['de', 'en'],
    taxLabel: 'inkl. MwSt.',
    phonePrefix: '+49',
  },
  FR: {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    multiplier: 0.92,
    languages: ['fr', 'en'],
    taxLabel: 'TTC',
    phonePrefix: '+33',
  },
  ES: {
    code: 'ES',
    name: 'Spain',
    flag: '🇪🇸',
    currency: 'EUR',
    currencySymbol: '€',
    multiplier: 0.92,
    languages: ['es', 'en'],
    taxLabel: 'IVA incluido',
    phonePrefix: '+34',
  },
  JP: {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    multiplier: 150,
    languages: ['ja', 'en'],
    taxLabel: '税込',
    phonePrefix: '+81',
  },
  BR: {
    code: 'BR',
    name: 'Brazil',
    flag: '🇧🇷',
    currency: 'BRL',
    currencySymbol: 'R$',
    multiplier: 5.1,
    languages: ['pt', 'en'],
    taxLabel: 'impostos incluídos',
    phonePrefix: '+55',
  },
};

// Language configuration
export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const languages: Record<string, Language> = {
  en: { code: 'en', name: 'English', nativeName: 'English' },
  hi: { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  es: { code: 'es', name: 'Spanish', nativeName: 'Español' },
  fr: { code: 'fr', name: 'French', nativeName: 'Français' },
  de: { code: 'de', name: 'German', nativeName: 'Deutsch' },
  ja: { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  pt: { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  ar: { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
};

// Price formatting function
export function formatPrice(usdAmount: number, regionCode: string): string {
  const region = regions[regionCode];
  if (!region) {
    throw new Error(`Invalid region code: ${regionCode}`);
  }

  const localAmount = usdAmount * region.multiplier;
  
  // Round based on currency
  const roundedAmount = ['JPY', 'INR'].includes(region.currency)
    ? Math.round(localAmount / 10) * 10
    : Math.round(localAmount);

  // Format with Intl.NumberFormat
  const formatted = new Intl.NumberFormat(region.code, {
    style: 'currency',
    currency: region.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(roundedAmount);

  return formatted;
}

// Check if language is RTL
export function isRTL(languageCode: string): boolean {
  return languageCode === 'ar';
}

// Dictionary type
export type Dictionary = Record<string, string>;

// Translations
export const translations: Record<string, Dictionary> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.explore': 'Explore',
    'nav.categories': 'Categories',
    'nav.pricing': 'Pricing',
    'nav.security': 'Security',
    'nav.dashboard': 'Dashboard',
    'nav.getStarted': 'Get started',
    
    // Hero
    'hero.badge': 'Trusted by 10,000+ professionals',
    'hero.headline': 'Share your {expertise} and {vision} with the world',
    'hero.expertise': 'expertise',
    'hero.vision': 'vision',
    'hero.subhead': 'Create a stunning portfolio that showcases your professional journey, connects with clients, and grows your business.',
    'hero.cta.request': 'Request my portfolio',
    'hero.cta.explore': 'Explore portfolios',
    'hero.trust.soc2': 'SOC2 Compliant',
    'hero.trust.uptime': '99.99% Uptime',
    'hero.trust.analytics': 'Real-time Analytics',
    
    // Features
    'features.security.title': 'Bank-grade security',
    'features.security.desc': 'Your data is protected with enterprise-level encryption and security protocols.',
    'features.customizable.title': 'Fully customizable',
    'features.customizable.desc': 'Tailor every aspect of your portfolio to match your unique brand and style.',
    'features.mobile.title': 'Mobile-perfect',
    'features.mobile.desc': 'Beautiful and responsive on every device, from phones to desktops.',
    'features.seo.title': 'SEO optimized',
    'features.seo.desc': 'Get discovered with built-in SEO tools and search engine optimization.',
    'features.bookings.title': 'Smart bookings',
    'features.bookings.desc': 'Let clients book appointments directly through your portfolio.',
    'features.analytics.title': 'Detailed analytics',
    'features.analytics.desc': 'Track visitors, engagement, and conversions with comprehensive insights.',
    
    // Forms
    'form.name': 'Name',
    'form.email': 'Email',
    'form.businessType': 'Business type',
    'form.subject': 'Subject',
    'form.message': 'Message',
    'form.submit.request': 'Request my portfolio',
    'form.submit.inquiry': 'Send inquiry',
    'form.sending': 'Sending…',
    'form.success.title': 'Inquiry received ✨',
    'form.success.another': 'Send another inquiry',
    'form.error': 'Something went wrong. Please try again.',
    
    // Pricing
    'pricing.title': 'Simple, transparent pricing',
    'pricing.subtitle': 'Choose the plan that fits your needs',
    'pricing.currency.display': 'Pricing shown for {flag} {country} · {currency} · {tax}',
    'pricing.starter.name': 'Starter',
    'pricing.growth.name': 'Growth',
    'pricing.pro.name': 'Pro',
    'pricing.mostPopular': 'Most popular',
    'pricing.custom.title': 'Need something custom?',
    'pricing.custom.cta': 'Contact sales',
    'pricing.feature.portfolio': 'Professional portfolio',
    'pricing.feature.customization': 'Full customization',
    'pricing.feature.analytics': 'Basic analytics',
    'pricing.feature.seo': 'SEO tools',
    'pricing.feature.support': 'Email support',
    'pricing.feature.booking': 'Booking system',
    'pricing.feature.priority': 'Priority support',
    'pricing.feature.api': 'API access',
    'pricing.feature.whitelabel': 'White-label option',
    
    // Security
    'security.title': 'Your security is our priority',
    'security.subtitle': 'Enterprise-grade protection for your peace of mind',
    'security.encryption': 'End-to-end encryption',
    'security.compliance': 'SOC2 Type II certified',
    'security.backup': 'Automated backups',
    'security.monitoring': '24/7 monitoring',
    'security.access': 'Role-based access',
    'security.audit': 'Regular security audits',
    'security.gdpr': 'GDPR compliant',
    'security.support': 'Dedicated security team',
    'security.promise.title': 'Our promise',
    'security.promise.desc': 'We treat your data with the same care and security as we would our own.',
    
    // Dashboard
    'dashboard.visitors': 'Visitors this week',
    'dashboard.leads': 'Leads captured',
    'dashboard.inquiries': 'New inquiries',
    'dashboard.rating': 'Avg rating',
    'dashboard.chart.title': 'Weekly visits',
    'dashboard.inquiries.recent': 'Recent inquiries',
    'dashboard.portfolios.active': 'Active portfolios',
    'dashboard.status.new': 'New',
    'dashboard.status.replied': 'Replied',
    'dashboard.status.closed': 'Closed',
    'dashboard.status.active': 'Active',
    'dashboard.status.pending': 'Pending',
    'dashboard.status.draft': 'Draft',
    
    // Demo
    'demo.showcase.title': 'See what your nHänce portfolio could look like',
    'demo.showcase.subtitle': 'Explore our demo portfolios to see the possibilities',
    'demo.badge.live': 'Live demo',
    
    // Categories
    'categories.all': 'All categories',
    'categories.count': '{count} portfolios',
    
    // Explore
    'explore.search': 'Search portfolios…',
    'explore.sort': 'Sort by',
    'explore.sort.featured': 'Featured',
    'explore.sort.newest': 'Newest',
    'explore.sort.rating': 'Highest rated',
    'explore.filter': 'Filter',
    'explore.results': '{count} results',
    
    // Common
    'common.loading': 'Loading…',
    'common.error': 'Error',
    'common.retry': 'Try again',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.continue': 'Continue',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.share': 'Share',
    'common.download': 'Download',
    'common.close': 'Close',
    'common.yes': 'Yes',
    'common.no': 'No',
    
    // Locale Picker
    'locale.picker.title': 'Welcome to nHänce',
    'locale.picker.subtitle': 'Select your region and language',
    'locale.picker.step1': 'Choose your region',
    'locale.picker.step2': 'Choose your language',
    'locale.picker.recommended': 'Recommended',
    'locale.picker.other': 'Other languages',
    'locale.change': 'Change region/language',
  },
  
  // Add other language translations here
  hi: {
    'nav.home': 'होम',
    'nav.explore': 'एक्सप्लोर',
    'nav.categories': 'श्रेणियाँ',
    'nav.pricing': 'मूल्य',
    'nav.security': 'सुरक्षा',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.getStarted': 'शुरू करें',
    // ... add all other keys
  },
  
  // Placeholder for other languages - in production, these would be complete
  es: {},
  fr: {},
  de: {},
  ja: {},
  pt: {},
  ar: {},
};

// Get translation with fallback to English
export function getTranslation(key: string, languageCode: string): string {
  const dictionary = translations[languageCode] || translations.en;
  return dictionary[key] || translations.en[key] || key;
}