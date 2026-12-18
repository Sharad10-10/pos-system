'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import AddPizzaForm from './AddPizzaForm'
import AddSidesForm from './AddSidesForm'
import AddDrinksForm from './AddDrinksForm'

const CATEGORIES = ['Pizza', 'Sides', 'Drinks']

const PriceRow = ({ label, price }) => (
  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm">
    <span className="text-slate-600">{label}</span>
    <span className="font-semibold text-slate-900">${price}</span>
  </div>
)

const MenuTabs = ({ result = [], sidesResult, drinksResult }) => {
  const [toggleMenu, setToggleMenu] = useState('Pizza')
  const sides = sidesResult?.data || []
  const drinks = drinksResult?.data || []

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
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

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_1fr]">
        <div className="lg:sticky lg:top-24">
          {toggleMenu === 'Pizza' && <AddPizzaForm />}
          {toggleMenu === 'Sides' && <AddSidesForm />}
          {toggleMenu === 'Drinks' && <AddDrinksForm />}
        </div>

        <div className="min-w-0">
          {toggleMenu === 'Pizza' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.map((pizza) => (
                <article
                  key={pizza?.id || pizza?.pizzaName}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={
                        pizza?.imageUrl
                          ? `/${pizza.imageUrl}.jpg`
                          : '/chicken_lovers.jpg'
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      alt={pizza?.pizzaName || 'Pizza'}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="mb-1 text-base font-semibold text-slate-900">
                      {pizza?.pizzaName}
                    </h3>
                    {pizza?.smallPrice && (
                      <PriceRow label="Small" price={pizza.smallPrice} />
                    )}
                    {pizza?.mediumPrice && (
                      <PriceRow label="Medium" price={pizza.mediumPrice} />
                    )}
                    {pizza?.largePrice && (
                      <PriceRow label="Large" price={pizza.largePrice} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {toggleMenu === 'Sides' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {sides.map((side) => (
                <article
                  key={side?.id || side?.sidesName}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src="/pepperoni.jpg"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      alt={side?.sidesName || 'Side'}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="mb-1 text-base font-semibold text-slate-900">
                      {side?.sidesName}
                    </h3>
                    {side?.smallPrice && (
                      <PriceRow label="Small" price={side.smallPrice} />
                    )}
                    {side?.regularPrice && (
                      <PriceRow label="Regular" price={side.regularPrice} />
                    )}
                    {side?.largePrice && (
                      <PriceRow label="Large" price={side.largePrice} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {toggleMenu === 'Drinks' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {drinks.map((drink) => (
                <article
                  key={drink?.id || drink?.drinksName}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src="/pepperoni.jpg"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      alt={drink?.drinksName || 'Drink'}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="mb-1 text-base font-semibold text-slate-900">
                      {drink?.drinksName}
                    </h3>
                    {drink?.smallPrice && (
                      <PriceRow label="510ml" price={drink.smallPrice} />
                    )}
                    {drink?.largePrice && (
                      <PriceRow label="2L" price={drink.largePrice} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MenuTabs
