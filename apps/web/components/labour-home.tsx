import { t } from "@shramsetu/i18n"
import { EXAMPLE_PAYSLIP } from "@/lib/mock-data"
import type { Session } from "@/lib/auth"
import { AudioHelp } from "@/components/audio-help"
import { MoneyText } from "@/components/money-text"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"
import Link from "next/link"

export function LabourHome({ session }: { session: Session }) {
  const copy = t(session.locale)
  const spoken = `${copy.labour.present}. ${copy.labour.earnings}.`

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">{session.displayName}</p>
        <h1 className="font-heading text-3xl font-semibold">
          {copy.labour.todayTitle}
        </h1>
      </div>
      <AudioHelp
        text={spoken}
        lang={session.locale}
        label={copy.actions.listen}
      />
      <div className="rounded-2xl bg-primary px-5 py-8 text-primary-foreground">
        <p className="text-lg">{copy.labour.present}</p>
        <p className="mt-4 text-sm opacity-80">{copy.labour.earnings}</p>
        <p className="mt-1 text-3xl font-semibold">
          <MoneyText paise={EXAMPLE_PAYSLIP.netPaise} />
        </p>
      </div>
      <div className="grid gap-3">
        <Link
          href="/labour/payslip"
          className={cn(buttonVariants({ size: "lg" }), "h-14 text-base")}
        >
          {copy.labour.payslip}
        </Link>
        <Link
          href="/labour/payment"
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "h-14 text-base",
          )}
        >
          {copy.labour.confirmPay}
        </Link>
        <Link
          href="/labour/grievance"
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "h-14 text-base",
          )}
        >
          {copy.labour.grievance}
        </Link>
      </div>
    </div>
  )
}
