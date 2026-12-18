'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'

const DeleteProductDialog = ({ setOpenDialog }) => {
  const [productId, setProductId] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!productId.trim()) return

    setFeedback(null)
    setIsSubmitting(true)

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/inventory/${productId.trim()}`,
        { method: 'DELETE' }
      )
      const data = await response.json()
      setFeedback({
        success: Boolean(data?.success),
        message: data?.message || 'Done.',
      })

      if (data?.success) {
        setProductId('')
        router.refresh()
      }
    } catch (error) {
      console.log(error)
      setFeedback({ success: false, message: 'Failed to delete product.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen
      onClose={() => setOpenDialog(false)}
      title="Delete Product"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="deleteProductId"
            className="text-sm font-medium text-slate-700"
          >
            Enter product ID to remove
          </label>
          <input
            onChange={(e) => setProductId(e.target.value)}
            value={productId}
            type="text"
            id="deleteProductId"
            name="productId"
            placeholder="e.g. 101"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
            required
          />
          <p className="text-xs text-slate-500">Do not include the # symbol.</p>
        </div>

        {feedback && (
          <p
            className={`rounded-lg px-3 py-2 text-sm ${
              feedback.success
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {feedback.message}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => setOpenDialog(false)}
            className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default DeleteProductDialog
