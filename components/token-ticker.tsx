import Link from 'next/link';
import clsx from 'clsx';
import type { Token } from '@/lib/tokens';
import { formatCurrency, formatPercent } from '@/lib/format';

export function TokenTicker({ reverse = false, tokens }: { reverse?: boolean; tokens: Token[] }) {
  const tickerTokens = [...tokens, ...tokens];

  return (
    <div className="overflow-hidden border-y border-lime-300/20 bg-black/70 py-3 backdrop-blur">
      <div className={clsx('flex w-max gap-3', reverse ? 'animate-ticker-right' : 'animate-ticker-left')}>
        {tickerTokens.map((token, index) => (
          <Link
            key={`${token.symbol}-${index}`}
            href={`/trade/${token.symbol}`}
            prefetch={false}
            className="group flex min-w-max items-center gap-3 rounded-md border border-white/10 bg-white/[0.06] px-4 py-2 transition hover:border-lime-300/60 hover:bg-lime-300 hover:text-black"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-black text-black"
              style={{ backgroundColor: token.color }}
            >
              {token.icon}
            </span>
            <span className="font-black">${token.symbol}</span>
            <span className="text-sm text-white/65 group-hover:text-black/70">{formatCurrency(token.price)}</span>
            <span className={clsx('text-sm font-bold', token.change24h >= 0 ? 'text-lime-300 group-hover:text-black' : 'text-red-300 group-hover:text-black')}>
              {formatPercent(token.change24h)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
