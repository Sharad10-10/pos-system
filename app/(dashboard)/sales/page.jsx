'use client'
import React, { useState } from 'react'
import DrinksSection from '@/components/sales/DrinksSection'
import OrderSummary from '@/components/sales/OrderSummary'
import PizzaSection from '@/components/sales/PizzaSection'
import SidesSection from '@/components/sales/SidesSection'

const CATEGORIES = ['Pizza', 'Sides', 'Drinks']

const Sales = () => {
  const [orderItems, setOrderItems] = useState([])
  const [toggleMenu, setToggleMenu] = useState('Pizza')

  const addItemToOrder = (item) => {
    setOrderItems((prev) => [
      ...prev,
      { ...item, id: item.id || crypto.randomUUID() },
    ])
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
      <div className="lg:sticky lg:top-24">
        <OrderSummary orderItems={orderItems} setOrderItems={setOrderItems} />
      </div>

      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = toggleMenu === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setToggleMenu(category)}
                className={`cursor-pointer rounded-lg border px-5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-[#E74C3C] bg-[#E74C3C] text-white shadow-xs'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#E74C3C] hover:text-[#E74C3C]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {toggleMenu === 'Pizza' && (
          <PizzaSection addItemToOrder={addItemToOrder} />
        )}
        {toggleMenu === 'Sides' && (
          <SidesSection addItemToOrder={addItemToOrder} />
        )}
        {toggleMenu === 'Drinks' && (
          <DrinksSection addItemToOrder={addItemToOrder} />
        )}
      </div>
    </div>
  )
}

export default Sales
