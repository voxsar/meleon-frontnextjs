import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import CartTemplate from "@modules/cart/templates"
import CartUpsell from "@modules/cart/components/cart-upsell"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Cart",
  description: "View your cart",
}

export default async function Cart({
  params,
}: {
  params: { countryCode: string }
}) {
  const cart = await retrieveCart().catch((error) => {
    console.error(error)
    return notFound()
  })

  const customer = await retrieveCustomer()

  return (
    <>
      <CartTemplate cart={cart} customer={customer} />
      <CartUpsell cart={cart} countryCode={params.countryCode} />
    </>
  )
}
