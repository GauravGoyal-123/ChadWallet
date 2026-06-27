'use client';

import { useLogin, usePrivy } from '@privy-io/react-auth';
import { LogIn } from 'lucide-react';
import { useState } from 'react';

export function AuthButton() {
  const hasPrivy = Boolean(process.env.NEXT_PUBLIC_PRIVY_APP_ID);

  if (!hasPrivy) {
    return (
      <button
        disabled
        title="Add NEXT_PUBLIC_PRIVY_APP_ID to .env.local to enable Google sign-in."
        className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-black text-white/55"
      >
        <LogIn size={16} />
        Privy not configured
      </button>
    );
  }

  return <LiveAuthButton />;
}

function LiveAuthButton() {
  const [authError, setAuthError] = useState<string | null>(null);
  const privy = usePrivy();
  const isReady = privy.ready;
  const { login } = useLogin({
    onComplete: () => setAuthError(null),
    onError: (error) => {
      setAuthError(`Privy login failed: ${error}. Check that Google is enabled in the Privy dashboard and localhost is an allowed app URL.`);
    }
  });

  if (privy.authenticated) {
    return (
      <button
        onClick={privy.logout}
        className="rounded-md border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/15"
      >
        Sign out
      </button>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        disabled={!isReady}
        onClick={() => {
          setAuthError(null);
          // Apple is paused until Apple Developer OAuth credentials are available in Privy.
          login({ loginMethods: ['google'], walletChainType: 'solana-only' });
        }}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-lime-300/30 bg-lime-300 px-4 py-2.5 text-sm font-black text-black shadow-glow transition hover:bg-lime-200 disabled:cursor-wait disabled:opacity-60"
      >
        <LogIn size={16} />
        {isReady ? 'Sign in with Google' : 'Loading Privy'}
      </button>
      {authError ? <p className="max-w-xs text-right text-xs font-semibold leading-5 text-red-200">{authError}</p> : null}
    </div>
  );
}
