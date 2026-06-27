import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { ArrowLeft, ArrowUpRight, CandlestickChart, ChevronDown, Wallet } from 'lucide-react';
import { AuthButton } from '@/components/auth-button';
import { trades } from '@/lib/market';
import type { Token } from '@/lib/tokens';
import { formatCompact, formatCurrency, formatPercent } from '@/lib/format';

function TokenAvatar({ token }: { token: Token }) {
  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-xs font-black text-black"
      style={{ backgroundColor: token.color }}
    >
      {token.icon}
    </span>
  );
}

export function TradingDashboard({ token, tokens, dataSource, updatedAt }: { token: Token; tokens: Token[]; dataSource: string; updatedAt: string }) {
  const holders = [
    { wallet: '9xQe...2KpL', share: '8.42%', value: 5740000 },
    { wallet: 'A2nP...8zRt', share: '5.91%', value: 4030000 },
    { wallet: 'Hk7V...6mNs', share: '3.18%', value: 2170000 },
    { wallet: '4GDy...p7Uc', share: '2.44%', value: 1660000 }
  ];

  return (
    <main className="min-h-screen bg-[#050705] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="rounded-md border border-white/10 bg-white/[0.06] p-2 transition hover:border-lime-300/40">
              <ArrowLeft size={18} />
            </Link>
            <Image src="/logo-dark.png" alt="ChadWallet" width={36} height={36} className="rounded-md object-cover" />
            <div>
              <p className="font-black">ChadWallet</p>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">Trading cockpit</p>
            </div>
          </div>
          <AuthButton />
        </div>
      </header>

      <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-4 lg:grid-cols-[280px_1fr_340px]">
        <aside className="rounded-xl border border-white/10 bg-white/[0.04] p-3 lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)]">
          <div className="mb-3 flex items-center justify-between px-2">
            <h2 className="font-black">Trending</h2>
            <span className="rounded-full bg-lime-300/10 px-2 py-1 text-xs font-black text-lime-300">{dataSource === 'jupiter-live' ? 'LIVE' : 'DEMO'}</span>
          </div>
          <div className="space-y-2">
            {tokens.map((item) => (
              <Link
                key={item.symbol}
                href={`/trade/${item.symbol}`}
                className={clsx(
                  'flex items-center justify-between rounded-lg border p-3 transition',
                  item.symbol === token.symbol
                    ? 'border-lime-300/50 bg-lime-300/10'
                    : 'border-white/10 bg-black/20 hover:border-white/25 hover:bg-white/[0.06]'
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <TokenAvatar token={item} />
                  <div className="min-w-0">
                    <p className="truncate font-black">${item.symbol}</p>
                    <p className="truncate text-xs text-white/45">{item.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatCurrency(item.price)}</p>
                  <p className={clsx('text-xs font-black', item.change24h >= 0 ? 'text-lime-300' : 'text-red-300')}>
                    {formatPercent(item.change24h)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </aside>

        <section className="space-y-4">
          <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div className="flex items-center gap-4">
                <TokenAvatar token={token} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-3xl font-black">${token.symbol}</h1>
                    <span className="rounded-full border border-white/10 px-2 py-1 text-xs font-bold text-white/55">{token.name}</span>
                  </div>
                  <p className="mt-1 break-all text-xs text-white/45">{token.address}</p>
                  <p className="mt-2 text-xs font-bold text-lime-200/80">
                    {dataSource === 'jupiter-live' ? 'Live price via Jupiter Price API' : 'Using fallback demo data'} · {new Date(updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="text-4xl font-black">{formatCurrency(token.price)}</p>
                <p className={clsx('font-black', token.change24h >= 0 ? 'text-lime-300' : 'text-red-300')}>
                  {formatPercent(token.change24h)} 24h
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-4">
              {[
                ['Volume', formatCompact(token.volume24h)],
                ['Market cap', formatCompact(token.marketCap)],
                ['Liquidity', formatCompact(token.liquidity)],
                ['Holders', formatCompact(token.holders)]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-black/20 p-3">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">{label}</p>
                  <p className="mt-2 text-xl font-black">{value}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CandlestickChart className="text-lime-300" size={20} />
                <h2 className="font-black">Price chart</h2>
              </div>
              <button className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-black/30 px-3 py-2 text-xs font-bold text-white/70">
                15m <ChevronDown size={14} />
              </button>
            </div>
            <div className="h-[320px] overflow-hidden rounded-xl border border-lime-300/10 bg-[#071007]">
              <svg viewBox="0 0 900 320" className="h-full w-full" role="img" aria-label={`${token.symbol} price chart`}>
                {Array.from({ length: 11 }).map((_, index) => (
                  <line key={`h-${index}`} x1="0" x2="900" y1={index * 32} y2={index * 32} stroke="rgba(255,255,255,0.06)" />
                ))}
                {Array.from({ length: 13 }).map((_, index) => (
                  <line key={`v-${index}`} y1="0" y2="320" x1={index * 75} x2={index * 75} stroke="rgba(255,255,255,0.04)" />
                ))}
                <path d="M0 248 C76 204 112 230 165 182 C218 134 248 168 312 124 C374 82 421 142 489 101 C560 58 608 92 672 52 C748 4 805 74 900 30" fill="none" stroke={token.color} strokeWidth="7" />
                <path d="M0 248 C76 204 112 230 165 182 C218 134 248 168 312 124 C374 82 421 142 489 101 C560 58 608 92 672 52 C748 4 805 74 900 30 V320 H0 Z" fill={`${token.color}24`} />
              </svg>
            </div>
          </article>

          <div className="grid gap-4 xl:grid-cols-2">
            <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <h2 className="mb-3 font-black">Top holders</h2>
              <div className="space-y-2">
                {holders.map((holder) => (
                  <div key={holder.wallet} className="flex items-center justify-between rounded-lg border border-white/10 bg-black/20 p-3">
                    <div>
                      <p className="font-bold">{holder.wallet}</p>
                      <p className="text-xs text-white/45">{holder.share} supply</p>
                    </div>
                    <p className="font-black">{formatCurrency(holder.value, 0)}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <h2 className="mb-3 font-black">Live trades</h2>
              <div className="space-y-2">
                {trades.map((trade) => (
                  <div key={trade.id} className="grid grid-cols-[60px_1fr_auto] items-center gap-3 rounded-lg border border-white/10 bg-black/20 p-3 text-sm">
                    <span className={clsx('font-black uppercase', trade.side === 'buy' ? 'text-lime-300' : 'text-red-300')}>{trade.side}</span>
                    <div>
                      <p className="font-bold">{trade.wallet}</p>
                      <p className="text-xs text-white/45">{formatCompact(trade.amount)} {token.symbol} · {trade.age}</p>
                    </div>
                    <p className="font-black">{formatCurrency(trade.value, 0)}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-max">
          <article className="rounded-xl border border-lime-300/25 bg-lime-300/10 p-4 shadow-glow">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black">Buy / Sell</h2>
              <span className="rounded-full bg-black/40 px-2 py-1 text-xs font-black text-lime-200">Jupiter ready</span>
            </div>
            <div className="grid grid-cols-2 rounded-lg border border-white/10 bg-black/40 p-1">
              <button className="rounded-md bg-lime-300 px-3 py-2 text-sm font-black text-black">Buy</button>
              <button className="rounded-md px-3 py-2 text-sm font-black text-white/60">Sell</button>
            </div>
            <label className="mt-4 block text-xs font-black uppercase tracking-[0.18em] text-white/45">You pay</label>
            <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-3 py-3">
              <input className="w-full bg-transparent text-2xl font-black outline-none" defaultValue="1.00" />
              <span className="font-black text-white/60">SOL</span>
            </div>
            <label className="mt-4 block text-xs font-black uppercase tracking-[0.18em] text-white/45">You receive</label>
            <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-3 py-3">
              <input className="w-full bg-transparent text-2xl font-black outline-none" defaultValue={(165 / token.price).toFixed(0)} />
              <span className="font-black text-white/60">{token.symbol}</span>
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-lime-300 px-4 py-3 font-black text-black transition hover:bg-lime-200">
              Connect wallet to trade
              <ArrowUpRight size={17} />
            </button>
            <p className="mt-3 text-xs leading-5 text-white/50">
              Swap execution is structured for Jupiter. Add wallet/RPC keys to make this production-live.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2">
              <Wallet className="text-lime-300" size={20} />
              <h2 className="font-black">Your position</h2>
            </div>
            <div className="mt-4 rounded-lg border border-white/10 bg-black/20 p-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/40">Current holding</p>
              <p className="mt-2 text-3xl font-black">0 {token.symbol}</p>
              <p className="mt-1 text-sm text-white/50">Sign in with Privy to load wallet balances.</p>
            </div>
          </article>
        </aside>
      </section>
    </main>
  );
}
