import React from 'react'
import { DollarSign, Package, Clock } from 'lucide-react'

export const dynamic = 'force-dynamic'

const fetchCustomerData = async () => {
  try {
    const baseUrl = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL
    const response = await fetch(`${baseUrl}/api/customerdata`, {
      cache: 'no-store',
    })
    if (!response.ok) return { customerData: [] }
    return await response.json()
  } catch (error) {
    console.log(error)
    return { customerData: [] }
  }
}

const Dashboard = async () => {
  const result = await fetchCustomerData()
  const orders = result?.customerData || []

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order?.totalPrice || 0),
    0
  )
  const pendingOrders = orders.filter(
    (order) => order?.orderStatus !== 'Ready'
  ).length

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-500">
              Today&apos;s Sales
            </p>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <DollarSign className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            ${totalSales.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-500">Total Orders</p>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-600">
              <Package className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {orders.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:col-span-2 sm:p-6 lg:col-span-1">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-500">Pending Orders</p>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Clock className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {pendingOrders}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Orders
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3.5 sm:px-6">Order ID</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Items</th>
                <th className="px-4 py-3.5 text-right">Total</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right sm:px-6">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order?.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                      #{order?.id}
                    </td>
                    <td className="px-4 py-3.5">{order?.customerName}</td>
                    <td className="max-w-xs px-4 py-3.5 text-slate-600">
                      {Array.isArray(order?.order)
                        ? order.order.join(', ')
                        : order?.order}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-slate-900">
                      ${Number(order?.totalPrice || 0).toFixed(2)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          order?.orderStatus === 'Ready'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {order?.orderStatus || 'Not Ready'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-slate-500 sm:px-6">
                      {order?.createdAt
                        ? new Date(order.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
