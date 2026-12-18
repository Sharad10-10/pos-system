'use client'
import React, { useState } from 'react'
import { UserMinus } from 'lucide-react'
import RemoveDialog from './RemoveDialog'

const RemoveEmployeeButton = () => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenDialog(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
      >
        <UserMinus className="h-4 w-4" />
        <span>Remove employee</span>
      </button>
      {openDialog && <RemoveDialog setOpenDialog={setOpenDialog} />}
    </>
  )
}

export default RemoveEmployeeButton
