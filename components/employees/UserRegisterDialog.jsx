'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20'

const UserRegisterDialog = ({ openDialog, closeDialog }) => {
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
    userRole: '',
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
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/users`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      )
      const data = await response.json()
      setFeedback({
        success: Boolean(data?.success),
        message: data?.message || 'Done.',
      })

      if (data?.success) {
        setFormData({ userName: '', password: '', userRole: '' })
        router.refresh()
      }
    } catch (error) {
      console.log(error)
      setFeedback({ success: false, message: 'Failed to add employee.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen={openDialog}
      onClose={closeDialog}
      title="Add Employee"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="regUserName"
            className="text-sm font-medium text-slate-700"
          >
            Username
          </label>
          <input
            onChange={handleInput}
            value={formData.userName}
            className={inputClass}
            type="text"
            placeholder="Enter username"
            name="userName"
            id="regUserName"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="regPassword"
            className="text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            onChange={handleInput}
            value={formData.password}
            className={inputClass}
            type="password"
            placeholder="Enter password"
            name="password"
            id="regPassword"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="regUserRole"
            className="text-sm font-medium text-slate-700"
          >
            Role
          </label>
          <input
            onChange={handleInput}
            value={formData.userRole}
            className={inputClass}
            type="text"
            placeholder="e.g. Cashier, Manager"
            name="userRole"
            id="regUserRole"
            required
          />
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
            {isSubmitting ? 'Adding...' : 'Add Employee'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default UserRegisterDialog
