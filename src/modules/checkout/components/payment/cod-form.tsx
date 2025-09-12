import { Text } from "@medusajs/ui"
import React from "react"

const CODForm = () => {
  return (
    <div className="my-4">
      <Text className="txt-medium-plus text-ui-fg-base mb-2">
        Enter OTP sent to your phone
      </Text>
      <input
        type="text"
        className="w-full rounded-md border px-4 py-2"
        placeholder="123456"
      />
    </div>
  )
}

export default CODForm
