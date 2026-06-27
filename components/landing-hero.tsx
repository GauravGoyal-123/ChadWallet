import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Download, Flame, ShieldCheck, Zap } from 'lucide-react';
import { AuthButton } from '@/components/auth-button';
import type { Token } from '@/lib/tokens';
import { formatCompact, formatCurrency } from '@/lib/format';

const appLinks = [
  {
    label: 'iPhone App',
    href: 'https://apps.apple.com/us/app/chadwallet/id6757367474'
  },
  {
    label: 'Android App',
    href: 'https://play.google.com/store/apps/details?id=xyz.chadwallet.www'
  }
];

const stats = [
  { label: 'Solana tokens tracked', value: '8.4K' },
  { label: 'Avg. route quote', value: '<400ms' },
  { label: 'Demo volume', value: '$407M' }
];

export function LandingHero({ tokens, dataSource, updatedAt }: { tokens: Token[]; dataSource: string; updatedAt: string }) {
  const hotTokens = tokens.slice(0, 4);
  const liveLabel = dataSource === 'jupiter-live' ? 'Live Jupiter prices' : 'Demo fallback data';

  return (
    <main className="noise grid-bg min-h-screen bg-[#050705] text-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo-dark.png" alt="ChadWallet" width={42} height={42} className="rounded-md object-cover" priority />
          <div>
            <p className="text-lg font-black tracking-tight">ChadWallet</p>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-lime-300">Solana terminal</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-bold text-white/70 md:flex">
          <a href="#tokens" className="hover:text-lime-300">Tokens</a>
          <a href="#features" className="hover:text-lime-300">Features</a>
          <Link href="/trade/CHAD" className="hover:text-lime-300">Trade</Link>
        </nav>
        <AuthButton />
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1fr_480px] lg:items-center lg:pt-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/25 bg-lime-300/10 px-3 py-1.5 text-sm font-black text-lime-200">
            <Flame size={16} />
            {liveLabel} · updated {new Date(updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
            Trade like a Chad. Wallet like a pro.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
            ChadWallet combines Google login through Privy, Solana token discovery, live token movement, and a trading cockpit designed for fast decisions. Apple login is ready to re-enable once Apple Developer credentials are available.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/trade/CHAD"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-lime-300 px-5 py-3 text-sm font-black text-black shadow-glow transition hover:bg-lime-200"
            >
              Open trading page
              <ArrowRight size={17} />
            </Link>
            {appLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:border-lime-300/50 hover:bg-white/15"
              >
                <Download size={17} />
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-lime-300/25 pl-4">
                <p className="text-2xl font-black">{stat.value}</p>
                <p className="mt-1 text-sm text-white/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="relative">
          <div className="absolute -inset-6 rounded-full bg-lime-300/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-lime-300/25 bg-black/80 p-4 shadow-glow">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#081008] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white/55">Chad score</p>
                  <p className="text-4xl font-black text-lime-300">98</p>
                </div>
                <div className="rounded-full border border-lime-300/30 bg-lime-300/10 px-3 py-1 text-xs font-black text-lime-200">
                  SOLANA READY
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/55">Portfolio</span>
                  <span className="font-black text-lime-300">+24.8%</span>
                </div>
                <div className="mt-4 h-32 overflow-hidden rounded-lg bg-lime-300/10">
                  <svg viewBox="0 0 420 140" className="h-full w-full" role="img" aria-label="Portfolio chart">
                    <path d="M0 118 C40 92 62 106 94 75 C128 42 158 82 198 52 C246 16 274 52 318 30 C356 12 380 24 420 8" fill="none" stroke="#46ff85" strokeWidth="8" />
                    <path d="M0 118 C40 92 62 106 94 75 C128 42 158 82 198 52 C246 16 274 52 318 30 C356 12 380 24 420 8 V140 H0 Z" fill="rgba(70,255,133,0.18)" />
                  </svg>
                </div>
              </div>

              <div id="tokens" className="mt-4 space-y-3">
                {hotTokens.map((token) => (
                  <Link
                    href={`/trade/${token.symbol}`}
                    key={token.symbol}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-lime-300/50 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md text-xs font-black text-black" style={{ backgroundColor: token.color }}>
                        {token.icon}
                      </span>
                      <div>
                        <p className="font-black">${token.symbol}</p>
                        <p className="text-xs text-white/50">{token.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black">{formatCurrency(token.price)}</p>
                      <p className="text-xs font-bold text-lime-300">Vol {formatCompact(token.volume24h)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section id="features" className="mx-auto grid w-full max-w-7xl gap-4 px-5 pb-20 md:grid-cols-3">
        {[
          { icon: ShieldCheck, title: 'Privy auth', copy: 'Google login is live through Privy with embedded wallet support. Apple is paused until Apple Developer credentials are available.' },
          { icon: Zap, title: 'Solana native', copy: 'Live prices come from Jupiter. BirdEye, Alchemy RPC, and Jupiter swap execution are ready for API keys.' },
          { icon: BadgeCheck, title: 'Screening ready', copy: 'Landing page plus bonus trading UI, responsive from mobile to desktop.' }
        ].map((feature) => (
          <article key={feature.title} className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
            <feature.icon className="text-lime-300" size={26} />
            <h2 className="mt-4 text-xl font-black">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/60">{feature.copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
