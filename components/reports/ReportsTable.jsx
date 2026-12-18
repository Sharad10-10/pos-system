'use client'
import React, { useState } from 'react'
import SalesReportsDialog from './SalesReportsDialog'

const ReportsTable = ({ customerDataResult }) => {
  const [displayDialog, setDisplayDialog] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)

  const orders = customerDataResult?.customerData || []

  const closeDialog = () => {
    setDisplayDialog(false)
    setSelectedOrder(null)
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <th className="px-5 py-3.5 sm:px-6">Order ID</th>
              <th className="px-4 py-3.5">Customer</th>
              <th className="px-4 py-3.5">Items</th>
              <th className="px-4 py-3.5 text-right">Total</th>
              <th className="px-4 py-3.5">Date &amp; Time</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Payment</th>
              <th className="px-5 py-3.5 text-right sm:px-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  No matching orders found.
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
                  <td className="px-4 py-3.5 font-medium text-slate-800">
                    {order?.customerName}
                  </td>
                  <td className="max-w-xs px-4 py-3.5 text-slate-600">
                    {Array.isArray(order?.order)
                      ? order.order.join(', ')
                      : order?.order}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-slate-900">
                    ${Number(order?.totalPrice || 0).toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">
                    {order?.createdAt
                      ? new Date(order.createdAt).toLocaleString('en-CA', {
                          month: 'numeric',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true,
                        })
                      : '-'}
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
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        order?.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {order?.paymentStatus || 'Not Paid'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right sm:px-6">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOrder(order)
                        setDisplayDialog(true)
                      }}
                      className="cursor-pointer rounded-lg bg-[#E74C3C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#d44233]"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {displayDialog && selectedOrder && (
        <SalesReportsDialog
          key={selectedOrder.id}
          closeDialog={closeDialog}
          displayDialog={displayDialog}
          selectedOrder={selectedOrder}
        />
      )}
    </>
  )
}

export default ReportsTable
