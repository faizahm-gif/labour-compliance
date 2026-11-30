export const WORKER_STATUSES = [
  "DRAFT",
  "KYC_PENDING",
  "ASSESSMENT_PENDING",
  "INDUCTION_PENDING",
  "ACTIVE",
  "REJECTED",
  "SUSPENDED",
  "EXITED",
] as const
export type WorkerStatus = (typeof WORKER_STATUSES)[number]

export const SKILL_CATEGORIES = [
  "UNSKILLED",
  "SEMI_SKILLED",
  "SKILLED",
  "HIGHLY_SKILLED",
] as const
export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export const TRADES = [
  "mason",
  "bar_bender",
  "carpenter",
  "electrician",
  "plumber",
  "painter",
  "welder",
  "helper",
  "other",
] as const
export type Trade = (typeof TRADES)[number]

export const ATTENDANCE_STATUSES = [
  "PRESENT",
  "HALF_DAY",
  "ABSENT",
  "WEEKLY_OFF",
  "HOLIDAY",
  "LEAVE",
] as const
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number]

export const PAYROLL_STATUSES = [
  "DRAFT",
  "CALCULATED",
  "PM_APPROVED",
  "FINANCE_APPROVED",
  "PARTLY_PAID",
  "PAID",
  "CANCELLED",
] as const
export type PayrollStatus = (typeof PAYROLL_STATUSES)[number]

export const PAYMENT_MODES = ["PAYOUT", "BANK", "UPI", "CASH"] as const
export type PaymentMode = (typeof PAYMENT_MODES)[number]

export const PAYMENT_STATUSES = [
  "SUBMITTED",
  "AWAITING_EVIDENCE",
  "NEEDS_REVIEW",
  "VERIFIED",
  "CASH_APPROVED",
  "REJECTED",
  "DISPUTED",
  "REVERSED",
] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

export const LOCALES = ["en", "hi", "te"] as const
export type Locale = (typeof LOCALES)[number]
