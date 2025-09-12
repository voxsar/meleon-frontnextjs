"use client"

import { useEffect, useState } from "react"
import { Button } from "@medusajs/ui"

interface BannerContent {
  message: string
  ctaText?: string
  ctaHref?: string
}

const getEnvContent = (): BannerContent | null => {
  const message = process.env.NEXT_PUBLIC_PROMO_BANNER_MESSAGE
  if (!message) {
    return null
  }

  return {
    message,
    ctaText: process.env.NEXT_PUBLIC_PROMO_BANNER_CTA_TEXT || undefined,
    ctaHref: process.env.NEXT_PUBLIC_PROMO_BANNER_CTA_LINK || undefined,
  }
}

const PromoBanner = () => {
  const [content, setContent] = useState<BannerContent | null>(getEnvContent())
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_PROMO_BANNER_API

    if (apiUrl) {
      fetch(apiUrl)
        .then((res) => res.json())
        .then((data: Partial<BannerContent>) => {
          setContent((prev) => ({ ...prev, ...data }))
        })
        .catch(() => {})
    }
  }, [])

  if (!visible || !content) {
    return null
  }

  return (
    <div className="bg-ui-bg-subtle border-b border-ui-border-base p-4 flex items-center justify-between">
      <span className="text-sm">{content.message}</span>
      <div className="flex items-center gap-4">
        {content.ctaText && content.ctaHref && (
          <a href={content.ctaHref}>
            <Button variant="secondary" size="small">
              {content.ctaText}
            </Button>
          </a>
        )}
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss banner"
          className="text-ui-fg-subtle text-xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default PromoBanner
