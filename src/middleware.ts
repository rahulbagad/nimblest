import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // API routes: pass through
  if (pathname.startsWith('/api/')) {
    return NextResponse.next()
  }

  // Dashboard: require auth
  if (pathname.startsWith('/dashboard')) {
    const token = req.cookies.get('nimantran_token')?.value
    if (!token) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  // Only match /dashboard/* and /api/* — public [slug] routes (e.g. /rahul-weds-priya) are
  // intentionally excluded so they pass through without any middleware
  matcher: ['/dashboard/:path*', '/api/:path*'],
}
