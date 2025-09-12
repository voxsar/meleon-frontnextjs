import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import Product from "@modules/products/components/product-preview"

interface CartUpsellProps {
  cart: HttpTypes.StoreCart | null
  countryCode: string
}

export default async function CartUpsell({
  cart,
  countryCode,
}: CartUpsellProps) {
  if (!cart || !cart.items?.length) {
    return null
  }

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const firstProduct = cart.items[0]?.variant?.product
  const cartProductIds = cart.items
    .map((i) => i.variant?.product_id || i.variant?.product?.id)
    .filter(Boolean) as string[]

  const queryParams: HttpTypes.StoreProductParams = {
    is_giftcard: false,
  }

  if (firstProduct?.collection_id) {
    queryParams.collection_id = [firstProduct.collection_id]
  }

  if (firstProduct?.tags) {
    queryParams.tag_id = firstProduct.tags
      .map((t: any) => t.id)
      .filter(Boolean) as string[]
  }

  let products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) => {
    return response.products.filter((p) => !cartProductIds.includes(p.id))
  })

  if (!products.length) {
    products = await listProducts({
      queryParams: { is_giftcard: false },
      countryCode,
    }).then(({ response }) => {
      return response.products.filter((p) => !cartProductIds.includes(p.id))
    })
  }

  if (!products.length) {
    return null
  }

  return (
    <div className="my-16">
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-base-regular text-gray-600 mb-6">
          You might also like
        </span>
        <p className="text-2xl-regular text-ui-fg-base max-w-lg">
          Check out these products our customers love.
        </p>
      </div>

      <ul className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-x-6 gap-y-8">
        {products.map((product) => (
          <li key={product.id}>
            <Product region={region} product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}

