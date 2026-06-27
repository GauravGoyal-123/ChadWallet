import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('Privy provider is configured for Google-only auth and Solana embedded wallets', async () => {
  const source = await readFile(new URL('../components/providers.tsx', import.meta.url), 'utf8');

  assert.match(source, /loginMethods:\s*\['google'\]/);
  assert.match(source, /Re-enable Apple/);
  assert.match(source, /walletChainType:\s*'solana-only'/);
  assert.match(source, /solana:\s*{\s*createOnLogin:\s*'users-without-wallets'\s*}/s);
  assert.doesNotMatch(source, /embeddedWallets:\s*{\s*createOnLogin:/);
});

test('auth button opens the Privy modal with Google while Apple is paused', async () => {
  const source = await readFile(new URL('../components/auth-button.tsx', import.meta.url), 'utf8');

  assert.match(source, /useLogin\(/);
  assert.match(source, /login\(\{\s*loginMethods:\s*\['google'\],\s*walletChainType:\s*'solana-only'\s*}\)/s);
  assert.match(source, /Apple is paused/);
  assert.match(source, /Sign in with Google/);
  assert.doesNotMatch(source, /Sign in with Apple \/ Google/);
  assert.doesNotMatch(source, /Continue with Apple/);
  assert.doesNotMatch(source, /Continue with Google/);
  assert.match(source, /onError/);
  assert.match(source, /Privy not configured/);
  assert.match(source, /disabled/);
});
