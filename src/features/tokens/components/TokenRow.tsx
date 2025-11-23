"use client"
import React, { useMemo, useState, useRef, useEffect } from 'react'
import { Token } from '../types'
import Tooltip from './Tooltip'
import Modal from './Modal'
import clsx from 'clsx'
import { colorFromString } from '@/shared/utils'

export default function TokenRow({ token }: { token: Token }) {
  const [open, setOpen] = useState(false)
  const [watchlisted, setWatchlisted] = useState(false)
  const [flashClass, setFlashClass] = useState('')
  const prevPriceRef = useRef<number | null>(null)

  const priceClass = useMemo(() => {
    return token.change24h >= 0 ? 'text-gain' : 'text-loss'
  }, [token.change24h])

  const avatarStyle = useMemo(() => ({ background: colorFromString(token.name) }), [token.name])

  useEffect(() => {
    const prev = prevPriceRef.current
    if (prev == null) {
      prevPriceRef.current = token.price
      return
    }
    if (token.price > prev) setFlashClass('text-gain animate-flash')
    else if (token.price < prev) setFlashClass('text-loss animate-flash')
    const t = setTimeout(() => setFlashClass(''), 900)
    prevPriceRef.current = token.price
    return () => clearTimeout(t)
  }, [token.price])

  return (
    <>
      <tr
        className="group border-b bg-transparent hover:bg-[#1B1E27] cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <td className="px-3 py-4 text-sm font-medium w-36">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full shadow-sm ring-1 ring-gray-700 flex items-center justify-center text-xs font-bold" style={avatarStyle}>
                {token.symbol.slice(0, 2)}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{token.symbol}</span>
                <span className="text-xs text-gray-400">{token.name}</span>
              </div>
            </div>
          </div>
        </td>
        <td className="px-3 py-4 text-sm w-28">
          <span className={clsx('font-semibold transition-colors duration-500', flashClass || priceClass)}>${token.price.toFixed(6)}</span>
        </td>
        <td className="px-3 py-4 text-sm w-20">
          <Tooltip label={`${token.change24h}% (24h)`}>
            <span className="cursor-help">{token.change24h.toFixed(2)}%</span>
          </Tooltip>
        </td>
        <td className="px-3 py-4 text-sm w-28">${(token.liquidity / 1000).toLocaleString()}k</td>
        <td className="px-3 py-4 text-sm w-24">
          <span className="inline-block rounded px-2 py-0.5 text-xs bg-neutral-800 text-gray-300">{token.category}</span>
        </td>
        <td className="px-3 py-4 text-sm text-right w-20">
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setWatchlisted((s) => !s)
              }}
              aria-label="Watchlist"
              className="p-1 rounded hover:bg-neutral-800"
            >
              {watchlisted ? '★' : '☆'}
            </button>
          </div>
        </td>
      </tr>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="text-lg font-semibold mb-2">{token.name} — {token.symbol}</h3>
        <p className="text-sm text-neutral-700 mb-4">Price: <strong>${token.price.toFixed(6)}</strong></p>
        <p className="text-sm text-neutral-700">Liquidity: ${token.liquidity.toLocaleString()}</p>
        <div className="mt-4 text-right">
          <button className="rounded bg-blue-600 px-3 py-1 text-white" onClick={() => setOpen(false)}>Close</button>
        </div>
      </Modal>
    </>
  )
}
