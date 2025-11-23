"use client"
import React from 'react'
import { PortfolioSummary } from '@/types/portfolio'

export default function PortfolioStats({ summary }: { summary: PortfolioSummary }) {
  return (
    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="rounded-xl bg-[#0D1016] border border-gray-700 shadow-lg p-4 backdrop-blur">
        <div className="text-sm text-gray-400">Total Balance</div>
        <div className="text-2xl font-bold">${summary.totalBalance.toFixed(2)}</div>
      </div>
      <div className="rounded-xl bg-[#0D1016] border border-gray-700 shadow-lg p-4 backdrop-blur">
        <div className="text-sm text-gray-400">Total Tokens</div>
        <div className="text-2xl font-bold">{summary.totalTokens}</div>
      </div>
      <div className="rounded-xl bg-[#0D1016] border border-gray-700 shadow-lg p-4 backdrop-blur">
        <div className="text-sm text-gray-400">PnL (24h)</div>
        <div className={`text-2xl font-bold ${summary.pnl24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>{summary.pnl24h >= 0 ? '+' : ''}{summary.pnl24h.toFixed(2)}%</div>
      </div>
      <div className="rounded-xl bg-[#0D1016] border border-gray-700 shadow-lg p-4 backdrop-blur">
        <div className="text-sm text-gray-400">Active Wallets</div>
        <div className="text-2xl font-bold">{summary.activeWallets}</div>
      </div>
    </div>
  )
}
