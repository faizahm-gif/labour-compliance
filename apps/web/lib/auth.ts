import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  ROLE_HOME,
  type Locale,
  type Role,
} from "@shramsetu/contracts"

export const SESSION_COOKIE = "shramsetu.session"

export type Session = {
  userId: string
  displayName: string
  role: Role
  companyId: string
  contractorId?: string
  workerId?: string
  locale: Locale
}

export async function getSession(): Promise<Session | null> {
  const jar = await cookies()
  const raw = jar.get(SESSION_COOKIE)?.value
  if (!raw) return null
  try {
    return JSON.parse(raw) as Session
  } catch {
    return null
  }
}

export async function requireSession(): Promise<Session> {
  const session = await getSession()
  if (!session) redirect("/login")
  return session
}

export function homeFor(role: Role): string {
  return ROLE_HOME[role]
}
