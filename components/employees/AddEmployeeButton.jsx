'use client'
import React, { useState } from 'react'
import { UserPlus } from 'lucide-react'
import UserRegisterDialog from './UserRegisterDialog'

const AddEmployeeButton = () => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenDialog(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E74C3C] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#d44233]"
      >
        <UserPlus className="h-4 w-4" />
        <span>Add employee</span>
      </button>
      <UserRegisterDialog
        openDialog={openDialog}
        closeDialog={() => setOpenDialog(false)}
      />
    </>
  )
}

export default AddEmployeeButton
