export type Holding = {
  id: string
  name: string
  symbol: string
  price: number
  priceChange24h: number
  holdings: number
}

export type PortfolioSummary = {
  totalBalance: number
  totalTokens: number
  pnl24h: number
  activeWallets: number
}
