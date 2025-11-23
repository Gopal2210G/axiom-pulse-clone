import React from 'react'
import TokenTable from '@/features/tokens/components/TokenTable'

export default function PulsePage() {
  return (
    <main className="min-h-screen w-full bg-[#0a0a0f] text-white">
      <div className="w-full px-4 md:px-6 lg:px-8">
        <div className="w-full mt-6">
          <TokenTable />
        </div>
      </div>
    </main>
  )
}
