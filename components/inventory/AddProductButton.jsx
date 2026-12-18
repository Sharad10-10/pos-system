'use client'
import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import InventoryDialog from './InventoryDialog'

const AddProductButton = () => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenDialog(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E74C3C] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#d44233]"
      >
        <Plus className="h-4 w-4" />
        <span>Add product</span>
      </button>
      {openDialog && (
        <InventoryDialog
          setDialogOpen={setOpenDialog}
          headingName="Add a Product"
        />
      )}
    </>
  )
}

export default AddProductButton
