import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import PromoHero from "@modules/home/components/promo-hero"
import Hero from "@modules/home/components/hero"
import Categories from "@modules/home/components/categories"
import { getCategoryByHandle } from "@lib/data/categories"
import PromoBanner from "@modules/home/components/promo-banner"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import { getPromo } from "@lib/data/promo"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)
  const promo = await getPromo()

  const categories = await Promise.all([
    getCategoryByHandle(["formal"]),
    getCategoryByHandle(["casual"]),
    getCategoryByHandle(["apparel-essentials"]),
  ])

  const validCategories = categories.filter(
    (category): category is Exclude<typeof category, undefined | null> =>
      Boolean(category)
  )

  if (!region) {
    return null
  }

  return (
    <>
      <PromoHero {...promo} />
      <Hero />
      <Categories />
      <PromoBanner />
      <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts categories={validCategories} region={region} />
        </ul>
      </div>
    </>
  )
}
