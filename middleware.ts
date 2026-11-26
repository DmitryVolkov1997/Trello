import { NextRequest, NextResponse } from 'next/server'
import { PAGES } from './config/pages-routes'
import { EnumTokens } from './services/auth-token.service'

const protectedRoutes = ['/i']
const publicRoutes = ['/auth']

export function middleware(request: NextRequest) {
  const { url, cookies } = request
  const refreshToken = cookies.get(EnumTokens.REFRESH_TOKEN)?.value
  const path = request.nextUrl.pathname

  const matchesRoute = (route: string) => path === route || path.startsWith(`${route}/`)
  const isProtectedRoute = protectedRoutes.some(matchesRoute)
  const isPublicRoute = publicRoutes.some(matchesRoute)

  if (isProtectedRoute && !refreshToken) {
    return NextResponse.redirect(new URL('/auth', url))
  }

  if (isPublicRoute && refreshToken) {
    return NextResponse.redirect(new URL(PAGES.HOME, url))
  }

  if (isPublicRoute) {
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)']
}
