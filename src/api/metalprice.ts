import { MetalData, MetalSymbol } from '../types';

const API_BASE = 'https://api.metalpriceapi.com/v1';

// 🔹 Map frontend symbols → API symbols
const symbolMap: Record<MetalSymbol, string> = {
  gold: 'XAU',
  silver: 'XAG',
  platinum: 'XPT',
  palladium: 'XPD',
};

// Helper to fetch historical price for a specific date
async function fetchMetalOnDate(symbolPair: string, date: string): Promise<number> {
  const resp = await fetch(
    `${API_BASE}/${date}?api_key=${process.env.EXPO_PUBLIC_METALPRICE_API_KEY}&base=USD&currencies=${symbolPair}`
  );
  const json = await resp.json();
  if (!resp.ok || !json.success) {
    throw new Error(`Failed to fetch for ${date}`);
  }
  const rate = json.rates?.[symbolPair];
  if (!rate) throw new Error(`No rate on ${date}`);
  return 1 / rate; // invert so it's "price in USD per 1 oz"
}

// 🔹 Latest price
export async function fetchLatestMetal(symbol: MetalSymbol): Promise<MetalData> {
  const sym = symbolMap[symbol];
  const resp = await fetch(
    `${API_BASE}/latest?api_key=${process.env.EXPO_PUBLIC_METALPRICE_API_KEY}&base=USD&currencies=${sym}`
  );
  const json = await resp.json();

  if (!resp.ok || !json.success) {
    throw new Error('Failed to fetch latest metal price');
  }

  const rate = json.rates?.[sym];
  if (!rate) throw new Error('No latest rate found');

  return {
    symbol,
    priceUSD: 1 / rate, // invert like history
    timestamp: json.timestamp,
    change: null, // not provided by API free plan
    changePct: null,
  };
}

// 🔹 7-day history
// 🔹 7-day history (ending yesterday)
export async function fetchMetalHistory(symbol: MetalSymbol): Promise<{ x: string; y: number }[]> {
  const sym = symbolMap[symbol];

  const dates: string[] = [];
  const history: { x: string; y: number }[] = [];

  for (let i = 7; i >= 1; i--) { // 👈 start 7 days ago, end at yesterday
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    dates.push(dateStr);
  }

  for (const dStr of dates) {
    try {
      const price = await fetchMetalOnDate(sym, dStr);
      history.push({ x: dStr.slice(5), y: price }); // MM-DD format
    } catch (err) {
      console.warn(`Skipping ${dStr}:`, err);
    }
  }

  return history;
}
