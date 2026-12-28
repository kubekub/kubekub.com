import type { Locale } from './data/home';

const localizePath = (locale: Locale, path: string) => (locale === 'es' ? `/es${path}` : path);

export const getHeaderData = (locale: Locale = 'en') => ({
  links: [
    { text: 'Blueprint', href: localizePath(locale, '/blueprint') },
    { text: 'Blog', href: localizePath(locale, '/blog') },
    { text: locale === 'es' ? 'Contacto' : 'Contact', href: localizePath(locale, '/contact') },
  ],
});

export const headerData = getHeaderData('en');

export const getFooterData = (locale: Locale = 'en') => ({
  links: [],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://linkedin.com/company/kubekub' },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/kubekub' },
  ],
  footNote:
    locale === 'es'
      ? 'Ingeniería de plataforma freelance para IA agéntica · Juan C. G. Pelaez · Barcelona'
      : 'Freelance platform engineering for agentic AI · Juan C. G. Pelaez · Barcelona',
});
