"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  LOCALES,
  ROLE_HOME,
  ROLES,
  type Locale,
  type Role,
} from "@shramsetu/contracts"
import { SESSION_COOKIE, type Session } from "@/lib/auth"
import { COMPANY, CONTRACTOR, WORKERS } from "@/lib/mock-data"

const DEMO_NAMES: Record<Role, string> = {
  SUPER_ADMIN: "Platform operator",
  ADMIN: "Meera Rao",
  HR: "Anitha Reddy",
  FINANCE: "Karthik Iyer",
  PM: "Vikram Rao",
  SUPERVISOR: "Nagesh",
  CONTRACTOR: "Srinivas Reddy",
  LABOURER: "Ramesh Kumar",
  AUDITOR: "Priya Menon",
  ASSESSOR: "Farooq Shaik",
}

export async function signInDemo(formData: FormData) {
  const role = String(formData.get("role")) as Role
  const locale = String(formData.get("locale") ?? "en") as Locale
  if (!ROLES.includes(role) || !LOCALES.includes(locale)) {
    throw new Error("Invalid demo sign-in")
  }

  const session: Session = {
    userId: `demo-${role.toLowerCase()}`,
    displayName: DEMO_NAMES[role],
    role,
    companyId: COMPANY.id,
    locale,
    contractorId:
      role === "CONTRACTOR" || role === "LABOURER" ? CONTRACTOR.id : undefined,
    workerId: role === "LABOURER" ? WORKERS[0].id : undefined,
  }

  const jar = await cookies()
  jar.set(SESSION_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  })
  redirect(ROLE_HOME[role])
}

export async function signOut() {
  const jar = await cookies()
  jar.delete(SESSION_COOKIE)
  redirect("/login")
}
