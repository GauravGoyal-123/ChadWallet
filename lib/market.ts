import { tokens as fallbackTokens, trades, type Token } from '@/lib/tokens';

type JupiterPrice = {
  usdPrice?: number;
  priceChange24h?: number;
  liquidity?: number;
  blockId?: number;
};

export type MarketSnapshot = {
  tokens: Token[];
  source: 'jupiter-live' | 'fallback';
  updatedAt: string;
  blockId?: number;
};

const JUPITER_PRICE_URL = 'https://api.jup.ag/price/v3?ids=';

export async function getMarketTokens(): Promise<MarketSnapshot> {
  const addresses = fallbackTokens.map((token) => token.address).join(',');

  try {
    const response = await fetch(`${JUPITER_PRICE_URL}${addresses}`, {
      cache: 'no-store',
      headers: process.env.JUPITER_API_KEY ? { 'x-api-key': process.env.JUPITER_API_KEY } : undefined
    });

    if (!response.ok) {
      throw new Error(`Jupiter price request failed with ${response.status}`);
    }

    const prices = (await response.json()) as Record<string, JupiterPrice>;
    const tokens = fallbackTokens.map((token) => {
      const live = prices[token.address];

      if (!live?.usdPrice) {
        return token;
      }

      return {
        ...token,
        price: live.usdPrice,
        change24h: live.priceChange24h ?? token.change24h,
        liquidity: live.liquidity ?? token.liquidity
      };
    });

    return {
      tokens,
      source: 'jupiter-live',
      updatedAt: new Date().toISOString(),
      blockId: Object.values(prices).find((price) => price.blockId)?.blockId
    };
  } catch {
    return {
      tokens: fallbackTokens,
      source: 'fallback',
      updatedAt: new Date().toISOString()
    };
  }
}

export function getTokenFromSnapshot(symbol: string, tokens: Token[]) {
  return tokens.find((token) => token.symbol.toLowerCase() === symbol.toLowerCase()) ?? tokens[0];
}

export { trades };
