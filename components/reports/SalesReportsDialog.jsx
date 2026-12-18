'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20'

const SalesReportsDialog = ({ closeDialog, displayDialog, selectedOrder }) => {
  const [formData, setFormData] = useState({
    cash: '',
    credit: '',
    debit: '',
    orderStatus: selectedOrder?.orderStatus || 'Not Ready',
    paymentStatus: selectedOrder?.paymentStatus || 'Not Paid',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const router = useRouter()

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedOrder?.id) return

    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/customerdata/${selectedOrder.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderStatus: formData.orderStatus,
            paymentStatus: formData.paymentStatus,
          }),
        }
      )
      const data = await response.json()

      if (!response.ok || !data?.success) {
        setErrorMessage(data?.message || 'Failed to update order.')
        return
      }

      router.refresh()
      closeDialog()
    } catch (error) {
      console.log(error)
      setErrorMessage('Network error while updating order.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen={displayDialog && Boolean(selectedOrder)}
      onClose={closeDialog}
      title={`Order #${selectedOrder?.id ?? ''}`}
      maxWidth="max-w-2xl"
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">
              Customer
            </p>
            <p className="mt-0.5 font-semibold text-slate-900">
              {selectedOrder?.customerName}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">
              Phone
            </p>
            <p className="mt-0.5 font-semibold text-slate-900">
              {selectedOrder?.phoneNumber || '-'}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-medium text-slate-500 uppercase">
              Items
            </p>
            <p className="mt-0.5 text-slate-800">
              {Array.isArray(selectedOrder?.order)
                ? selectedOrder.order.join(', ')
                : selectedOrder?.order}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-medium text-slate-500 uppercase">
              Total
            </p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              ${Number(selectedOrder?.totalPrice || 0).toFixed(2)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-900">
              Payment Breakdown
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="payCash"
                  className="text-xs font-medium text-slate-600"
                >
                  Cash ($)
                </label>
                <input
                  type="text"
                  id="payCash"
                  onChange={handleInput}
                  value={formData.cash}
                  name="cash"
                  className={inputClass}
                  placeholder="0.00"
                  maxLength={8}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="payCredit"
                  className="text-xs font-medium text-slate-600"
                >
                  Credit ($)
                </label>
                <input
                  type="text"
                  id="payCredit"
                  onChange={handleInput}
                  value={formData.credit}
                  name="credit"
                  className={inputClass}
                  placeholder="0.00"
                  maxLength={8}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="payDebit"
                  className="text-xs font-medium text-slate-600"
                >
                  Debit ($)
                </label>
                <input
                  type="text"
                  id="payDebit"
                  onChange={handleInput}
                  value={formData.debit}
                  name="debit"
                  className={inputClass}
                  placeholder="0.00"
                  maxLength={8}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="orderStatus"
                className="text-sm font-medium text-slate-700"
              >
                Order Status
              </label>
              <select
                onChange={handleInput}
                value={formData.orderStatus}
                name="orderStatus"
                id="orderStatus"
                className={inputClass}
              >
                <option value="Not Ready">Not Ready</option>
                <option value="Ready">Ready</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="paymentStatus"
                className="text-sm font-medium text-slate-700"
              >
                Payment Status
              </label>
              <select
                onChange={handleInput}
                value={formData.paymentStatus}
                name="paymentStatus"
                id="paymentStatus"
                className={inputClass}
              >
                <option value="Not Paid">Not Paid</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          {errorMessage && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeDialog}
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded-lg bg-[#E74C3C] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d44233] disabled:opacity-60"
            >
              {isSubmitting ? 'Updating...' : 'Save Update'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}

export default SalesReportsDialog
