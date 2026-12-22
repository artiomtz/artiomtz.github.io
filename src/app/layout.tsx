import { BASE_URL, THEME_COLOR, YEARS_EXPERIENCE } from '@/lib/constants';
import { organizationSchema, personSchema, profilePageSchema, projectsSchema, websiteSchema } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  referrer: 'origin-when-cross-origin',

  title: {
    default: 'Artiom Tsimkin',
    template: '%s | Artiom Tsimkin',
  },
  description: `Software Engineer with ${YEARS_EXPERIENCE} years of experience building enterprise applications and distributed systems across banking, cybersecurity, robotics, and embedded engineering.`,

  keywords: [
    'Artiom Tsimkin',
    'Software Engineer',
    'Backend Engineer',
    'Distributed Systems',
    'Java',
    'Spring Boot',
    'Python',
    'Kubernetes',
    'Kafka',
    'PostgreSQL',
    'Cloud Infrastructure',
    'Software Developer Portfolio',
    'Toronto Software Engineer',
    'Capital Markets Technology',
    'Enterprise Software',
  ],

  authors: [{ name: 'Artiom Tsimkin', url: BASE_URL }],
  creator: 'Artiom Tsimkin',
  publisher: 'Artiom Tsimkin',

  category: 'technology',
  applicationName: 'Artiom Tsimkin Portfolio',
  classification: 'Software Engineer Portfolio',

  formatDetection: {
    email: false,
    address: false,
  },

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: 'website',
    title: 'Artiom Tsimkin | Software Engineer',
    description: `Software Engineer with ${YEARS_EXPERIENCE} years of experience building enterprise applications and distributed systems across banking, cybersecurity, robotics, and embedded engineering.`,
    url: BASE_URL,
    siteName: 'Artiom Tsimkin Portfolio',
    locale: 'en_US',
    images: [
      {
        url: '/portfolio_hero_section.png',
        width: 1600,
        height: 850,
        alt: 'Artiom Tsimkin - Software Engineer Portfolio Preview',
        type: 'image/png',
      },
    ],
  },

  // ── Twitter Card ──────────────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'Artiom Tsimkin | Software Engineer',
    description: `Software Engineer with ${YEARS_EXPERIENCE} years of experience building enterprise applications and distributed systems.`,
    images: [
      {
        url: '/portfolio_hero_section.png',
        alt: 'Artiom Tsimkin Portfolio Preview',
      },
    ],
  },

  // ── Icons ─────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/manifest.json',

  other: {
    'theme-color': THEME_COLOR,
    'color-scheme': 'dark',
    'msapplication-TileColor': THEME_COLOR,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className='scroll-smooth'>
      <head>
        {/* ── Theme color (Chrome/Android) ── */}
        <meta
          name='theme-color'
          content={THEME_COLOR}
        />
        <meta
          name='color-scheme'
          content='dark'
        />

        {/* ── JSON-LD: Person Schema ── */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* ── JSON-LD: Profile Schema ── */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />

        {/* ── JSON-LD: Organization Schema ── */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* ── JSON-LD: WebSite Schema ── */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* ── JSON-LD: Projects ItemList Schema ── */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
