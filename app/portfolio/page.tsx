"use client"
import React from 'react'
import dynamic from 'next/dynamic'
import usePortfolioData from '@/hooks/usePortfolioData'

const PortfolioStats = dynamic(() => import('@/components/PortfolioStats'), { ssr: false })
const PortfolioTable = dynamic(() => import('@/components/PortfolioTable'), { ssr: false })

export default function PortfolioPage() {
  const { holdings, summary, prevPrices } = usePortfolioData()

  return (
    <main className="min-h-screen w-full bg-[#0a0a0f] text-white p-6 app-container">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#C084FC] to-[#E879F9]">Portfolio Overview</h1>
          <p className="text-sm text-gray-400">Live portfolio tracking</p>
        </header>

        {/* Chart placeholder */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="text-sm text-gray-400 mb-2">Portfolio Value Trend</div>
          <div className="w-full h-40 rounded bg-gradient-to-r from-gray-800 to-gray-900 flex items-center justify-center text-gray-500">Chart Coming Soon</div>
        </div>

        <PortfolioStats summary={summary} />

        <PortfolioTable holdings={holdings} prevPricesRef={prevPrices} />
      </div>
    </main>
  )
}
