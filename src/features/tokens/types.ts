export interface Token {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  category: 'New' | 'Final' | 'Migrated' | 'Other'
  liquidity: number
  addedAt: string
}
