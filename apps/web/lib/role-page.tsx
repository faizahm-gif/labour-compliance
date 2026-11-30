import { RoleHome } from "@/components/role-home"
import { requireSession } from "@/lib/auth"

export async function RoleHomePage() {
  const session = await requireSession()
  return <RoleHome session={session} />
}
