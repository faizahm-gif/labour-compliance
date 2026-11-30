import { LOCALES, ROLE_LABEL, ROLES } from "@shramsetu/contracts"
import { t } from "@shramsetu/i18n"
import { signInDemo } from "@/lib/actions"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const copy = t("en")
  return (
    <main className="mx-auto flex min-h-full w-full max-w-lg flex-1 flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium text-muted-foreground">{copy.appName}</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold">{copy.login.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{copy.login.subtitle}</p>
      <form action={signInDemo} className="mt-8 space-y-4">
        <label className="block text-sm font-medium">
          {copy.login.chooseRole}
          <select
            name="role"
            className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            defaultValue="HR"
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABEL[role]}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          {copy.login.language}
          <select
            name="locale"
            className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            defaultValue="en"
          >
            {LOCALES.map((locale) => (
              <option key={locale} value={locale}>
                {locale}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" className="h-10 w-full">
          {copy.login.continue}
        </Button>
      </form>
    </main>
  )
}
