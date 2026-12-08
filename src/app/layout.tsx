import type { Metadata } from 'next';
import {
  Inter,
  Playfair_Display,
  Great_Vibes,
  Lora,
  Montserrat,
} from 'next/font/google';
import { Toaster } from 'sonner';
import { Providers } from '@/components/shared/Providers';
import './globals.css';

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
  title: 'CardTogether — Create Something Beautiful, Together',
  description:
    'A real-time collaborative greeting card creation platform for couples, friends, and loved ones. Design Christmas cards live together.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} ${lora.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen bg-cream text-charcoal font-sans antialiased">
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#FFF9F0',
                color: '#252525',
                border: '1px solid #E8DCC8',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
