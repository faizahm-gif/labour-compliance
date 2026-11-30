import { ROLE_LABEL } from "@shramsetu/contracts"
import type { Session } from "@/lib/auth"
import { ATTENDANCE, PAYROLL_RUNS, WORKERS } from "@/lib/mock-data"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { MoneyText } from "@/components/money-text"

export function RoleHome({ session }: { session: Session }) {
  const present = ATTENDANCE.filter((row) => row.status === "PRESENT").length
  const exceptions = ATTENDANCE.filter((row) => row.exception).length
  const run = PAYROLL_RUNS[0]

  return (
    <>
      <PageHeader
        title={`${ROLE_LABEL[session.role]} home`}
        description={`Signed in as ${session.displayName}. Queues below are synthetic.`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Workers on site" value={WORKERS.length} />
        <StatCard label="Present (sample day)" value={present} />
        <StatCard label="Attendance exceptions" value={exceptions} />
        <StatCard
          label="Payroll net (example)"
          value={<MoneyText paise={run.netPaise} />}
          hint={run.period}
        />
      </div>
    </>
  )
}
