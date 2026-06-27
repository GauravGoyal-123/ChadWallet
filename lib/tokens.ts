export type Token = {
  symbol: string;
  name: string;
  address: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holders: number;
  icon: string;
  color: string;
};

export type Trade = {
  id: string;
  side: 'buy' | 'sell';
  wallet: string;
  amount: number;
  value: number;
  age: string;
};

export const tokens: Token[] = [
  {
    symbol: 'CHAD',
    name: 'ChadWallet',
    address: 'Chad111111111111111111111111111111111111111',
    price: 0.004231,
    change24h: 48.72,
    volume24h: 18400000,
    marketCap: 68200000,
    liquidity: 4200000,
    holders: 38420,
    icon: 'CW',
    color: '#46ff85'
  },
  {
    symbol: 'WIF',
    name: 'dogwifhat',
    address: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzL9E92sQXpump',
    price: 1.94,
    change24h: 12.38,
    volume24h: 96200000,
    marketCap: 1940000000,
    liquidity: 38200000,
    holders: 142800,
    icon: 'WF',
    color: '#facc15'
  },
  {
    symbol: 'BONK',
    name: 'Bonk',
    address: 'DezXAZ8z7PnrnRJjz3RJmN5xQqW5pQ7VFZwP4aPb263',
    price: 0.000024,
    change24h: 6.84,
    volume24h: 118000000,
    marketCap: 1810000000,
    liquidity: 44500000,
    holders: 938000,
    icon: 'BK',
    color: '#ff7a1a'
  },
  {
    symbol: 'JUP',
    name: 'Jupiter',
    address: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    price: 0.91,
    change24h: -2.15,
    volume24h: 74100000,
    marketCap: 1230000000,
    liquidity: 26100000,
    holders: 416000,
    icon: 'JP',
    color: '#fb7185'
  },
  {
    symbol: 'PYTH',
    name: 'Pyth Network',
    address: 'HZ1JovNiVvGrGNiiYvEozEVgWL1Xn5i7bWH6kYf7v4m',
    price: 0.37,
    change24h: 9.44,
    volume24h: 42900000,
    marketCap: 1350000000,
    liquidity: 18800000,
    holders: 214500,
    icon: 'PY',
    color: '#a78bfa'
  },
  {
    symbol: 'RAY',
    name: 'Raydium',
    address: '4k3Dyjzvzp8eZzYvUbiG5wGrgX7MZJvB1jJLGxQk4H8',
    price: 2.73,
    change24h: 18.03,
    volume24h: 58300000,
    marketCap: 716000000,
    liquidity: 31200000,
    holders: 197400,
    icon: 'RY',
    color: '#38bdf8'
  }
];

export const trades: Trade[] = [
  { id: '1', side: 'buy', wallet: '9xQe...2KpL', amount: 482000, value: 2039, age: '4s' },
  { id: '2', side: 'sell', wallet: 'Fv3M...91qA', amount: 95000, value: 402, age: '11s' },
  { id: '3', side: 'buy', wallet: 'A2nP...8zRt', amount: 1220000, value: 5162, age: '18s' },
  { id: '4', side: 'buy', wallet: 'Hk7V...6mNs', amount: 318000, value: 1345, age: '23s' },
  { id: '5', side: 'sell', wallet: '4GDy...p7Uc', amount: 171000, value: 723, age: '31s' }
];

export function getToken(symbol: string) {
  return tokens.find((token) => token.symbol.toLowerCase() === symbol.toLowerCase()) ?? tokens[0];
}

export function getTickerTokens() {
  return [...tokens, ...tokens];
}
