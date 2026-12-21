import { formatPrice } from "@/lib/billing/presentation";
import type { Locale } from "@/lib/i18n/locale";
import { insightsBoostMessages } from "@/lib/i18n/messages/company/insights-boosts";

// The ranking page says what the rail says about paid placement; it reads the English text until it reads the messages.
export const rankingBoostCopy = insightsBoostMessages("en").rankingBoostCopy;

export type BoostProduct = { sku: string; days: number; priceMinor: number; currency: string };

export function boostPriceLine(product: Pick<BoostProduct, "priceMinor" | "currency" | "days">, lang: Locale): string {
  return insightsBoostMessages(lang).priceLine(formatPrice(product.priceMinor, product.currency, lang), product.days);
}
