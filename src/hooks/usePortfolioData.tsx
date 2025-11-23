"use client"
import { useEffect, useMemo, useState, useRef } from 'react'
import { Holding, PortfolioSummary } from '@/types/portfolio'

function seedHoldings(): Holding[] {
  const names = ['Solana', 'Pepe', 'Bonk', 'Wojak', 'Shib', 'Meme']
  return names.map((n, i) => {
    const price = Number((Math.random() * (i === 0 ? 20 : 5) + (i === 0 ? 10 : 0)).toFixed(4))
    return {
      id: `h-${i}`,
      name: n,
      symbol: n.substring(0, 3).toUpperCase(),
      price,
      priceChange24h: Number(((Math.random() - 0.5) * 10).toFixed(2)),
      holdings: Number((Math.random() * (i === 0 ? 5 : 1000)).toFixed(4))
    }
  })
}

export default function usePortfolioData() {
  const [holdings, setHoldings] = useState<Holding[]>(() => seedHoldings())
  const prevPrices = useRef<Record<string, number>>({})

  // compute summary
  const summary: PortfolioSummary = useMemo(() => {
    const totalBalance = holdings.reduce((s, h) => s + h.price * h.holdings, 0)
    const totalTokens = holdings.length
    const pnl24h = holdings.reduce((s, h) => s + (h.priceChange24h / 100) * (h.price * h.holdings), 0)
    const activeWallets = Math.max(1, Math.floor(Math.random() * 5) + 1)
    return { totalBalance, totalTokens, pnl24h, activeWallets }
  }, [holdings])

  // simulate websocket price updates
  useEffect(() => {
    const id = setInterval(() => {
      setHoldings(prev => prev.map(h => {
        prevPrices.current[h.id] = prevPrices.current[h.id] ?? h.price
        // small random walk
        const changeFactor = 1 + (Math.random() - 0.5) * 0.02
        const newPrice = Number((h.price * changeFactor).toFixed(6))
        const priceChange24h = Number(((Math.random() - 0.5) * 8).toFixed(2))
        return { ...h, price: newPrice, priceChange24h }
      }))
    }, 2500)
    return () => clearInterval(id)
  }, [])

  return { holdings, setHoldings, summary, prevPrices }
}
