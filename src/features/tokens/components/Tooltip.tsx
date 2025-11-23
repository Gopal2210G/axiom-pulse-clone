import React, { useState } from 'react'

export default function Tooltip({ children, label }: { children: React.ReactNode; label: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative inline-block">
      <div onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
        {children}
      </div>
      {show && (
        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-8 scale-100 transform rounded bg-neutral-900 px-2 py-1 text-xs text-white opacity-90 transition-all">
          {label}
        </span>
      )}
    </div>
  )
}
