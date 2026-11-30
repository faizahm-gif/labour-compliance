import Link from "next/link"
import { t } from "@shramsetu/i18n"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"

export default function HomePage() {
  const copy = t("en")
  return (
    <main className="mx-auto flex min-h-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <p className="text-sm font-medium text-muted-foreground">Telangana first</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight">
        {copy.appName}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">{copy.tagline}</p>
      <p className="mt-6 max-w-xl text-sm text-muted-foreground">{copy.mockBanner}</p>
      <div className="mt-10 flex gap-3">
        <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
          Open demo
        </Link>
      </div>
    </main>
  )
}
