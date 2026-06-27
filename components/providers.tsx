'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  if (!appId) {
    return <>{children}</>;
  }

  return (
    <PrivyProvider
      appId={appId}
      config={{
        // Re-enable Apple here after Apple Developer OAuth credentials are added in Privy.
        loginMethods: ['google'],
        appearance: {
          theme: 'dark',
          accentColor: '#46ff85',
          logo: '/logo-dark.png',
          landingHeader: 'Sign in to ChadWallet',
          loginMessage: 'Use Google to create your Solana trading wallet.',
          walletChainType: 'solana-only'
        },
        embeddedWallets: {
          solana: {
            createOnLogin: 'users-without-wallets'
          }
        }
      }}
    >
      {children}
    </PrivyProvider>
  );
}
