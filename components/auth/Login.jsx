'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

const Login = () => {
  const router = useRouter()
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
  })
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const response = await signIn('credentials', {
        redirect: false,
        userName: formData.userName,
        password: formData.password,
      })

      if (!response?.ok) {
        setErrorMessage('Invalid username or password.')
        return
      }

      router.replace('/dashboard')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#1A252F] via-[#2C3E50] to-[#34495E] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E74C3C]/10 text-2xl">
            <span aria-hidden="true">🍕</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Pizza POS</h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to manage orders, inventory, and reports
          </p>
        </div>

        <div className="mb-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700">
          <p className="mb-1 font-medium text-slate-900">Demo credentials</p>
          <p>
            Username:{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-800 border border-slate-200">
              user
            </code>
          </p>
          <p className="mt-1">
            Password:{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-800 border border-slate-200">
              user123
            </code>
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="userName"
              className="text-sm font-medium text-slate-700"
            >
              Username
            </label>
            <input
              type="text"
              value={formData.userName}
              autoComplete="username"
              required
              onChange={handleInput}
              id="userName"
              name="userName"
              placeholder="Enter username"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              autoComplete="current-password"
              required
              onChange={handleInput}
              id="password"
              name="password"
              placeholder="Enter password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
            />
          </div>

          {errorMessage && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 w-full cursor-pointer rounded-lg bg-[#E74C3C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d44233] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
