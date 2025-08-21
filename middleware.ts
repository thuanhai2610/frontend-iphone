// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get('authToken')?.value;
  if (!token) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'default') as { role: string };
    if (payload.role !== 'admin') {
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  } catch (err) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ['/admin/:path*'],
};
