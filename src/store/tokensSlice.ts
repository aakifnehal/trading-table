import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Token } from '@/types/token';

interface TokensState {
  items: Token[];
  loading: boolean;
  error: string | null;
}

const initialState: TokensState = {
  items: [],
  loading: false,
  error: null,
};

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
      state.items = action.payload;
    },
    updateToken(state, action: PayloadAction<Partial<Token> & { id: string }>) {
      const index = state.items.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    addToken(state, action: PayloadAction<Token>) {
      state.items.unshift(action.payload);
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setTokens, updateToken, addToken, setLoading, setError } = tokensSlice.actions;
export default tokensSlice.reducer;
