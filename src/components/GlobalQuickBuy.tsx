"use client"
import React, { useState } from 'react'

interface Props {
  quantity: number | ''
  onQuantityChange: (q: number | '') => void
  onQuickBuyAll: (quantity: number) => void
}

export default function GlobalQuickBuy({ quantity, onQuantityChange, onQuickBuyAll }: Props) {
  const handleBuy = () => {
    const q = Number(quantity) || 0
    onQuickBuyAll(q)
  }

  return (
    <div className="flex items-center gap-3">
      <label className="sr-only">Quantity</label>
      <input
        type="number"
        min={0}
        value={quantity as any}
        onChange={(e) => onQuantityChange(e.target.value === '' ? '' : Number(e.target.value))}
        className="w-24 pl-3 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-transform transform-gpu hover:scale-[1.02] active:scale-95"
        aria-label="Quick buy quantity"
      />
      <button
        onClick={handleBuy}
        className="btn-buy px-3 py-2 text-sm font-semibold transition-transform transform-gpu hover:scale-105 active:scale-95"
        aria-label="Quick Buy All"
      >
        Quick Buy
      </button>
    </div>
  )
}
