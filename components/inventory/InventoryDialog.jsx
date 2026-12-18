'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20'

const InventoryDialog = ({
  setDialogOpen,
  headingName,
  editMode,
  id,
  productData,
}) => {
  const [formData, setFormData] = useState({
    productId: productData?.productId || '',
    productName: productData?.productName || '',
    productType: productData?.productType || '',
    quantity: productData?.quantity || '',
    kg: productData?.kg || '',
    units: productData?.units || '',
  })
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback(null)
    setIsSubmitting(true)

    const url = editMode
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/inventory/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/inventory`

    try {
      const response = await fetch(url, {
        method: editMode ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      setFeedback({
        success: Boolean(data?.success),
        message: data?.message || 'Saved.',
      })

      if (data?.success) {
        router.refresh()
      }
    } catch (error) {
      console.log(error)
      setFeedback({ success: false, message: 'Failed to save product.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen
      onClose={() => setDialogOpen(false)}
      title={headingName}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="invProductId"
            className="text-sm font-medium text-slate-700"
          >
            Product ID
          </label>
          <input
            onChange={handleInput}
            type="text"
            name="productId"
            id="invProductId"
            value={formData.productId}
            placeholder="e.g. 101"
            className={inputClass}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="invProductName"
            className="text-sm font-medium text-slate-700"
          >
            Product Name
          </label>
          <input
            onChange={handleInput}
            type="text"
            name="productName"
            id="invProductName"
            value={formData.productName}
            placeholder="e.g. Mozzarella Cheese"
            className={inputClass}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="invProductType"
            className="text-sm font-medium text-slate-700"
          >
            Product Type
          </label>
          <input
            onChange={handleInput}
            type="text"
            name="productType"
            id="invProductType"
            value={formData.productType}
            placeholder="e.g. Dairy"
            className={inputClass}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="invQuantity"
              className="text-sm font-medium text-slate-700"
            >
              Quantity
            </label>
            <input
              onChange={handleInput}
              type="number"
              name="quantity"
              id="invQuantity"
              value={formData.quantity}
              placeholder="0"
              className={inputClass}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="invKg"
              className="text-sm font-medium text-slate-700"
            >
              Weight (kg)
            </label>
            <input
              onChange={handleInput}
              name="kg"
              id="invKg"
              type="text"
              value={formData.kg}
              placeholder="kg"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="invUnits"
              className="text-sm font-medium text-slate-700"
            >
              Units
            </label>
            <input
              onChange={handleInput}
              name="units"
              id="invUnits"
              type="text"
              value={formData.units}
              placeholder="units"
              className={inputClass}
            />
          </div>
        </div>
        <p className="text-xs text-slate-500">
          Enter either <code className="font-mono">kg</code> or{' '}
          <code className="font-mono">units</code> for the quantity label.
        </p>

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

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => setDialogOpen(false)}
            className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg bg-[#E74C3C] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d44233] disabled:opacity-60"
          >
            {isSubmitting ? 'Saving...' : editMode ? 'Save Changes' : 'Add Product'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default InventoryDialog
