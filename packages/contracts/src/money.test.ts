import { describe, expect, it } from "vitest"
import { formatInrFromPaise, paise, rupeesToPaise } from "./money"

describe("formatInrFromPaise", () => {
  it("formats the CLAUDE.md worked example net", () => {
    expect(formatInrFromPaise(paise(1_416_700))).toBe("₹14,167.00")
  })

  it("pads paise", () => {
    expect(formatInrFromPaise(paise(101))).toBe("₹1.01")
    expect(formatInrFromPaise(paise(100))).toBe("₹1.00")
  })

  it("handles zero and negative", () => {
    expect(formatInrFromPaise(BigInt(0))).toBe("₹0.00")
    expect(formatInrFromPaise(BigInt(-500))).toBe("-₹5.00")
  })
})

describe("rupeesToPaise", () => {
  it("converts integers only", () => {
    expect(rupeesToPaise(750)).toBe(BigInt(75_000))
    expect(rupeesToPaise(137, 81)).toBe(BigInt(13_781))
  })
})
