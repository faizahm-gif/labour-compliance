import { LabourHome } from "@/components/labour-home"
import { requireSession } from "@/lib/auth"

export default async function Page() {
  const session = await requireSession()
  return <LabourHome session={session} />
}
