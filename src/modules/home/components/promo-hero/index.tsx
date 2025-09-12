import { Button, Heading } from "@medusajs/ui"

export type PromoHeroProps = {
  title: string
  subtitle: string
  image: string
  cta: {
    text: string
    href: string
  }
}

const PromoHero = ({ title, subtitle, image, cta }: PromoHeroProps) => {
  return (
    <div
      className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-subtle"
      style={{ backgroundImage: `url(${image})`, backgroundSize: "cover" }}
    >
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6 bg-black/40">
        <span>
          <Heading
            level="h1"
            className="text-3xl leading-10 text-ui-fg-base font-normal"
          >
            {title}
          </Heading>
          <Heading
            level="h2"
            className="text-3xl leading-10 text-ui-fg-subtle font-normal"
          >
            {subtitle}
          </Heading>
        </span>
        <a href={cta.href}>
          <Button variant="secondary">{cta.text}</Button>
        </a>
      </div>
    </div>
  )
}

export default PromoHero
