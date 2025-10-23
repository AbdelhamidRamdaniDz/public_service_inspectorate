import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { db } from "./lib/database"

export async function middleware(request: NextRequest) {
  // Initialize database on first request
  if (request.nextUrl.pathname.startsWith("/api")) {
    try {
      await db.initialize()
    } catch (error) {
      console.error("Database initialization error:", error)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/api/:path*",
}
