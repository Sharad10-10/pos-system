'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const DrinksSection = ({ addItemToOrder }) => {
  const [drinksData, setDrinksData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDrinksData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/drinks`
        )
        const json = await response.json()
        setDrinksData(json?.data || [])
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchDrinksData()
  }, [])

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Loading drinks...
      </div>
    )
  }

  if (drinksData.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No drinks available.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {drinksData.map((drink) => (
        <article
          key={drink?.id || drink?.drinksName}
          className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
            <Image
              src="/hawaiin.jpg"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
              alt={drink?.drinksName || 'Drink'}
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-4">
            <h3 className="mb-3 text-base font-semibold text-slate-900">
              {drink?.drinksName}
            </h3>
            <div className="mt-auto flex flex-col gap-2">
              {drink?.smallPrice && (
                <button
                  type="button"
                  onClick={() =>
                    addItemToOrder({
                      name: drink?.drinksName,
                      size: '510ml',
                      price: drink?.smallPrice,
                      id: crypto.randomUUID(),
                    })
                  }
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                >
                  <span>510ml</span>
                  <span>${drink?.smallPrice}</span>
                </button>
              )}
              {drink?.largePrice && (
                <button
                  type="button"
                  onClick={() =>
                    addItemToOrder({
                      name: drink?.drinksName,
                      size: '2L',
                      price: drink?.largePrice,
                      id: crypto.randomUUID(),
                    })
                  }
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                >
                  <span>2L</span>
                  <span>${drink?.largePrice}</span>
                </button>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default DrinksSection
