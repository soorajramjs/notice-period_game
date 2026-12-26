import type { Metadata, Viewport } from 'next';
import { Bangers, Comic_Neue } from 'next/font/google';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './globals.css';
import Providers from './providers';

const bangers = Bangers({ weight: '400', subsets: ['latin'], variable: '--font-bangers' });
const comic = Comic_Neue({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-comic' });

export const metadata: Metadata = {
  title: 'Notice Period: a motion comic game by Sooraj Ram',
  authors: [{ name: 'Sooraj Ram', url: 'https://github.com/soorajramjs' }],
  description: 'You quit with no offer. Land a job before your notice runs out, while the company dumps work on you and blames you for everything. By Sooraj Ram.',
};
// No pinch/double-tap zoom: on phones it fights with the games' taps and swipes.
export const viewport: Viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false, themeColor: '#ffd23f' };

// Tells search engines who made this and which profiles are the same person.
const MADE_BY = {"@context": "https://schema.org", "@type": "WebApplication", "name": "Notice Period", "author": {"@type": "Person", "name": "Sooraj Ram", "url": "https://github.com/soorajramjs", "sameAs": ["https://github.com/soorajramjs", "https://www.linkedin.com/in/sooraj-ram-4a206a162", "https://medium.com/@nytt_liv"]}};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bangers.variable} ${comic.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(MADE_BY) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
