'use client'
import React from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle2 } from 'lucide-react'

const Overlay = ({ setShowOverlay }) => {
  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={() => setShowOverlay(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">
          Order Sent to Kitchen
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          The order has been saved and is ready to be prepared.
        </p>
        <button
          type="button"
          onClick={() => setShowOverlay(false)}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#E74C3C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d44233]"
        >
          Close
        </button>
      </div>
    </div>,
    document.body
  )
}

export default Overlay
