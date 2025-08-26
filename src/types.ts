// types.ts

export type MetalSymbol = 'gold' | 'silver' | 'platinum' | 'palladium';

export type Metal = {
  symbol: MetalSymbol;
  name: string;
};

export type MetalData = {
  symbol: MetalSymbol;
  priceUSD: number | null;   // ✅ price in USD per oz
  change: number | null;     // ✅ absolute change
  changePct: number | null;  // ✅ percentage change
  timestamp: number | null;  // ✅ UNIX timestamp (seconds)
};

export const METALS: Metal[] = [
  { symbol: 'gold', name: 'Gold' },
  { symbol: 'silver', name: 'Silver' },
  { symbol: 'platinum', name: 'Platinum' },
  { symbol: 'palladium', name: 'Palladium' },
];
