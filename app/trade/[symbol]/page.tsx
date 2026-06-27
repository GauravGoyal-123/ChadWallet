import { TradingDashboard } from '@/components/trading-dashboard';
import { getMarketTokens, getTokenFromSnapshot } from '@/lib/market';
import { tokens } from '@/lib/tokens';

export function generateStaticParams() {
  return tokens.map((token) => ({
    symbol: token.symbol
  }));
}

export default async function TradePage({ params }: { params: Promise<{ symbol: string }> }) {
  const { symbol } = await params;
  const snapshot = await getMarketTokens();
  const token = getTokenFromSnapshot(symbol, snapshot.tokens);

  return <TradingDashboard token={token} tokens={snapshot.tokens} dataSource={snapshot.source} updatedAt={snapshot.updatedAt} />;
}
