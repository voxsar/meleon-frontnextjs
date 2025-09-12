export type Promo = {
  title: string
  subtitle: string
  image: string
  cta: {
    text: string
    href: string
  }
}

export const getPromo = async (): Promise<Promo> => {
  // In a real application this data could come from a CMS or API
  return {
    title: "Seasonal Promotion",
    subtitle: "Save up to 40% on selected items",
    image: "https://via.placeholder.com/1200x600",
    cta: {
      text: "Shop now",
      href: "/collections/all",
    },
  }
}
