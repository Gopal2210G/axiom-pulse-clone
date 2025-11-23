"use client"
import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store, setSearchQuery, setFilters, resetFilters, setTheme } from '../src/features/tokens/store'
import { RootState } from '../src/features/tokens/store'
import '../styles/globals.css'
import DepositModal from '@/components/DepositModal'
import WalletManager from '@/components/WalletManager'

const queryClient = new QueryClient()

function NavBar({ onDeposit, onOpenWallet }: { onDeposit: () => void; onOpenWallet: () => void }) {
  const dispatch = useDispatch()
  const theme = useSelector((s: RootState) => s.ui.theme)

  return (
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
              <a className="hover:text-white" href="/portfolio">Portfolio</a>
              <a className="hover:text-white" href="#">Rewards</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <input
                aria-label="Search tokens"
                placeholder="Search by token or CA..."
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="w-64 pl-3 pr-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-300">
              <button onClick={onOpenWallet} aria-label="Open wallet manager" className="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-sm">Wallet</button>
              <div className="text-gray-400">/</div>
              <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 border border-gray-800 rounded"> 
                <div className="text-xs text-gray-400">Solana</div>
                <div className="text-sm font-semibold">SOL</div>
              </div>
              <button onClick={onDeposit} className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded text-sm">Deposit</button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [depositOpen, setDepositOpen] = useState(false)
  const [walletOpen, setWalletOpen] = useState(false)
  const pathname = usePathname()
  const isPulse = pathname?.startsWith('/pulse')
  const isPortfolio = pathname?.startsWith('/portfolio')

  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-b from-[#0D0D10] to-[#090909] text-gray-200">
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            {/* Theme-aware wrapper uses Redux state */}
            <ThemeWrapper>
              <NavBar onDeposit={() => setDepositOpen(true)} onOpenWallet={() => setWalletOpen(true)} />
              <WalletManager isOpen={walletOpen} onClose={() => setWalletOpen(false)} />
              <main className="flex-1 pb-28">
                {children}
              </main>

              <div className="app-footer">
                <div className="container">
                  <div className="flex items-center gap-6">
                    <div className="footer-item"><span className="w-2.5 h-2.5 rounded-full bg-green-400" /> Connection is stable</div>
                    <div className="footer-item">GLOBAL</div>
                    <div className="footer-item">Wallet</div>
                    <div className="footer-item">Twitter</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className={`footer-item ${isPulse ? '' : ''}`}>Discover</div>
                    <div className={`footer-item ${isPulse ? 'active' : ''}`}>Pulse</div>
                    <div className={`footer-item ${isPortfolio ? 'active' : ''}`}>Portfolio</div>
                  </div>
                </div>
              </div>

              <DepositModal open={depositOpen} onClose={() => setDepositOpen(false)} />
            </ThemeWrapper>
          </QueryClientProvider>
        </Provider>
      </body>
    </html>
  )
}

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const theme = useSelector((s: RootState) => s.ui.theme)
  const base = theme === 'dark' ? 'bg-gradient-to-b from-[#0D0D10] to-[#090909] text-gray-200' : 'bg-white text-gray-900'
  return <div className={`w-full min-h-screen flex flex-col ${base}`}>{children}</div>
}
