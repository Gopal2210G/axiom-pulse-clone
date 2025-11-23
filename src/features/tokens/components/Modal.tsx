import React from 'react'

type ModalTokenShape = Partial<{
  price: number
  priceChange24h: number
  marketCap: number
  symbol: string
  name: string
}>

type ModalProps = {
  open?: boolean
  isOpen?: boolean
  onClose: () => void
  children?: React.ReactNode
  token?: ModalTokenShape | null
}

export default function Modal({ open, isOpen, onClose, children, token }: ModalProps) {
  const visible = open ?? isOpen ?? false
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-gray-900 border border-gray-700 p-6 shadow-2xl text-white" onClick={(e) => e.stopPropagation()}>
        {token ? (
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{token.name}</h2>
                <p className="text-sm text-gray-400">{token.symbol}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Price</p>
                <p className="text-white text-xl font-bold">${(token.price ?? 0).toString()}</p>
                {typeof token.priceChange24h !== 'undefined' && (
                  (() => {
                    const change = token.priceChange24h ?? 0
                    return (
                      <p className={`text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {change >= 0 ? '+' : ''}{change.toFixed(2)}%
                      </p>
                    )
                  })()
                )}
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Market Cap</p>
                <p className="text-white text-xl font-bold">{formatMarketCap(token.marketCap ?? 0)}</p>
              </div>
            </div>
          </div>
        ) : (
          <div>{children}</div>
        )}
      </div>
    </div>
  )
}

// helper reused in modal
function formatMarketCap(value: number) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`
  return `$${value.toFixed(0)}`
}
