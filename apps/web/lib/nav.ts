import type { Role } from "@shramsetu/contracts"

export type NavItem = {
  href: string
  key:
    | "home"
    | "workers"
    | "contractors"
    | "projects"
    | "attendance"
    | "wages"
    | "payroll"
    | "invoices"
    | "payments"
    | "assessments"
    | "grievances"
    | "audit"
    | "users"
    | "payslips"
    | "today"
    | "documents"
    | "calendar"
}

const staff = (base: string): NavItem[] => [
  { href: base, key: "home" },
  { href: `${base}/workers`, key: "workers" },
  { href: `${base}/contractors`, key: "contractors" },
  { href: `${base}/projects`, key: "projects" },
  { href: `${base}/attendance`, key: "attendance" },
  { href: `${base}/wages`, key: "wages" },
  { href: `${base}/payroll`, key: "payroll" },
  { href: `${base}/payments`, key: "payments" },
  { href: `${base}/assessments`, key: "assessments" },
  { href: `${base}/grievances`, key: "grievances" },
]

export function navFor(role: Role): NavItem[] {
  switch (role) {
    case "SUPER_ADMIN":
    case "ADMIN":
      return [
        ...staff("/admin"),
        { href: "/admin/users", key: "users" },
        { href: "/admin/audit", key: "audit" },
      ]
    case "HR":
      return staff("/hr")
    case "FINANCE":
      return [
        { href: "/finance", key: "home" },
        { href: "/finance/payroll", key: "payroll" },
        { href: "/finance/invoices", key: "invoices" },
        { href: "/finance/payments", key: "payments" },
        { href: "/finance/grievances", key: "grievances" },
      ]
    case "PM":
      return [
        { href: "/pm", key: "home" },
        { href: "/pm/projects", key: "projects" },
        { href: "/pm/attendance", key: "attendance" },
        { href: "/pm/payroll", key: "payroll" },
        { href: "/pm/grievances", key: "grievances" },
      ]
    case "SUPERVISOR":
      return [
        { href: "/supervisor", key: "home" },
        { href: "/supervisor/attendance", key: "attendance" },
        { href: "/supervisor/workers", key: "workers" },
        { href: "/supervisor/grievances", key: "grievances" },
      ]
    case "CONTRACTOR":
      return [
        { href: "/contractor", key: "home" },
        { href: "/contractor/workers", key: "workers" },
        { href: "/contractor/attendance", key: "attendance" },
        { href: "/contractor/payroll", key: "payroll" },
        { href: "/contractor/payments", key: "payments" },
        { href: "/contractor/grievances", key: "grievances" },
      ]
    case "LABOURER":
      return [
        { href: "/labour", key: "today" },
        { href: "/labour/attendance", key: "calendar" },
        { href: "/labour/payslip", key: "payslips" },
        { href: "/labour/payment", key: "payments" },
        { href: "/labour/grievance", key: "grievances" },
      ]
    case "AUDITOR":
      return [
        { href: "/auditor", key: "home" },
        { href: "/auditor/workers", key: "workers" },
        { href: "/auditor/payroll", key: "payroll" },
        { href: "/auditor/payments", key: "payments" },
        { href: "/auditor/audit", key: "audit" },
      ]
    case "ASSESSOR":
      return [
        { href: "/assessor", key: "home" },
        { href: "/assessor/assessments", key: "assessments" },
      ]
  }
}
