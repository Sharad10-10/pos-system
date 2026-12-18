'use client'
import React, { useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import SignOut from './SignOut'

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/sales': 'Sales',
  '/reports': 'Reports',
  '/employees': 'Employees',
  '/inventory': 'Inventory',
  '/menu': 'Manage Menu',
}

const subscribe = () => () => {}
const getDateSnapshot = () =>
  new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
const getServerSnapshot = () => ''

const Header = ({ onOpenSidebar }) => {
  const pathName = usePathname()
  const date = useSyncExternalStore(
    subscribe,
    getDateSnapshot,
    getServerSnapshot
  )

  const title =
    PAGE_TITLES[pathName] ||
    pathName.slice(1).replaceAll('-', ' ').toUpperCase() ||
    'Dashboard'

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 shadow-xs sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-slate-900 sm:text-xl">
            {title}
          </h1>
          <p className="truncate text-xs text-slate-500 sm:text-sm">
            {date || '\u00A0'}
          </p>
        </div>
      </div>

      <SignOut />
    </header>
  )
}

export default Header
