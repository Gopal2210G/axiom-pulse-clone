import { useState } from 'react'

export type SortKey = 'symbol' | 'price' | 'change24h' | 'liquidity' | 'addedAt'

export default function useSort<T>() {
  const [key, setKey] = useState<SortKey>('symbol')
  const [dir, setDir] = useState<'asc' | 'desc'>('desc')

  function toggle(k: SortKey) {
    if (k === key) setDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setKey(k)
      setDir('desc')
    }
  }

  return { key, dir, toggle }
}
