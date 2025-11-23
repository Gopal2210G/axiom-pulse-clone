"use client"
import React from 'react'

export default function WalletManager({ isOpen, open, onClose }: { isOpen?: boolean; open?: boolean; onClose: () => void }) {
  const visible = typeof isOpen === 'boolean' ? isOpen : !!open
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-60 flex items-start justify-center pt-16">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-[880px] max-w-full bg-[#0a0a0e] border border-gray-800 rounded-xl shadow-2xl text-white">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
          <div className="flex items-center gap-4">
            <div className="text-lg font-semibold">Manager</div>
            <div className="text-sm text-gray-400">No wallets added yet</div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-sm">Import</button>
            <button className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded text-sm">Add Wallet</button>
            <button onClick={onClose} className="text-gray-400 px-2 py-1">✕</button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <input placeholder="Search by name or address..." className="flex-1 bg-gray-900 border border-gray-800 rounded px-3 py-2 text-sm" />
            <div className="text-sm text-gray-400">Created</div>
            <div className="text-sm text-gray-400">Balance</div>
            <div className="text-sm text-gray-400">Last Active</div>
          </div>

          <div className="w-full h-40 rounded bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center text-gray-500">
            No wallets added yet.
          </div>
        </div>
      </div>
    </div>
  )
}
