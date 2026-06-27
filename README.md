# ChadWallet

Founding Engineer screening demo for a ChadWallet landing page and Solana token trading UI.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and add keys when available.

- `NEXT_PUBLIC_PRIVY_APP_ID`: enables real Privy login.
- `JUPITER_API_KEY`: optional. Live prices use Jupiter Price API and can run without a key in development, but a key is recommended for production reliability.
- `BIRDEYE_API_KEY`: ready for richer token market data such as trending, holders, OHLCV, and trades.
- `NEXT_PUBLIC_ALCHEMY_SOLANA_RPC`: ready for Solana RPC reads.

Without market-data keys, the app still fetches live Jupiter prices where available and falls back to polished demo data for fields that require paid or keyed APIs.

## Deploy to Vercel

1. Push this project to GitHub.
2. Open [Vercel](https://vercel.com/new) and import the repository.
3. Use the default Next.js settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: leave empty
4. Add this environment variable in Vercel:

```text
NEXT_PUBLIC_PRIVY_APP_ID=cmqpiyhqh002o0cjmhmfa21cn
```

Optional production keys:

```text
JUPITER_API_KEY=
BIRDEYE_API_KEY=
NEXT_PUBLIC_ALCHEMY_SOLANA_RPC=
```

After Vercel gives you a preview URL, add that URL to your Privy app's allowed origins. Keep `http://localhost:3000` for local testing.

Google login should work once the Vercel preview URL is allowed in Privy. Apple login is intentionally paused because it requires paid Apple Developer credentials before Privy will allow it.

## Privy Apple Login

The active hosted login modal currently uses Google only. Apple is commented out in the auth flow until Apple Developer credentials are available.

To re-enable Apple, add `apple` back to `loginMethods` in `components/providers.tsx` and `components/auth-button.tsx`. Then enable Apple in the Privy dashboard for the same app ID used in `NEXT_PUBLIC_PRIVY_APP_ID`. For custom Apple credentials, configure the Apple Service ID, Team ID, Key ID, and signing key in Privy, and register Privy's callback URL with Apple:

```text
https://auth.privy.io/api/v1/oauth/callback
```
