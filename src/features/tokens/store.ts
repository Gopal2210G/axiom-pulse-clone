import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Token } from './types'

type TokensState = {
  items: Token[]
}

const initialState: TokensState = { items: [] }

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
      state.items = action.payload
    },
    updateTokenPrice(state, action: PayloadAction<{ id: string; price: number }>) {
      const t = state.items.find((x) => x.id === action.payload.id)
      if (t) t.price = action.payload.price
    }
  }
})

export const { setTokens, updateTokenPrice } = tokensSlice.actions

// UI slice for global controls (search, filters, settings)
type FiltersState = {
  maxAge: number | null
  top10Max: number | null
  minLiquidity: number | null
  minMarketCap: number | null
  honeypot: boolean
  risk: 'low' | 'medium' | 'high'
}

type UIState = {
  searchQuery: string
  filters: FiltersState
  protocols: string[]
  theme: 'dark' | 'light'
}

const initialUIState: UIState = {
  searchQuery: '',
  filters: { maxAge: null, top10Max: null, minLiquidity: null, minMarketCap: null, honeypot: false, risk: 'low' }
  ,protocols: [],
  theme: 'dark'
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: initialUIState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
    setFilters(state, action: PayloadAction<FiltersState>) {
      state.filters = action.payload
    },
    resetFilters(state) {
      state.filters = { maxAge: null, top10Max: null, minLiquidity: null, minMarketCap: null, honeypot: false, risk: 'low' }
    },
    setProtocols(state, action: PayloadAction<string[]>) {
      state.protocols = action.payload
    },
    setTheme(state, action: PayloadAction<'dark' | 'light'>) {
      state.theme = action.payload
    }
  }
})

export const { setSearchQuery, setFilters, resetFilters, setProtocols, setTheme } = uiSlice.actions

export const store = configureStore({ reducer: { tokens: tokensSlice.reducer, ui: uiSlice.reducer } })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
