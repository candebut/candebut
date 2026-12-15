import type { Metadata, Viewport } from 'next';
import { Great_Vibes, Nunito } from 'next/font/google';
import { EMAIL, SITE_URL, social } from '@/data/site';
import './globals.css';

const display = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const text = Nunito({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-text' });

const title = 'Candela Buttigliero, directora y guionista';
const description =
  'Directora y guionista argentina en Barcelona. Creadora de Visceral, ganadora de INCAA 2025 e Ibermedia 2025, y de El chófer, estrenado en San Sebastián.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    type: 'website',
    locale: 'es_ES',
    images: [{ url: '/preview.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'light dark',
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Candela Buttigliero',
  jobTitle: 'Directora y guionista',
  url: SITE_URL,
  email: EMAIL,
  sameAs: social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='es' className={`${display.variable} ${text.variable}`}>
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
