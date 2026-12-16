import type { Metadata, Viewport } from 'next';
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Newsreader } from 'next/font/google';
import { site } from '@/shared/config/site';
import { SiteHeader } from '@/shared/components/layout/site-header/SiteHeader';
import { SiteFooter } from '@/shared/components/layout/site-footer/SiteFooter';
import { ThemeScript } from '@/features/theme/components/theme-script/ThemeScript';
import '@/shared/styles/tokens.css';
import '@/shared/styles/base.css';

// Atkinson Hyperlegible is drawn so similar letters (I l 1, O 0) never look alike, which helps readers
// who are new to English. Newsreader sets the words themselves, like headwords in a dictionary.
const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', axes: ['opsz'] });
const sans = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--font-sans' });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: words that change what AI builds`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f4ef' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
