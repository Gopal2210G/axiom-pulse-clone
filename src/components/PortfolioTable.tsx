"use client"
import React, { useMemo, useState, useEffect } from 'react'
import { Holding } from '@/types/portfolio'
import { ChevronDown, ChevronUp } from 'lucide-react'

type Props = {
  holdings: Holding[]
  prevPricesRef: React.MutableRefObject<Record<string, number>>
}

export default function PortfolioTable({ holdings, prevPricesRef }: Props) {
  const [sortKey, setSortKey] = useState<string>('')
  const [desc, setDesc] = useState<boolean>(false)

  const sorted = useMemo(() => {
    if (!sortKey) return holdings
    return [...holdings].sort((a: any, b: any) => {
      const A = a[sortKey]
      const B = b[sortKey]
      if (A === B) return 0
      if (desc) return A < B ? 1 : -1
      return A > B ? 1 : -1
    })
  }, [holdings, sortKey, desc])

  const handleSort = (key: string) => {
    if (sortKey === key) setDesc(!desc)
    else { setSortKey(key); setDesc(false) }
  }

  return (
    <div className="mt-6 bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 sticky top-0 z-10">
            <tr>
              {[
                { k: 'token', l: 'Token' },
                { k: 'price', l: 'Price' },
                { k: 'change', l: '24h %' },
                { k: 'holdings', l: 'Holdings' },
                { k: 'value', l: 'Value ($)' },
                { k: 'pnl', l: 'PnL %' },
                { k: 'action', l: 'Action' }
              ].map(h => (
                <th key={h.k} className="py-4 px-4 text-left text-sm font-semibold text-gray-300 cursor-pointer" onClick={() => h.k !== 'action' && handleSort(h.k)}>
                  <div className="flex items-center gap-2">
                    <span>{h.l}</span>
                    {sortKey === h.k ? (desc ? <ChevronDown className="w-4 h-4 text-blue-400" /> : <ChevronUp className="w-4 h-4 text-blue-400" />) : <ChevronDown className="w-4 h-4 text-gray-500 opacity-50" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(h => {
              const value = h.price * h.holdings
              const prev = prevPricesRef.current[h.id] ?? h.price
              const flashClass = h.price > prev ? 'price-up' : h.price < prev ? 'price-down' : ''
              return (
                <tr key={h.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-all duration-150">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold">{h.symbol.substring(0,2)}</div>
                      <div>
                        <div className="text-sm font-semibold">{h.name} <span className="text-xs text-gray-400">{h.symbol}</span></div>
                      </div>
                    </div>
                  </td>
                  <td className={`py-3 px-4 font-mono ${flashClass}`}>${h.price.toFixed(6)}</td>
                  <td className={`py-3 px-4 ${h.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>{h.priceChange24h >=0 ? '+' : ''}{h.priceChange24h.toFixed(2)}%</td>
                  <td className="py-3 px-4">{h.holdings.toLocaleString()}</td>
                  <td className="py-3 px-4">${value.toFixed(2)}</td>
                  <td className={`py-3 px-4 ${value >= 0 ? 'text-green-400' : 'text-red-400'}`}>{((value - h.holdings * (h.price/(1+(h.priceChange24h/100))))/ (h.holdings * (h.price/(1+(h.priceChange24h/100)))) * 100).toFixed(2)}%</td>
                  <td className="py-3 px-4">
                    <button className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-md text-sm font-semibold">Trade</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
