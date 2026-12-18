'use client'
import React from 'react'
import debounce from 'debounce'
import { Search } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const SearchBar = () => {
  const searchParams = useSearchParams()
  const pathName = usePathname()
  const router = useRouter()

  const handleSearch = debounce((value) => {
    const params = new URLSearchParams(searchParams)
    if (value.trim()) {
      params.set('q', value.trim())
    } else {
      params.delete('q')
    }
    const query = params.toString()
    router.replace(query ? `${pathName}?${query}` : pathName)
  }, 300)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
          Sales Report
        </h2>
        <p className="text-sm text-slate-500">
          Search orders by customer name and update status
        </p>
      </div>
      <div className="relative w-full sm:w-72">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          name="searchBar"
          id="searchBar"
          defaultValue={searchParams.get('q') || ''}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search customer..."
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors outline-none focus:border-[#E74C3C] focus:ring-2 focus:ring-[#E74C3C]/20"
        />
      </div>
    </div>
  )
}

export default SearchBar
