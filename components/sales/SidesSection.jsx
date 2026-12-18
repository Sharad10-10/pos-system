'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const isWings = (name) =>
  name?.toLowerCase() === 'boneless wings' ||
  name?.toLowerCase() === 'traditional wings'

const SidesSection = ({ addItemToOrder }) => {
  const [sidesData, setSidesData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSidesData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/sides`
        )
        const json = await response.json()
        setSidesData(json?.data || [])
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchSidesData()
  }, [])

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Loading sides...
      </div>
    )
  }

  if (sidesData.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No sides available.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {sidesData.map((side) => {
        const wings = isWings(side?.sidesName)
        return (
          <article
            key={side?.id || side?.sidesName}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src="/hawaiin.jpg"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                alt={side?.sidesName || 'Side'}
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="mb-3 text-base font-semibold text-slate-900">
                {side?.sidesName}
              </h3>
              <div className="mt-auto flex flex-col gap-2">
                {side?.smallPrice && (
                  <button
                    type="button"
                    onClick={() =>
                      addItemToOrder({
                        name: side?.sidesName,
                        price: side?.smallPrice,
                        size: wings ? 'Small (8pcs)' : 'Small',
                        id: crypto.randomUUID(),
                      })
                    }
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                  >
                    <span>{wings ? 'Small (8pcs)' : 'Small'}</span>
                    <span>${side?.smallPrice}</span>
                  </button>
                )}
                {side?.regularPrice && (
                  <button
                    type="button"
                    onClick={() =>
                      addItemToOrder({
                        name: side?.sidesName,
                        price: side?.regularPrice,
                        size: wings ? 'Regular (14pcs)' : 'Regular',
                        id: crypto.randomUUID(),
                      })
                    }
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                  >
                    <span>{wings ? 'Regular (14pcs)' : 'Regular'}</span>
                    <span>${side?.regularPrice}</span>
                  </button>
                )}
                {side?.largePrice && (
                  <button
                    type="button"
                    onClick={() =>
                      addItemToOrder({
                        name: side?.sidesName,
                        price: side?.largePrice,
                        size: wings ? 'Large (22pcs)' : 'Large',
                        id: crypto.randomUUID(),
                      })
                    }
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                  >
                    <span>{wings ? 'Large (22pcs)' : 'Large'}</span>
                    <span>${side?.largePrice}</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default SidesSection
