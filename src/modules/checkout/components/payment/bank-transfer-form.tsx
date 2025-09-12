import { Text } from "@medusajs/ui"
import React from "react"

const BankTransferForm = () => {
  return (
    <div className="my-4">
      <Text className="txt-medium-plus text-ui-fg-base mb-2">
        Upload payment receipt
      </Text>
      <input type="file" className="w-full" />
    </div>
  )
}

export default BankTransferForm
