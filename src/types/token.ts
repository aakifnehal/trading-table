export interface Token {
  id: string;
  name: string;
  symbol: string;
  description: string;
  imageUrl: string;
  createdAt: number; // timestamp
  marketCap: number;
  volume: number;
  transactions: number;
  holders: number;
  top10Holders: number;
  status: 'new' | 'final' | 'migrated';
  priceChange: number; // percentage
  liquidity: number;
  socials: {
    website?: string;
    twitter?: string;
    telegram?: string;
  };
  badges: string[]; // e.g., 'verified', 'locked'
  chain: 'sol' | 'eth'; // assuming SOL based on image
  address: string;
  stats: {
    holderCount: number;
    smartMoneyCount: number;
    challenge: { completed: number; total: number };
    devHolding: number;
    insiderHolding: number;
    insiderTime?: string;
    sniperScore: number;
    ghostScore: number;
    cubeScore: number;
  };
}

export type TokenColumnType = 'new' | 'final' | 'migrated';
