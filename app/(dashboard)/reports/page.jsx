import React from 'react'
import ReportsTable from '@/components/reports/ReportsTable'
import SearchBar from '@/components/ui/SearchBar'

const fetchCustomerData = async (q) => {
  try {
    const baseUrl = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL
    const endpoint = q
      ? `${baseUrl}/api/customerdata/${encodeURIComponent(q)}`
      : `${baseUrl}/api/customerdata`
    const response = await fetch(endpoint, { cache: 'no-store' })
    if (!response.ok) return { customerData: [] }
    return await response.json()
  } catch (error) {
    console.log(error)
    return { customerData: [] }
  }
}

const Reports = async ({ searchParams }) => {
  const params = await searchParams
  const q = params?.q || ''
  const customerDataResult = await fetchCustomerData(q)

  return (
    <div className="mx-auto w-full max-w-7xl">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
          <SearchBar />
        </div>
        <ReportsTable customerDataResult={customerDataResult} />
      </section>
    </div>
  )
}

export default Reports
