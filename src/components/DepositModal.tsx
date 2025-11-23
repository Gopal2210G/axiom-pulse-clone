"use client"
import React from 'react'

export default function DepositModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-gray-900 border border-gray-800 p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">Exchange</h3>
            <p className="text-sm text-gray-400">Convert / Deposit / Buy</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">Buy</div>
              <div className="text-sm font-semibold">SOL</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Network</div>
              <div className="text-sm">Solana</div>
            </div>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <div className="text-xs text-gray-400">Balance:</div>
            <div className="text-sm font-semibold">0 SOL</div>
          </div>

          <div className="bg-gray-800 p-3 rounded text-sm">
            <div className="text-gray-400">Only deposit Solana through the Solana network for this address.</div>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <div className="text-xs text-gray-400">Deposit Address</div>
            <div className="font-mono text-sm break-all">SomeSolanaAddress111111111111111111111111</div>
          </div>

          <div className="flex justify-end">
            <button onClick={onClose} className="px-4 py-2 bg-emerald-600 rounded">Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
