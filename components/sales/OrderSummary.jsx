'use client'
import React, { useState } from 'react'
import { ShoppingBag, Trash2 } from 'lucide-react'
import Overlay from '@/components/ui/Overlay'

const OrderSummary = ({ orderItems, setOrderItems }) => {
  const [showOverlay, setShowOverlay] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [formData, setFormData] = useState({
    customerName: 'Pickup',
    phoneNumber: '',
  })

  const subtotal = orderItems.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  )
  const tax = subtotal * 0.05
  const total = subtotal + tax

  const totalOrder = orderItems.map(
    (orderItem) => `${orderItem?.size} ${orderItem?.name}`
  )

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const removeOrderItem = (id) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (orderItems.length === 0) return

    setErrorMessage('')
    setIsSubmitting(true)

    const finalCustomerData = {
      ...formData,
      order: totalOrder,
      totalPrice: total.toFixed(2),
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/customerdata`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(finalCustomerData),
        }
      )

      const data = await response.json()

      if (!response.ok || !data?.success) {
        setErrorMessage(data?.message || 'Failed to submit order.')
        return
      }

      setShowOverlay(true)
      setFormData({
        customerName: 'Pickup',
        phoneNumber: '',
      })
      setOrderItems([])
    } catch (error) {
      console.log(error)
      setErrorMessage('Network error while submitting order.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-[#E74C3C]" />
          <h2 className="text-lg font-semibold text-slate-900">
            Order Summary
          </h2>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          {orderItems.length} {orderItems.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
        <div className="flex flex-col gap-3">
          <input
            onChange={handleInput}
            value={formData.customerName}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
            placeholder="Customer Name"
            type="text"
            name="customerName"
            id="customerName"
          />
          <input
            onChange={handleInput}
            value={formData.phoneNumber}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
            placeholder="Phone Number"
            type="tel"
            name="phoneNumber"
            id="phoneNumber"
          />
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between border-b border-slate-200 px-3.5 py-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <span>Item</span>
            <span>Price</span>
          </div>

          <div className="max-h-72 overflow-y-auto px-3.5 py-2">
            {orderItems.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Select items from the menu to start an order.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200/80">
                {orderItems.map((orderItem) => (
                  <li
                    key={orderItem.id}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900">
                        {orderItem?.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {orderItem?.size}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-medium text-slate-800">
                        ${Number(orderItem?.price || 0).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeOrderItem(orderItem.id)}
                        aria-label={`Remove ${orderItem?.name}`}
                        className="cursor-pointer rounded p-1 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-slate-200 pt-3 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>HST (5%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="mt-1 flex justify-between text-base font-bold text-slate-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {errorMessage && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={orderItems.length === 0 || isSubmitting}
          className="w-full cursor-pointer rounded-lg bg-[#E74C3C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d44233] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Complete Order'}
        </button>
      </form>

      {showOverlay && <Overlay setShowOverlay={setShowOverlay} />}
    </div>
  )
}

export default OrderSummary
