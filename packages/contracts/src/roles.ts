export const ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "HR",
  "FINANCE",
  "PM",
  "SUPERVISOR",
  "CONTRACTOR",
  "LABOURER",
  "AUDITOR",
  "ASSESSOR",
] as const

export type Role = (typeof ROLES)[number]

export const ROLE_HOME: Record<Role, string> = {
  SUPER_ADMIN: "/admin",
  ADMIN: "/admin",
  HR: "/hr",
  FINANCE: "/finance",
  PM: "/pm",
  SUPERVISOR: "/supervisor",
  CONTRACTOR: "/contractor",
  LABOURER: "/labour",
  AUDITOR: "/auditor",
  ASSESSOR: "/assessor",
}

export const ROLE_LABEL: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Company Admin",
  HR: "HR",
  FINANCE: "Finance",
  PM: "Project Manager",
  SUPERVISOR: "Site Supervisor",
  CONTRACTOR: "Contractor",
  LABOURER: "Labourer",
  AUDITOR: "Auditor",
  ASSESSOR: "Assessor",
}

export type PermissionAction = "C" | "R" | "U" | "A"

export type Resource =
  | "worker"
  | "contractor"
  | "project"
  | "attendance"
  | "wage_rate"
  | "payroll"
  | "company_payment"
  | "wage_payment"
  | "assessment"
  | "grievance"
  | "audit_log"

/** UI matrix only. The API and database MUST enforce the real rules. */
export const UI_PERMISSIONS: Record<
  Exclude<Role, "SUPER_ADMIN" | "AUDITOR" | "ASSESSOR">,
  Partial<Record<Resource, PermissionAction[]>>
> = {
  ADMIN: {
    worker: ["R"],
    contractor: ["C", "R", "U", "A"],
    project: ["C", "R", "U"],
    attendance: ["R"],
    wage_rate: ["C", "R", "U", "A"],
    payroll: ["R"],
    company_payment: ["R"],
    wage_payment: ["R"],
    assessment: ["R"],
    grievance: ["R"],
    audit_log: ["R"],
  },
  HR: {
    worker: ["C", "R", "U", "A"],
    contractor: ["C", "R", "U"],
    project: ["R"],
    attendance: ["R"],
    wage_rate: ["C", "R"],
    payroll: ["C", "R"],
    wage_payment: ["R"],
    assessment: ["C", "R", "A"],
    grievance: ["R", "U", "A"],
  },
  FINANCE: {
    worker: ["R"],
    contractor: ["R"],
    project: ["R"],
    attendance: ["R"],
    wage_rate: ["R"],
    payroll: ["R", "A"],
    company_payment: ["C", "R", "U", "A"],
    wage_payment: ["R", "U", "A"],
    grievance: ["R"],
  },
  PM: {
    worker: ["R"],
    contractor: ["R"],
    project: ["R", "U"],
    attendance: ["R", "A"],
    wage_rate: ["R"],
    payroll: ["A"],
    company_payment: ["R"],
    wage_payment: ["R"],
    assessment: ["R"],
    grievance: ["R", "U"],
  },
  SUPERVISOR: {
    worker: ["R"],
    project: ["R"],
    attendance: ["C", "R", "U"],
    assessment: ["R"],
    grievance: ["C", "R"],
  },
  CONTRACTOR: {
    worker: ["C", "R", "U"],
    contractor: ["R", "U"],
    project: ["R"],
    attendance: ["R"],
    wage_rate: ["R"],
    payroll: ["R"],
    company_payment: ["R"],
    wage_payment: ["C", "R"],
    assessment: ["R"],
    grievance: ["C", "R"],
  },
  LABOURER: {
    worker: ["R"],
    project: ["R"],
    attendance: ["R"],
    wage_rate: ["R"],
    payroll: ["R"],
    wage_payment: ["R"],
    assessment: ["R"],
    grievance: ["C", "R"],
  },
}

export function canSee(role: Role, resource: Resource): boolean {
  if (role === "SUPER_ADMIN" || role === "AUDITOR") return true
  if (role === "ASSESSOR") return resource === "assessment"
  const actions = UI_PERMISSIONS[role][resource]
  return Boolean(actions && actions.length > 0)
}
