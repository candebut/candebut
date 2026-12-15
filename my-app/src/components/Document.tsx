import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { EMAIL, SITE_URL, social, type Lang } from '@/data/site';
import { ui } from '@/data/ui';
import '@/app/globals.css';

// Redaction 50, de Google Fonts (licencia OFL)
const display = localFont({
  src: '../fonts/redaction-50.woff2',
  weight: '400',
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
});
// BJCree, de Google Fonts (licencia OFL)
const text = localFont({
  src: [
    { path: '../fonts/bjcree-400.woff2', weight: '400' },
    { path: '../fonts/bjcree-700.woff2', weight: '700' },
  ],
  variable: '--font-text',
  adjustFontFallback: 'Times New Roman',
});

export const path = { es: '/', en: '/en' };

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = ui[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path[lang], languages: { ...path, 'x-default': '/en' } },
    openGraph: {
      title,
      description,
      url: path[lang],
      type: 'website',
      locale: lang === 'es' ? 'es_ES' : 'en_US',
      images: [{ url: '/preview.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'light dark',
};

/**
 * Idioma según el navegador: español si está en español, inglés en cualquier otro caso.
 * Corre antes de dibujar la página. Los buscadores quedan afuera para que indexen las dos,
 * y con ?lang=es o ?lang=en se puede ver una en particular.
 */
const pickLanguage = (lang: Lang) => `(function(){
var q=new URLSearchParams(location.search).get('lang');
if(!q&&/bot|crawl|spider|slurp/i.test(navigator.userAgent))return;
var l=/^es\\b/i.test(q||navigator.language||'')?'es':'en';
if(l!=='${lang}')location.replace((l==='es'?'${path.es}':'${path.en}')+location.search+location.hash);
})()`;

export default function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Candela Buttigliero',
    jobTitle: ui[lang].jobTitle,
    url: SITE_URL,
    email: EMAIL,
    sameAs: social.map((s) => s.href),
  };
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage(lang) }} />
      </head>
      <body>
        {children}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
