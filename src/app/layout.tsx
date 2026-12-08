import type { Metadata, Viewport } from 'next';
import {
  Plus_Jakarta_Sans,
  Cormorant_Garamond,
  Inter,
  Playfair_Display,
  Great_Vibes,
  Lora,
  Montserrat,
} from 'next/font/google';
import { Toaster } from 'sonner';
import { Providers } from '@/components/shared/Providers';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DuoWish — Create Something Beautiful, Together',
  description:
    'A cozy real-time collaborative Christmas greeting card studio for couples, friends, and loved ones.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${inter.variable} ${playfair.variable} ${greatVibes.variable} ${lora.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-cream text-charcoal font-sans antialiased">
        <Providers>
          <SnowfallOverlay
            density="festive"
            tone="global"
            className="fixed inset-0 z-30"
          />
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#FBF7F0',
                color: '#261812',
                border: '1px solid #E8DAC0',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
