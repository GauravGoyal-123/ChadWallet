import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('market data fetches live Jupiter prices without caching', async () => {
  const source = await readFile(new URL('../lib/market.ts', import.meta.url), 'utf8');

  assert.match(source, /https:\/\/api\.jup\.ag\/price\/v3\?ids=/);
  assert.match(source, /cache:\s*'no-store'/);
  assert.match(source, /usdPrice/);
  assert.match(source, /priceChange24h/);
});

test('home and trade pages load market tokens through the live data layer', async () => {
  const home = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
  const trade = await readFile(new URL('../app/trade/[symbol]/page.tsx', import.meta.url), 'utf8');

  assert.match(home, /getMarketTokens/);
  assert.match(trade, /getMarketTokens/);
  assert.doesNotMatch(home, /from '@\/lib\/tokens'/);
});
