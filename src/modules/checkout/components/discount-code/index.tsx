"use client"

import { Badge, Heading, Input, Label, Text } from "@medusajs/ui"
import React from "react"

import { applyPromotions } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import Trash from "@modules/common/icons/trash"
import ErrorMessage from "../error-message"
import { SubmitButton } from "../submit-button"

type DiscountCodeProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

const DiscountCode: React.FC<DiscountCodeProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  const { promotions = [] } = cart

  const isExpired = (promotion: HttpTypes.StorePromotion) => {
    return promotion.ends_at ? new Date(promotion.ends_at) < new Date() : false
  }

  const isExpiringSoon = (promotion: HttpTypes.StorePromotion) => {
    if (!promotion.ends_at) {
      return false
    }

    const now = new Date()
    const ends = new Date(promotion.ends_at)
    const diff = ends.getTime() - now.getTime()
    const days = diff / (1000 * 60 * 60 * 24)

    return days > 0 && days <= 3
  }

  React.useEffect(() => {
    const expired = promotions.filter((p) => isExpired(p) && p.code)
    if (expired.length > 0) {
      const validCodes = promotions
        .filter((p) => p.code && !isExpired(p))
        .map((p) => p.code!)
      applyPromotions(validCodes)
      setErrorMessage("Some promotion codes have expired and were removed")
    }
  }, [promotions])

  const removePromotionCode = async (code: string) => {
    const validPromotions = promotions.filter(
      (promotion) => promotion.code !== code && !isExpired(promotion)
    )

    await applyPromotions(validPromotions.map((p) => p.code!))
  }

  const addPromotionCode = async (formData: FormData) => {
    setErrorMessage("")

    const code = formData.get("code")
    if (!code) {
      return
    }
    const input = document.getElementById("promotion-input") as HTMLInputElement
    const codes = promotions
      .filter((p) => p.code && !isExpired(p))
      .map((p) => p.code!)
    codes.push(code.toString())

    try {
      await applyPromotions(codes)
    } catch (e: any) {
      setErrorMessage(e.message)
    }

    if (input) {
      input.value = ""
    }
  }

  return (
    <div className="w-full bg-white flex flex-col">
      <div className="txt-medium">
        <form action={(a) => addPromotionCode(a)} className="w-full mb-5">
          <Label className="flex gap-x-1 my-2 items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="txt-medium text-ui-fg-interactive hover:text-ui-fg-interactive-hover"
              data-testid="add-discount-button"
            >
              Add Promotion Code(s)
            </button>

            {/* <Tooltip content="You can add multiple promotion codes">
              <InformationCircleSolid color="var(--fg-muted)" />
            </Tooltip> */}
          </Label>

          {isOpen && (
            <>
              <div className="flex w-full gap-x-2">
                <Input
                  className="size-full"
                  id="promotion-input"
                  name="code"
                  type="text"
                  autoFocus={false}
                  data-testid="discount-input"
                />
                <SubmitButton
                  variant="secondary"
                  data-testid="discount-apply-button"
                >
                  Apply
                </SubmitButton>
              </div>

              <ErrorMessage
                error={errorMessage}
                data-testid="discount-error-message"
              />
            </>
          )}
        </form>

        {promotions.filter((p) => !isExpired(p)).length > 0 && (
          <div className="w-full flex items-center">
            <div className="flex flex-col w-full">
              <Heading className="txt-medium mb-2">
                Promotion(s) applied:
              </Heading>

              {promotions
                .filter((p) => !isExpired(p))
                .map((promotion) => {
                  const expiringSoon = isExpiringSoon(promotion)

                  return (
                    <div
                      key={promotion.id}
                      className="flex items-center justify-between w-full max-w-full mb-2"
                      data-testid="discount-row"
                    >
                      <div className="flex flex-col w-4/5 pr-1">
                        <Text
                          className="flex gap-x-1 items-baseline txt-small-plus truncate"
                          data-testid="discount-code"
                        >
                          <Badge
                            color={promotion.is_automatic ? "green" : "grey"}
                            size="small"
                          >
                            {promotion.code}
                          </Badge>{" "}
                          (
                          {promotion.application_method?.value !== undefined &&
                            promotion.application_method.currency_code !==
                              undefined && (
                              <>
                                {promotion.application_method.type ===
                                "percentage"
                                  ? `${promotion.application_method.value}%`
                                  : convertToLocale({
                                      amount:
                                        promotion.application_method.value,
                                      currency_code:
                                        promotion.application_method
                                          .currency_code,
                                    })}
                              </>
                            )}
                          )
                        </Text>
                        {promotion.ends_at && (
                          <Text className="txt-small text-ui-fg-subtle">
                            {`Expires on ${new Date(
                              promotion.ends_at
                            ).toLocaleDateString()}`}
                            {expiringSoon && " (expiring soon)"}
                          </Text>
                        )}
                      </div>
                      {!promotion.is_automatic && (
                        <button
                          className="flex items-center"
                          onClick={() => {
                            if (!promotion.code) {
                              return
                            }

                            removePromotionCode(promotion.code)
                          }}
                          data-testid="remove-discount-button"
                        >
                          <Trash size={14} />
                          <span className="sr-only">
                            Remove discount code from order
                          </span>
                        </button>
                      )}
                    </div>
                  )
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscountCode
