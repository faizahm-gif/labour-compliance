import type { ReactNode } from "react"
import Link from "next/link"
import { t } from "@shramsetu/i18n"
import { ROLE_LABEL } from "@shramsetu/contracts"
import { signOut } from "@/lib/actions"
import type { Session } from "@/lib/auth"
import { navFor } from "@/lib/nav"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function AppShell({
  session,
  children,
}: {
  session: Session
  children: ReactNode
}) {
  const copy = t(session.locale)
  const items = navFor(session.role)
  const labour = session.role === "LABOURER"

  return (
    <div className="flex min-h-full flex-1 bg-background">
      <aside
        className={
          labour
            ? "hidden"
            : "hidden w-60 shrink-0 border-r bg-sidebar p-4 md:flex md:flex-col"
        }
      >
        <div className="px-1">
          <p className="font-heading text-lg font-semibold">{copy.appName}</p>
          <p className="text-xs text-muted-foreground">
            {ROLE_LABEL[session.role]}
          </p>
        </div>
        <Separator className="my-4" />
        <nav className="flex flex-1 flex-col gap-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-1.5 text-sm hover:bg-sidebar-accent"
            >
              {copy.nav[item.key]}
            </Link>
          ))}
        </nav>
        <form action={signOut}>
          <Button variant="outline" className="w-full" type="submit">
            {copy.actions.signOut}
          </Button>
        </form>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b bg-amber-50 px-4 py-2 text-xs text-amber-950">
          {copy.mockBanner}
        </div>
        {labour ? (
          <header className="flex items-center justify-between border-b px-4 py-3">
            <p className="font-heading text-lg font-semibold">{copy.appName}</p>
            <form action={signOut}>
              <Button variant="ghost" type="submit">
                {copy.actions.signOut}
              </Button>
            </form>
          </header>
        ) : null}
        <main className={`flex-1 p-4 md:p-8 ${labour ? "max-w-lg mx-auto w-full" : ""}`}>
          {children}
        </main>
        {labour ? (
          <nav className="sticky bottom-0 grid grid-cols-4 gap-1 border-t bg-background p-2">
            {items.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-1 py-3 text-center text-xs font-medium hover:bg-muted"
              >
                {copy.nav[item.key]}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </div>
  )
}
