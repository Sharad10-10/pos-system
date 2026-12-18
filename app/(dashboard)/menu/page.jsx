import React from 'react'
import MenuTabs from '@/components/menu/MenuTabs'

export const dynamic = 'force-dynamic'

const fetchJson = async (path) => {
  try {
    const baseUrl = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL
    const response = await fetch(`${baseUrl}${path}`, {
      cache: 'no-store',
    })
    if (!response.ok) return { data: [] }
    return await response.json()
  } catch (error) {
    console.log(error)
    return { data: [] }
  }
}

const MenuManagement = async () => {
  const [pizzaResult, sidesResult, drinksResult] = await Promise.all([
    fetchJson('/api/pizza'),
    fetchJson('/api/sides'),
    fetchJson('/api/drinks'),
  ])

  return (
    <div className="mx-auto w-full max-w-7xl">
      <MenuTabs
        result={pizzaResult?.data || []}
        sidesResult={sidesResult}
        drinksResult={drinksResult}
      />
    </div>
  )
}

export default MenuManagement
