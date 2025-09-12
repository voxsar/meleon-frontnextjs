import { HttpTypes } from "@medusajs/types"
import ProductRail from "@modules/home/components/featured-products/product-rail"

type FeaturedProductsProps = {
  collections?: HttpTypes.StoreCollection[]
  categories?: HttpTypes.StoreProductCategory[]
  region: HttpTypes.StoreRegion
}

export default async function FeaturedProducts({
  collections,
  categories,
  region,
}: FeaturedProductsProps) {
  return (
    <>
      {collections?.map((collection) => (
        <li key={collection.id}>
          <ProductRail collection={collection} region={region} />
        </li>
      ))}
      {categories?.map((category) => (
        <li key={category.id}>
          <ProductRail category={category} region={region} />
        </li>
      ))}
    </>
  )
}
