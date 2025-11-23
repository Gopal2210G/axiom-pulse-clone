import React, { useState } from 'react'

export default function Popover({ content, children }: { content: React.ReactNode; children: React.ReactNode }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative inline-block">
      <div onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
        {children}
      </div>
      {show && (
        <div className="absolute z-50 p-4 bg-gray-800 rounded-lg shadow-2xl border border-gray-600 min-w-[200px] -top-2 left-full ml-2">
          {content}
        </div>
      )}
    </div>
  )
}
