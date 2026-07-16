import { NextRequest, NextResponse } from "next/server"

/**
 * Auth HTTP Basic partagee (QG interne Matteo / Ella / Jarvis).
 * Identifiants dans les env Vercel : QG_USER / QG_PASSWORD.
 * Sans env configuree, tout est refuse (fail-closed).
 */
export function middleware(request: NextRequest) {
  const expectedUser = process.env.QG_USER
  const expectedPassword = process.env.QG_PASSWORD

  if (!expectedUser || !expectedPassword) {
    return new NextResponse("QG non configure (QG_USER / QG_PASSWORD absents).", { status: 503 })
  }

  const auth = request.headers.get("authorization")
  if (auth?.startsWith("Basic ")) {
    try {
      const [user, ...rest] = atob(auth.slice(6)).split(":")
      const password = rest.join(":")
      if (user === expectedUser && password === expectedPassword) {
        return NextResponse.next()
      }
    } catch {
      // en-tete malforme : retombe sur le 401 ci-dessous
    }
  }

  return new NextResponse("Authentification requise.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="QG OrientAI", charset="UTF-8"' },
  })
}

export const config = {
  // Tout proteger sauf les assets Next et le favicon.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
