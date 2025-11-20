import { Token } from '@/types/token';

const NAMES = ['DARKSHRINE', 'GEMINI3', 'urus', 'Ant', 'POP', 'Own', 'SNIPE', 'MTXMAX', 'chimp', '$SORANA', 'Raccoon', 'POVERTY', 'wifgiving', 'SORA', 'NVDAx', 'CHOOSE', 'Tesla AI', 'CONK', 'XRP'];
const DESCRIPTIONS = ['1st Coin of the Dark Shrine', 'GEMINI 3.0', 'urus dont drive a urus LMAOOO', 'Ant', '6Chicken9', 'You Own This Coin', 'I hate snipers', 'Multi-Tx Max', 'chimp', 'SkywalkerTrumpSOLMeowCat69Saga', 'Cult of Raccoon', 'SOLVE POVERTY', 'wifgiving', 'Sora', 'NVIDIA xStock', 'Choose Your Dev', 'Tesla AI', 'CONK', 'XRP'];

const ICONS = [
  'ab01.webp', 'ab02.svg', 'ab03.webp', 'ab04.webp', 'ab05.webp', 
  'ab06.webp', 'ab07.webp', 'ab08.webp', 'ab09.webp', 'ab1 (1).webp', 
  'ab1 (2).webp', 'ab1 (3).webp', 'ab1.svg', 'ab1.webp', 'ab10.webp', 
  'ab11.webp', 'ab12.webp', 'ab13.webp', 'ab14.webp', 'ab15.webp', 
  'ab16.webp', 'ab17.webp', 'ab18.webp', 'ab19.webp'
];

export const generateToken = (id: string, status: 'new' | 'final' | 'migrated'): Token => {
  const nameIndex = Math.floor(Math.random() * NAMES.length);
  const iconIndex = Math.floor(Math.random() * ICONS.length);
  
  return {
    id,
    name: NAMES[nameIndex],
    symbol: NAMES[nameIndex],
    description: DESCRIPTIONS[nameIndex],
    imageUrl: `/icons/${ICONS[iconIndex]}`,
    createdAt: Date.now() - Math.floor(Math.random() * 100000),
    marketCap: Math.random() * 100000,
    volume: Math.random() * 50000,
    transactions: Math.floor(Math.random() * 500),
    holders: Math.floor(Math.random() * 200),
    top10Holders: Math.floor(Math.random() * 10),
    status,
    priceChange: (Math.random() * 200) - 50, // -50% to +150%
    liquidity: Math.random() * 10000,
    socials: {
      website: 'https://example.com',
      twitter: 'https://twitter.com',
      telegram: 'https://t.me',
    },
    badges: Math.random() > 0.5 ? ['locked'] : [],
    chain: 'sol',
    address: Array(44).fill(0).map(() => Math.random().toString(36)[2]).join(''),
    stats: {
      holderCount: Math.floor(Math.random() * 300),
      smartMoneyCount: Math.floor(Math.random() * 5),
      challenge: { 
        completed: Math.floor(Math.random() * 2), 
        total: Math.random() > 0.5 ? 1 : 64 
      },
      devHolding: Math.floor(Math.random() * 100),
      insiderHolding: Math.floor(Math.random() * 100),
      insiderTime: Math.random() > 0.7 ? ['1h', '33s', '6mo', '1m'][Math.floor(Math.random() * 4)] : undefined,
      sniperScore: Math.floor(Math.random() * 100),
      ghostScore: Math.floor(Math.random() * 10),
      cubeScore: Math.floor(Math.random() * 100),
    }
  };
};

export const generateInitialTokens = (): Token[] => {
  const tokens: Token[] = [];
  for (let i = 0; i < 10; i++) tokens.push(generateToken(`new-${i}`, 'new'));
  for (let i = 0; i < 10; i++) tokens.push(generateToken(`final-${i}`, 'final'));
  for (let i = 0; i < 10; i++) tokens.push(generateToken(`migrated-${i}`, 'migrated'));
  return tokens;
};
