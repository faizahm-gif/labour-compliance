import { ATTENDANCE, WORKERS } from "@/lib/mock-data"
import { PageHeader } from "@/components/page-header"
import { WorkersTable } from "@/components/modules/workers-table"
import { AttendanceTable } from "@/components/modules/attendance-table"
import { PayrollPanel } from "@/components/modules/payroll-panel"
import { PaymentsPanel } from "@/components/modules/payments-panel"
import {
  AssessmentList,
  AuditList,
  ContractorCard,
  GrievanceList,
  ProjectCard,
  WageRatesTable,
} from "@/components/modules/simple-lists"

export function WorkersPage() {
  return (
    <>
      <PageHeader
        title="Workers"
        description="Age is computed from date of birth. Full Aadhaar is never stored — last 4 digits only."
      />
      <WorkersTable rows={WORKERS} />
    </>
  )
}

export function AttendancePage() {
  return (
    <>
      <PageHeader
        title="Attendance"
        description="Offline punches sync later. Locked days cannot be edited after payroll approval."
      />
      <AttendanceTable rows={ATTENDANCE} />
    </>
  )
}

export function PayrollPage({ canApprove }: { canApprove?: boolean }) {
  return (
    <>
      <PageHeader
        title="Payroll"
        description="Worked example from the product spec. Amounts are integer paise."
      />
      <PayrollPanel canApprove={canApprove} />
    </>
  )
}

export function PaymentsPage(props: {
  canReview?: boolean
  canConfirm?: boolean
}) {
  return (
    <>
      <PageHeader
        title="Wage payments"
        description="A screenshot is a claim, not proof. Verification is a rules engine, not a language model."
      />
      <PaymentsPanel {...props} />
    </>
  )
}

export function ContractorsPage() {
  return (
    <>
      <PageHeader
        title="Contractors"
        description="An expired licence blocks new worker assignment."
      />
      <ContractorCard />
    </>
  )
}

export function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects and sites" />
      <ProjectCard />
    </>
  )
}

export function WagesPage() {
  return (
    <>
      <PageHeader
        title="Wage rates"
        description="Telangana seed from G.O.Ms.No.6 (30 May 2026). Confirm official rates before go-live. Rates are data with effective dates."
      />
      <WageRatesTable />
    </>
  )
}

export function GrievancesPage() {
  return (
    <>
      <PageHeader title="Grievances" description="Central rules: committee, 30-day disposal." />
      <GrievanceList />
    </>
  )
}

export function AssessmentsPage() {
  return (
    <>
      <PageHeader
        title="Skill assessments"
        description="Final score = 30% oral/picture + 70% practical. Assessor confirms the category."
      />
      <AssessmentList />
    </>
  )
}

export function AuditPage() {
  return (
    <>
      <PageHeader title="Audit log" description="Every approval and money change belongs here." />
      <AuditList />
    </>
  )
}

export function UsersPage() {
  return (
    <>
      <PageHeader
        title="Users and roles"
        description="Permissions are enforced by the API and database, not by hiding buttons."
      />
      <p className="text-sm text-muted-foreground">
        User administration waits for the auth service. Demo accounts are selected on the login
        screen.
      </p>
    </>
  )
}

export function InvoicesPage() {
  return (
    <>
      <PageHeader
        title="Company to contractor invoices"
        description="Invoice wage lines must trace to payslips. Billed worker-days cannot exceed approved days."
      />
      <p className="text-sm">
        Invoice INV-2026-11-REDDY is generated from locked payroll run-2026-11 (wages + employer
        contributions + service charge + GST).
      </p>
    </>
  )
}
