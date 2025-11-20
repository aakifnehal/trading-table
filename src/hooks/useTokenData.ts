import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, store } from '@/store';
import { setTokens, updateToken } from '@/store/tokensSlice';
import { generateInitialTokens } from '@/lib/mockData';
import { Token } from '@/types/token';

export function useTokenData() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state: RootState) => state.tokens);

  useEffect(() => {
    // Initial load
    const initialTokens = generateInitialTokens();
    dispatch(setTokens(initialTokens));

    // Mock WebSocket updates
    const interval = setInterval(() => {
      const currentItems = store.getState().tokens.items;
      if (currentItems.length === 0) return;

      // Update multiple tokens at once for more activity
      const numberOfUpdates = 5;
      
      for (let i = 0; i < numberOfUpdates; i++) {
        const randomTokenIndex = Math.floor(Math.random() * currentItems.length);
        const tokenToUpdate = currentItems[randomTokenIndex];
        
        if (tokenToUpdate) {
          // Vary Market Cap significantly to cause ranking changes
          const mcChange = (Math.random() * 0.4 - 0.2); // +/- 20% change
          const newMarketCap = Math.max(100, tokenToUpdate.marketCap * (1 + mcChange));
          
          // Vary Transactions
          const txIncrease = Math.floor(Math.random() * 10);
          
          dispatch(updateToken({
            id: tokenToUpdate.id,
            marketCap: newMarketCap,
            priceChange: tokenToUpdate.priceChange + (Math.random() * 10 - 5),
            transactions: tokenToUpdate.transactions + txIncrease,
          }));
        }
      }
    }, 800);

    return () => clearInterval(interval);
  }, [dispatch]);

  const sortTokens = (tokens: Token[]) => {
    return [...tokens].sort((a, b) => b.marketCap - a.marketCap);
  };

  return {
    newPairs: sortTokens(items.filter(t => t.status === 'new')),
    finalStretch: sortTokens(items.filter(t => t.status === 'final')),
    migrated: sortTokens(items.filter(t => t.status === 'migrated')),
    loading,
    error,
  };
}
