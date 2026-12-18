'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20'

const AddSidesForm = () => {
  const [formData, setFormData] = useState({
    sidesName: '',
    imageUrl: '',
    smallPrice: '',
    regularPrice: '',
    largePrice: '',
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

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/sides`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      )
      const data = await response.json()
      setFeedback({
        success: Boolean(data?.success),
        message: data?.message || 'Saved.',
      })

      if (data?.success) {
        setFormData({
          sidesName: '',
          imageUrl: '',
          smallPrice: '',
          regularPrice: '',
          largePrice: '',
        })
        router.refresh()
      }
    } catch (error) {
      console.log(error)
      setFeedback({ success: false, message: 'Failed to add side.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <h2 className="mb-4 text-base font-semibold text-slate-900">
        Add New Side
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="sidesName"
            className="text-sm font-medium text-slate-700"
          >
            Name
          </label>
          <input
            onChange={handleInput}
            value={formData.sidesName}
            className={inputClass}
            type="text"
            placeholder="Enter side name"
            name="sidesName"
            id="sidesName"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="sidesImageUrl"
            className="text-sm font-medium text-slate-700"
          >
            Image name
          </label>
          <input
            onChange={handleInput}
            value={formData.imageUrl}
            className={inputClass}
            type="text"
            placeholder="e.g. garlic_bread"
            name="imageUrl"
            id="sidesImageUrl"
          />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="sidesSmallPrice"
              className="text-sm font-medium text-slate-700"
            >
              Small
            </label>
            <input
              onChange={handleInput}
              value={formData.smallPrice}
              className={inputClass}
              type="text"
              placeholder="0.00"
              name="smallPrice"
              id="sidesSmallPrice"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="sidesRegularPrice"
              className="text-sm font-medium text-slate-700"
            >
              Regular
            </label>
            <input
              onChange={handleInput}
              value={formData.regularPrice}
              className={inputClass}
              type="text"
              placeholder="0.00"
              name="regularPrice"
              id="sidesRegularPrice"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="sidesLargePrice"
              className="text-sm font-medium text-slate-700"
            >
              Large
            </label>
            <input
              onChange={handleInput}
              value={formData.largePrice}
              className={inputClass}
              type="text"
              placeholder="0.00"
              name="largePrice"
              id="sidesLargePrice"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full cursor-pointer rounded-lg bg-[#E74C3C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#d44233] disabled:opacity-60"
        >
          {isSubmitting ? 'Adding...' : 'Add New Side'}
        </button>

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
      </form>
    </div>
  )
}

export default AddSidesForm
