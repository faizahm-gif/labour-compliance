import { Badge } from "@/components/ui/badge"

const TONE: Record<string, "default" | "secondary" | "destructive" | "outline"> =
  {
    ACTIVE: "default",
    PRESENT: "default",
    VERIFIED: "default",
    PAID: "default",
    FINANCE_APPROVED: "default",
    HALF_DAY: "secondary",
    CALCULATED: "secondary",
    AWAITING_EVIDENCE: "secondary",
    NEEDS_REVIEW: "outline",
    OPEN: "outline",
    ABSENT: "destructive",
    REJECTED: "destructive",
    DISPUTED: "destructive",
    CANCELLED: "destructive",
  }

export function StatusBadge({ value }: { value: string }) {
  return (
    <Badge variant={TONE[value] ?? "outline"} className="font-mono text-[11px]">
      {value.replaceAll("_", " ")}
    </Badge>
  )
}
