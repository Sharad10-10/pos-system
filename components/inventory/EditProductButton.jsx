'use client'
import React, { useState } from 'react'
import InventoryDialog from './InventoryDialog'

const EditProductButton = ({ id, productData }) => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenDialog(true)}
        className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#E74C3C] hover:text-[#E74C3C]"
      >
        Edit
      </button>
      {openDialog && (
        <InventoryDialog
          setDialogOpen={setOpenDialog}
          headingName="Edit Product"
          editMode
          id={id}
          productData={productData}
        />
      )}
    </>
  )
}

export default EditProductButton
