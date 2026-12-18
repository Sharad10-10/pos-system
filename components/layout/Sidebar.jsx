'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import {
  BarChart3,
  DollarSign,
  LayoutDashboard,
  Pizza,
  Users,
  Warehouse,
  X,
} from 'lucide-react'

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Sales', href: '/sales', icon: DollarSign },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Employees', href: '/employees', icon: Users },
  { label: 'Inventory', href: '/inventory', icon: Warehouse },
  { label: 'Manage Menu', href: '/menu', icon: Pizza },
]

const Sidebar = ({ isOpen, onClose }) => {
  const pathName = usePathname()
  const { data: session } = useSession()
  const userName = session?.user?.name || 'Staff'

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-[#1A252F] text-white transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#1A252F] px-5">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          >
            <span aria-hidden="true">🍕</span>
            <span>Pizza POS</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto bg-[#2C3E50] px-3 py-5">
          <ul className="flex flex-col gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive =
                pathName === item.href || pathName.startsWith(`${item.href}/`)

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E74C3C] text-white shadow-sm'
                        : 'text-white/80 hover:bg-[#34495E] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-white/10 bg-[#1A252F] px-5 py-4">
          <p className="truncate text-sm font-semibold text-white">{userName}</p>
          <p className="text-xs text-white/60">Administrator</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
