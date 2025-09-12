import { Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listCategories } from "@lib/data/categories"

const HANDLES = ["formal", "casual", "apparel-essentials"]

export default async function Categories() {
  const categories = await listCategories()

  const filtered = categories
    .filter((c) => HANDLES.includes(c.handle))
    .sort(
      (a, b) => HANDLES.indexOf(a.handle) - HANDLES.indexOf(b.handle)
    )

  if (!filtered.length) {
    return null
  }

  return (
    <div className="content-container py-12 small:py-24">
      <ul className="grid grid-cols-1 small:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <li key={c.id}>
            <LocalizedClientLink
              className="hover:text-ui-fg-base"
              href={`/categories/${c.handle}`}
            >
              <Text className="txt-compact-large">{c.name}</Text>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

