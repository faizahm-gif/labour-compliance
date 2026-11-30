/** Integer paise. Never use floating point for stored money. */

export type Paise = bigint

const ZERO = BigInt(0)
const HUNDRED = BigInt(100)

export function paise(n: number | string | bigint): Paise {
  if (typeof n === "bigint") return n
  if (typeof n === "number") {
    if (!Number.isInteger(n)) {
      throw new Error("paise() requires an integer")
    }
    return BigInt(n)
  }
  return BigInt(n)
}

export function formatInrFromPaise(amount: Paise): string {
  const negative = amount < ZERO
  const abs = negative ? -amount : amount
  const rupees = abs / HUNDRED
  const remainder = abs % HUNDRED
  const grouped = rupees.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return `${negative ? "-" : ""}₹${grouped}.${remainder.toString().padStart(2, "0")}`
}

export function rupeesToPaise(rupees: number, paisePart = 0): Paise {
  if (!Number.isInteger(rupees) || !Number.isInteger(paisePart)) {
    throw new Error("rupeesToPaise requires integers")
  }
  if (paisePart < 0 || paisePart > 99) {
    throw new Error("paisePart must be 0–99")
  }
  const sign = rupees < 0 ? BigInt(-1) : BigInt(1)
  return sign * (BigInt(Math.abs(rupees)) * HUNDRED + BigInt(paisePart))
}
