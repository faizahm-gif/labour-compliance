import {
  type AttendanceStatus,
  type PaymentStatus,
  type PayrollStatus,
  type SkillCategory,
  type WorkerStatus,
  paise,
} from "@shramsetu/contracts"

export const COMPANY = {
  id: "11111111-1111-4111-8111-111111111111",
  name: "Deccan Infra Pvt Ltd",
}

export const CONTRACTOR = {
  id: "22222222-2222-4222-8222-222222222222",
  legalName: "Reddy Earthworks",
  panMasked: "A****1234F",
  gstin: "36AAAAA0000A1Z5",
  licenceNo: "TS-CL-2025-441",
  licenceValidTo: "2027-03-31",
  workerLimit: 80,
}

export const PROJECT = {
  id: "33333333-3333-4333-8333-333333333333",
  code: "HYD-TWR-A",
  name: "Gachibowli Tower A",
  state: "Telangana",
  district: "Rangareddy",
}

export const SITE = {
  id: "44444444-4444-4444-8444-444444444444",
  name: "Tower A — basement & podium",
  wageZone: "I",
  geofenceM: 150,
}

export type WorkerRow = {
  id: string
  fullName: string
  dateOfBirth: string
  trade: string
  skillCategory: SkillCategory
  trainingRequired: boolean
  aadhaarLast4: string
  status: WorkerStatus
  contractorName: string
  siteName: string
  phoneMasked: string
}

export const WORKERS: WorkerRow[] = [
  {
    id: "w-ramesh",
    fullName: "Ramesh Kumar",
    dateOfBirth: "1994-02-11",
    trade: "mason",
    skillCategory: "SKILLED",
    trainingRequired: false,
    aadhaarLast4: "4412",
    status: "ACTIVE",
    contractorName: CONTRACTOR.legalName,
    siteName: SITE.name,
    phoneMasked: "•••• 3182",
  },
  {
    id: "w-lakshmi",
    fullName: "Lakshmi Bai",
    dateOfBirth: "1998-07-03",
    trade: "helper",
    skillCategory: "UNSKILLED",
    trainingRequired: false,
    aadhaarLast4: "9001",
    status: "ACTIVE",
    contractorName: CONTRACTOR.legalName,
    siteName: SITE.name,
    phoneMasked: "•••• 7720",
  },
  {
    id: "w-suresh",
    fullName: "Suresh Naik",
    dateOfBirth: "1988-11-22",
    trade: "bar_bender",
    skillCategory: "HIGHLY_SKILLED",
    trainingRequired: false,
    aadhaarLast4: "2288",
    status: "INDUCTION_PENDING",
    contractorName: CONTRACTOR.legalName,
    siteName: SITE.name,
    phoneMasked: "•••• 1044",
  },
  {
    id: "w-imran",
    fullName: "Imran Ali",
    dateOfBirth: "2001-04-19",
    trade: "electrician",
    skillCategory: "SEMI_SKILLED",
    trainingRequired: true,
    aadhaarLast4: "6610",
    status: "ASSESSMENT_PENDING",
    contractorName: CONTRACTOR.legalName,
    siteName: SITE.name,
    phoneMasked: "•••• 5591",
  },
]

export type AttendanceRow = {
  workerId: string
  workerName: string
  workDate: string
  status: AttendanceStatus
  otMinutes: number
  method: string
  locked: boolean
  exception?: string
}

export const ATTENDANCE: AttendanceRow[] = [
  {
    workerId: "w-ramesh",
    workerName: "Ramesh Kumar",
    workDate: "2026-11-28",
    status: "PRESENT",
    otMinutes: 90,
    method: "kiosk_qr",
    locked: false,
  },
  {
    workerId: "w-lakshmi",
    workerName: "Lakshmi Bai",
    workDate: "2026-11-28",
    status: "HALF_DAY",
    otMinutes: 0,
    method: "supervisor_phone",
    locked: false,
  },
  {
    workerId: "w-suresh",
    workerName: "Suresh Naik",
    workDate: "2026-11-28",
    status: "PRESENT",
    otMinutes: 0,
    method: "geofence_phone",
    locked: false,
    exception: "outside_geofence",
  },
  {
    workerId: "w-imran",
    workerName: "Imran Ali",
    workDate: "2026-11-28",
    status: "ABSENT",
    otMinutes: 0,
    method: "derived",
    locked: false,
  },
]

