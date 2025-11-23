"use client"
import { useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Token } from '../types'
import { useDispatch } from 'react-redux'
import { setTokens, updateTokenPrice } from '../store'

// Mock fetch initial data
async function fetchTokens(): Promise<Token[]> {
  await new Promise((r) => setTimeout(r, 900))
  return Array.from({ length: 12 }).map((_, i) => ({
    id: `token-${i}`,
    symbol: `TKN${i}`,
    name: `Token ${i}`,
    price: Number((Math.random() * 10).toFixed(4)),
    change24h: Number(((Math.random() - 0.5) * 20).toFixed(2)),
    category: i % 3 === 0 ? 'New' : i % 3 === 1 ? 'Final' : 'Migrated',
    liquidity: Math.round(Math.random() * 1000000),
    addedAt: new Date(Date.now() - i * 1000 * 60 * 60).toISOString()
  }))
}

export function useTokenData(): { isLoading: boolean; isError: boolean } {
  const dispatch = useDispatch()
  const { data, isLoading, isError } = useQuery<Token[]>({
    queryKey: ['tokens'],
    queryFn: fetchTokens,
    staleTime: 1000 * 30
  })

  // Use numeric ID for browser setInterval (avoids NodeJS Timeout type issues)
  const wsRef = useRef<number | null>(null)

  useEffect(() => {
    if (data) dispatch(setTokens(data))
  }, [data, dispatch])

  // Mock websocket that emits price updates
  useEffect(() => {
    if (!data) return
    wsRef.current = window.setInterval(() => {
      const idx = Math.floor(Math.random() * data.length)
      const token = data[idx]
      const delta = (Math.random() - 0.5) * 0.02 * token.price
      const newPrice = Number(Math.max(0.0001, token.price + delta).toFixed(6))
      dispatch(updateTokenPrice({ id: token.id, price: newPrice }))
    }, 1200)

    return () => {
      if (wsRef.current !== null) {
        clearInterval(wsRef.current)
        wsRef.current = null
      }
    }
  }, [data, dispatch])

  return { isLoading: Boolean(isLoading), isError: Boolean(isError) }
}
