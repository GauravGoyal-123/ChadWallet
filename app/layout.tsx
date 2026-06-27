import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { Providers } from '@/components/providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://chadwallet.xyz'),
  title: 'ChadWallet | Solana Trading Wallet',
  description: 'A ChadWallet demo landing page and Solana token trading UI.',
  icons: {
    icon: '/logo-dark.png',
    apple: '/logo-dark.png'
  },
  openGraph: {
    title: 'ChadWallet | Solana Trading Wallet',
    description: 'A ChadWallet demo landing page and Solana token trading UI.',
    images: ['/logo-dark.png']
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
