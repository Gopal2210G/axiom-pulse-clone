"use client"
import React, { useState, useEffect } from 'react'

interface Filters {
  maxAge: number | null
  minMarketCap: number | null
  minLiquidity: number | null
  top10Max?: number | null
  honeypot: boolean
  risk: 'low' | 'medium' | 'high'
}

interface Props {
  open: boolean
  onClose: () => void
  value: Filters
  onApply: (v: Filters) => void
}

export default function FiltersModal({ open, onClose, value, onApply }: Props) {
  const [local, setLocal] = useState<Filters>(value)
  const firstRef = React.useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (open) setLocal(value)
  }, [open])

  // lock background scroll while modal is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  // auto-focus first control and add Escape key handler
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => firstRef.current?.focus(), 10)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  if (!open) return null

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="filters-title" className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-[#0b0b0f] w-full max-w-lg m-4 rounded-xl border border-gray-800 shadow-2xl p-5 transform transition-all duration-200 opacity-100">
        <div className="flex items-center justify-between mb-4">
          <h3 id="filters-title" className="text-lg font-semibold">Filters</h3>
          <button onClick={onClose} className="text-sm text-gray-400" aria-label="Close filters">Close</button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pb-28">
          <div>
            <div className="text-sm text-gray-400 mb-2">Min / Max Liquidity</div>
            <input type="range" min={0} max={1000000} value={local.minLiquidity ?? 0} onChange={(e) => setLocal(prev => ({ ...prev, minLiquidity: Number(e.target.value) }))} className="w-full" />
            <div className="text-xs text-gray-400">Min Liquidity: {local.minLiquidity ?? 0}</div>
          </div>

          <div>
            <div className="text-sm text-gray-400 mb-2">Min Market Cap</div>
            <input type="range" min={0} max={100000000} value={local.minMarketCap ?? 0} onChange={(e) => setLocal(prev => ({ ...prev, minMarketCap: Number(e.target.value) }))} className="w-full" />
            <div className="text-xs text-gray-400">Min Market Cap: {local.minMarketCap ?? 0}</div>
          </div>

          <div>
            <div className="text-sm text-gray-400 mb-2">Top 10 Holders % (Max)</div>
            <input type="number" value={local.top10Max ?? ''} onChange={(e) => setLocal(prev => ({ ...prev, top10Max: e.target.value === '' ? null : Number(e.target.value) }))} className="w-full bg-gray-900 border border-gray-800 rounded px-2 py-1" />
            <div className="text-xs text-gray-400">Top 10 Max: {local.top10Max ?? '—'}</div>
          </div>

          <div>
            <div className="text-sm text-gray-400 mb-2">Max Age (minutes)</div>
            <input type="number" value={local.maxAge ?? ''} onChange={(e) => setLocal(prev => ({ ...prev, maxAge: e.target.value === '' ? null : Number(e.target.value) }))} className="w-full bg-gray-900 border border-gray-800 rounded px-2 py-1" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">Honeypot</div>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={local.honeypot} onChange={(e) => setLocal(prev => ({ ...prev, honeypot: e.target.checked }))} />
                <span className="text-sm">Exclude honeypots</span>
              </label>
            </div>

            <div>
              <div className="text-sm text-gray-400 mb-1">Risk Level</div>
              <select value={local.risk} onChange={(e) => setLocal(prev => ({ ...prev, risk: e.target.value as any }))} className="bg-gray-900 border border-gray-800 rounded px-2 py-1">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 p-4 border-t border-gray-800 bg-gradient-to-t from-[#0b0b0f]/80 backdrop-blur-sm rounded-b-xl">
          <div className="flex gap-3">
            <button onClick={() => setLocal({ maxAge: null, minMarketCap: null, minLiquidity: null, top10Max: null, honeypot: false, risk: 'low' })} className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded">Reset</button>
            <button onClick={() => { onApply(local); onClose(); }} className="flex-1 px-3 py-2 bg-emerald-600 rounded text-white">Apply</button>
          </div>
        </div>
      </div>
    </div>
  )
}
