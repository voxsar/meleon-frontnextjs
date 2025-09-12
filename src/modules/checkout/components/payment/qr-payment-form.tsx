import { Text } from "@medusajs/ui"
import React from "react"

type QRPaymentFormProps = {
  qrImageUrl?: string
}

const QRPaymentForm = ({ qrImageUrl }: QRPaymentFormProps) => {
  return (
    <div className="my-4 flex flex-col items-center gap-y-2">
      <Text className="txt-medium-plus text-ui-fg-base">
        Scan to pay
      </Text>
      {qrImageUrl ? (
        <img src={qrImageUrl} alt="LANKAQR" className="w-40 h-40" />
      ) : (
        <div className="w-40 h-40 bg-ui-bg-subtle flex items-center justify-center rounded">
          <Text className="txt-small">QR unavailable</Text>
        </div>
      )}
    </div>
  )
}

export default QRPaymentForm
