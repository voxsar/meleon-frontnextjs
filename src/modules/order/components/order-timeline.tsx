import { Text } from "@medusajs/ui"

const STATUSES = ["Accepted", "Preparing", "Handover", "Delivering", "Delivered"]

type OrderTimelineProps = {
  /** Current fulfillment status. Used to highlight progress */
  status?: string
}

const OrderTimeline = ({ status }: OrderTimelineProps) => {
  const currentIndex = status
    ? STATUSES.map((s) => s.toLowerCase()).indexOf(status.toLowerCase())
    : -1

  return (
    <ol className="flex items-center gap-x-2">
      {STATUSES.map((step, i) => (
        <li key={step} className="flex items-center">
          <Text
            size="small"
            className={i <= currentIndex ? "font-semibold text-ui-fg-base" : "text-ui-fg-subtle"}
          >
            {step}
          </Text>
          {i < STATUSES.length - 1 && <span className="mx-2 text-ui-fg-muted">→</span>}
        </li>
      ))}
    </ol>
  )
}

export default OrderTimeline
