import type { ReactNode } from "react"
import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { ROLE_HOME } from "@shramsetu/contracts"
import { AppShell } from "@/components/app-shell"
import { requireSession } from "@/lib/auth"

const PREFIX: Record<string, keyof typeof ROLE_HOME> = {
  admin: "ADMIN",
  hr: "HR",
  finance: "FINANCE",
  pm: "PM",
  supervisor: "SUPERVISOR",
  contractor: "CONTRACTOR",
  labour: "LABOURER",
  auditor: "AUDITOR",
  assessor: "ASSESSOR",
}

export default async function DashLayout({
  children,
}: {
  children: ReactNode
}) {
  const session = await requireSession()
  const pathname = (await headers()).get("x-pathname") ?? ""
  const area = pathname.split("/").filter(Boolean)[0]
  const expected = PREFIX[area ?? ""]
  if (!expected) notFound()
  const allowed =
    session.role === expected ||
    (expected === "ADMIN" && session.role === "SUPER_ADMIN")
  if (!allowed) redirect(ROLE_HOME[session.role])

  return <AppShell session={session}>{children}</AppShell>
}
