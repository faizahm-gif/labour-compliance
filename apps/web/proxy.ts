import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { ROLE_HOME } from "@shramsetu/contracts"
import { SESSION_COOKIE, type Session } from "@/lib/auth"

const PUBLIC_PATHS = new Set(["/", "/login"])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)

  const raw = request.cookies.get(SESSION_COOKIE)?.value
  let session: Session | null = null
  if (raw) {
    try {
      session = JSON.parse(raw) as Session
    } catch {
      session = null
    }
  }

  if (PUBLIC_PATHS.has(pathname)) {
    if (session && pathname === "/login") {
      return NextResponse.redirect(new URL(ROLE_HOME[session.role], request.url))
    }
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  const isApp =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/hr") ||
    pathname.startsWith("/finance") ||
    pathname.startsWith("/pm") ||
    pathname.startsWith("/supervisor") ||
    pathname.startsWith("/contractor") ||
    pathname.startsWith("/labour") ||
    pathname.startsWith("/auditor") ||
    pathname.startsWith("/assessor")

  if (!isApp) {
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
