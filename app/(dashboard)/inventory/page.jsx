import React from 'react'
import AddProductButton from '@/components/inventory/AddProductButton'
import DeleteProductButton from '@/components/inventory/DeleteProductButton'
import EditProductButton from '@/components/inventory/EditProductButton'

export const dynamic = 'force-dynamic'

const fetchInventoryData = async () => {
  try {
    const baseUrl = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL
    const response = await fetch(`${baseUrl}/api/inventory`, {
      cache: 'no-store',
    })
    if (!response.ok) return { product: [] }
    return await response.json()
  } catch (error) {
    console.log(error)
    return { product: [] }
  }
}

const Inventory = async () => {
  const result = await fetchInventoryData()
  const products = result?.product || []

  return (
    <div className="mx-auto w-full max-w-7xl">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Inventory</h2>
            <p className="text-sm text-slate-500">
              Track stock levels and update product quantities
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AddProductButton />
            <DeleteProductButton />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3.5 sm:px-6">Product ID</th>
                <th className="px-4 py-3.5">Product Name</th>
                <th className="px-4 py-3.5">Type</th>
                <th className="px-4 py-3.5">Quantity</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-5 py-3.5 text-right sm:px-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No inventory items found.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const inStock = Number(product?.quantity) > 8
                  return (
                    <tr
                      key={product?.id || product?.productId}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                        #{product?.productId}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-800">
                        {product?.productName}
                      </td>
                      <td className="px-4 py-3.5">{product?.productType}</td>
                      <td className="px-4 py-3.5">
                        {product?.quantity}{' '}
                        {product?.kg ? product.kg : product?.units}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            inStock
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {inStock ? 'In stock' : 'Low stock'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right sm:px-6">
                        <EditProductButton
                          id={product?.id}
                          productData={product}
                        />
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Inventory