export const WAGE_RATES = [
  {
    state: "Telangana",
    zone: "I",
    skillCategory: "UNSKILLED" as SkillCategory,
    monthlyMinPaise: paise(1_600_000),
    source: "G.O.Ms.No.6 dated 30 May 2026",
    effective: "2026-05-30",
  },
  {
    state: "Telangana",
    zone: "I",
    skillCategory: "SEMI_SKILLED" as SkillCategory,
    monthlyMinPaise: paise(1_700_000),
    source: "G.O.Ms.No.6 dated 30 May 2026",
    effective: "2026-05-30",
  },
  {
    state: "Telangana",
    zone: "I",
    skillCategory: "SKILLED" as SkillCategory,
    monthlyMinPaise: paise(1_850_000),
    source: "G.O.Ms.No.6 dated 30 May 2026",
    effective: "2026-05-30",
  },
  {
    state: "Telangana",
    zone: "I",
    skillCategory: "HIGHLY_SKILLED" as SkillCategory,
    monthlyMinPaise: paise(2_000_000),
    source: "G.O.Ms.No.6 dated 30 May 2026",
    effective: "2026-05-30",
  },
]

export type PayrollRun = {
  id: string
  period: string
  status: PayrollStatus
  contractorName: string
  siteName: string
  workerCount: number
  grossPaise: bigint
  netPaise: bigint
}

export const PAYROLL_RUNS: PayrollRun[] = [
  {
    id: "run-2026-11",
    period: "2026-11-01 → 2026-11-30",
    status: "CALCULATED",
    contractorName: CONTRACTOR.legalName,
    siteName: SITE.name,
    workerCount: 1,
    grossPaise: paise(1_837_500),
    netPaise: paise(1_416_700),
  },
]

export const EXAMPLE_PAYSLIP = {
  id: "ps-ramesh-2026-11",
  runId: "run-2026-11",
  workerId: "w-ramesh",
  workerName: "Ramesh Kumar",
  dayUnits: "23.0 (22 full + 2 half)",
  dayRatePaise: paise(75_000),
  basePaise: paise(1_725_000),
  otPaise: paise(112_500),
  grossPaise: paise(1_837_500),
  pfPaise: paise(207_000),
  esiPaise: paise(13_800),
  advancePaise: paise(200_000),
  deductionsPaise: paise(420_800),
  netPaise: paise(1_416_700),
  ruleVersion: "tg-min-wage-2026-05-30 / pf-esi-2026-09",
}

export type PaymentRow = {
  id: string
  workerName: string
  amountPaise: bigint
  mode: "PAYOUT" | "BANK" | "UPI" | "CASH"
  utr: string | null
  status: PaymentStatus
  evidenceLevel: 1 | 2 | 3 | 4
}

export const PAYMENTS: PaymentRow[] = [
  {
    id: "pay-1",
    workerName: "Ramesh Kumar",
    amountPaise: paise(1_416_700),
    mode: "UPI",
    utr: "AXIS123456789",
    status: "NEEDS_REVIEW",
    evidenceLevel: 3,
  },
  {
    id: "pay-2",
    workerName: "Lakshmi Bai",
    amountPaise: paise(980_000),
    mode: "BANK",
    utr: "SBIN998877665",
    status: "AWAITING_EVIDENCE",
    evidenceLevel: 2,
  },
]

export const GRIEVANCES = [
  {
    id: "g-1",
    from: "Lakshmi Bai",
    subject: "Half-day marked after full shift",
    status: "OPEN",
    ageDays: 1,
  },
]

export const AUDIT = [
  {
    id: "a-1",
    action: "payroll.calculate",
    entity: "payroll_run",
    at: "2026-11-30T06:12:00+05:30",
    actor: "hr-demo",
  },
  {
    id: "a-2",
    action: "attendance.exception.flag",
    entity: "attendance_day",
    at: "2026-11-28T18:04:00+05:30",
    actor: "system",
  },
]
