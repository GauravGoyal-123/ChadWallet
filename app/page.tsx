import { LandingHero } from '@/components/landing-hero';
import { TokenTicker } from '@/components/token-ticker';
import { getMarketTokens } from '@/lib/market';

export default async function HomePage() {
  const snapshot = await getMarketTokens();

  return (
    <>
      <TokenTicker tokens={snapshot.tokens} />
      <LandingHero tokens={snapshot.tokens} dataSource={snapshot.source} updatedAt={snapshot.updatedAt} />
      <TokenTicker reverse tokens={snapshot.tokens} />
    </>
  );
}
