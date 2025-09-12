"use client"

import { Input, Text } from "@medusajs/ui"
import OrderDetails from "@modules/order/components/order-details"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { retrieveOrder } from "@lib/data/orders"
import { HttpTypes } from "@medusajs/types"
import { useActionState } from "react"

type State = {
  order: HttpTypes.StoreOrder | null
  error: string | null
}

async function lookupOrder(_state: State, formData: FormData): Promise<State> {
  const id = (formData.get("order_id") as string)?.trim()
  const email = (formData.get("email") as string)?.trim().toLowerCase()

  if (!id || !email) {
    return { order: null, error: "Order ID and email are required" }
  }

  const order = await retrieveOrder(id).catch(() => null)

  if (!order) {
    return { order: null, error: "Order not found" }
  }

  if (order.email.toLowerCase() !== email) {
    return { order: null, error: "Email does not match order" }
  }

  return { order, error: null }
}

export default function TrackPage() {
  const [state, formAction] = useActionState(lookupOrder, {
    order: null,
    error: null,
  })

  return (
    <div className="flex flex-col gap-y-4 w-full max-w-md">
      <form action={formAction} className="flex flex-col gap-y-2">
        <Input name="order_id" placeholder="Order ID" />
        <Input name="email" type="email" placeholder="Email" />
        <SubmitButton>Track order</SubmitButton>
      </form>
      {state.error && <Text className="text-ui-fg-error">{state.error}</Text>}
      {state.order && (
        <OrderDetails order={state.order} showStatus showTimeline />
      )}
    </div>
  )
}
