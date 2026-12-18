'use client'
import React, { useState } from 'react'
import { Trash2 } from 'lucide-react'
import DeleteProductDialog from './DeleteProductDialog'

const DeleteProductButton = () => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenDialog(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
        <span>Delete product</span>
      </button>
      {openDialog && <DeleteProductDialog setOpenDialog={setOpenDialog} />}
    </>
  )
}

export default DeleteProductButton
