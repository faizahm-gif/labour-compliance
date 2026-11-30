import { formatInrFromPaise, type Paise } from "@shramsetu/contracts"

export function MoneyText({ paise }: { paise: Paise | number | string }) {
  const value = typeof paise === "bigint" ? paise : BigInt(paise)
  return <span className="font-mono tabular-nums">{formatInrFromPaise(value)}</span>
}
