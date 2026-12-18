import React from 'react'
import AddEmployeeButton from '@/components/employees/AddEmployeeButton'
import RemoveEmployeeButton from '@/components/employees/RemoveEmployeeButton'

export const dynamic = 'force-dynamic'

const fetchUserData = async () => {
  try {
    const baseUrl = process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL
    const response = await fetch(`${baseUrl}/api/users`, {
      cache: 'no-store',
    })
    if (!response.ok) return { user: [] }
    return await response.json()
  } catch (error) {
    console.log(error)
    return { user: [] }
  }
}

const Employees = async () => {
  const result = await fetchUserData()
  const users = result?.user || []

  return (
    <div className="mx-auto w-full max-w-7xl">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Employees</h2>
            <p className="text-sm text-slate-500">
              Manage staff accounts and roles
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AddEmployeeButton />
            <RemoveEmployeeButton />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3.5 sm:px-6">Employee ID</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-5 py-3.5 text-right sm:px-6">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No employees found.
                  </td>
                </tr>
              ) : (
                users.map((userData) => (
                  <tr
                    key={userData?.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                      #{userData?.id}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-800">
                      {userData?.userName}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {userData?.userRole}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-slate-500 sm:px-6">
                      {userData?.createdAt
                        ? new Date(userData.createdAt).toLocaleDateString()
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

export default Employees
