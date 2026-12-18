'use client'
import React from 'react'
import { signOut } from 'next-auth/react'
import { LogOut } from 'lucide-react'

const SignOut = () => {
  return (
    <button
      type="button"
      onClick={() => signOut()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#E74C3C] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#d44233]"
    >
      <LogOut className="h-4 w-4" />
      <span className="hidden sm:inline">Sign out</span>
    </button>
  )
}

export default SignOut
