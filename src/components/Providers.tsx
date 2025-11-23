"use client"
import React from 'react'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store } from '@/features/tokens/store'

const queryClient = new QueryClient()

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <div className="w-full">
          <nav className="w-full border-b border-gray-800 bg-[#07070a]/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-6">
                  <div className="text-lg font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#C084FC] to-[#E879F9]">Pulse</div>
                  <div className="hidden md:flex items-center gap-4 text-sm text-gray-300">
                    <a className="hover:text-white" href="#">Discover</a>
                    <a className="hover:text-white" href="/pulse">Pulse</a>
                    <a className="hover:text-white" href="#">Trackers</a>
                    <a className="hover:text-white" href="#">Perpetuals</a>
                    <a className="hover:text-white" href="#">Yield</a>
                    <a className="hover:text-white" href="#">Vision</a>
                    <a className="hover:text-white" href="#">Portfolio</a>
                    <a className="hover:text-white" href="#">Rewards</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden sm:block">
                    <input
                      aria-label="Search tokens"
                      placeholder="Search by token or CA..."
                      className="w-64 pl-3 pr-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="text-gray-400">/</div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 border border-gray-800 rounded"> 
                      <div className="text-xs text-gray-400">Solana</div>
                      <div className="text-sm font-semibold">SOL</div>
                    </div>
                    <button className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded text-sm">Deposit</button>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {children}
        </div>
      </QueryClientProvider>
    </Provider>
  )
}
