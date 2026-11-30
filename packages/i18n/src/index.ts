import type { Locale } from "@shramsetu/contracts"
import { en, type Messages } from "./en"
import { hi } from "./hi"
import { te } from "./te"

export type { Messages } from "./en"

export const messages: Record<Locale, Messages> = { en, hi, te }

export function t(locale: Locale): Messages {
  return messages[locale] ?? en
}

export { en, hi, te }
