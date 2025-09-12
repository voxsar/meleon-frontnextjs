import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import OrderTimeline from "@modules/order/components/order-timeline"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
  showTimeline?: boolean
}

const OrderDetails = ({ order, showStatus, showTimeline }: OrderDetailsProps) => {
  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")

    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  return (
    <div>
      <Text>
        We have sent the order confirmation details to{" "}
        <span
          className="text-ui-fg-medium-plus font-semibold"
          data-testid="order-email"
        >
          {order.email}
        </span>
        .
      </Text>
      <Text className="mt-2">
        Order date:{" "}
        <span data-testid="order-date">
          {new Date(order.created_at).toDateString()}
        </span>
      </Text>
      <Text className="mt-2 text-ui-fg-interactive">
        Order number: <span data-testid="order-id">{order.display_id}</span>
      </Text>

      <div className="flex flex-col text-compact-small gap-y-4 mt-4">
        {showStatus && (
          <div className="flex items-center gap-x-4">
            <Text>
              Order status:{" "}
              <span className="text-ui-fg-subtle " data-testid="order-status">
                {formatStatus(order.fulfillment_status)}
              </span>
            </Text>
            <Text>
              Payment status:{" "}
              <span
                className="text-ui-fg-subtle "
                sata-testid="order-payment-status"
              >
                {formatStatus(order.payment_status)}
              </span>
            </Text>
          </div>
        )}
        {showTimeline && <OrderTimeline status={order.fulfillment_status} />}
      </div>
    </div>
  )
}

export default OrderDetails
