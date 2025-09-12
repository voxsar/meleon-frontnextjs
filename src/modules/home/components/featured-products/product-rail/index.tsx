import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

type ProductRailProps = {
  collection?: HttpTypes.StoreCollection
  category?: HttpTypes.StoreProductCategory
  region: HttpTypes.StoreRegion
}

export default async function ProductRail({
  collection,
  category,
  region,
}: ProductRailProps) {
  const queryParams: HttpTypes.FindParams & HttpTypes.StoreProductParams = {
    fields: "*variants.calculated_price",
  }

  if (collection) {
    queryParams.collection_id = collection.id
  }

  if (category) {
    queryParams.category_id = category.id
  }

  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams,
  })

  if (!pricedProducts) {
    return null
  }

  const title = collection ? collection.title : category?.name
  const href = collection
    ? `/collections/${collection.handle}`
    : `/categories/${category?.handle}`

  return (
    <div className="content-container py-12 small:py-24">
      <div className="flex justify-between mb-8">
        <Text className="txt-xlarge">{title}</Text>
        <InteractiveLink href={href}>View all</InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36">
        {pricedProducts &&
          pricedProducts.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
      </ul>
    </div>
  )
}
