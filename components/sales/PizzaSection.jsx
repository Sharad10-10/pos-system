'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const PizzaSection = ({ addItemToOrder }) => {
  const [pizzaData, setPizzaData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPizzaData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/pizza`
        )
        const json = await response.json()
        setPizzaData(json?.data || [])
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchPizzaData()
  }, [])

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Loading pizzas...
      </div>
    )
  }

  if (pizzaData.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No pizzas available.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {pizzaData.map((pizza) => {
        const imgSrc = pizza?.imageUrl ? `/${pizza.imageUrl}.jpg` : '/pepperoni.jpg'
        return (
          <article
            key={pizza?.id || pizza?.pizzaName}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src={imgSrc}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                alt={pizza?.pizzaName || 'Pizza'}
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="mb-3 text-base font-semibold text-slate-900">
                {pizza?.pizzaName}
              </h3>
              <div className="mt-auto flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() =>
                    addItemToOrder({
                      name: pizza?.pizzaName,
                      size: 'Small',
                      price: pizza?.smallPrice,
                      id: crypto.randomUUID(),
                    })
                  }
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                >
                  <span>Small</span>
                  <span>${pizza?.smallPrice}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItemToOrder({
                      name: pizza?.pizzaName,
                      size: 'Medium',
                      price: pizza?.mediumPrice,
                      id: crypto.randomUUID(),
                    })
                  }
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                >
                  <span>Medium</span>
                  <span>${pizza?.mediumPrice}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItemToOrder({
                      name: pizza?.pizzaName,
                      size: 'Large',
                      price: pizza?.largePrice,
                      id: crypto.randomUUID(),
                    })
                  }
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EB675A] px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#E74C3C] hover:text-white"
                >
                  <span>Large</span>
                  <span>${pizza?.largePrice}</span>
                </button>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default PizzaSection
