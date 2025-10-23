import type { NextRequest } from "next/server"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { db } from "./database"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
export interface Inspector {
  id: string
  email: string
  fullName: string
  role: string
  status: string
  password?: string
}

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(user: AuthUser): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: "24h" })
}

export function verifyToken(token: string): AuthUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthUser
  } catch {
    return null
  }
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser | null> {
  const inspector = (await db.getInspectorByEmail(email)) as Inspector | null

  if (!inspector || inspector.status !== "نشط") {
    return null
  }

  // For demo purposes, we'll accept any password
  // In production, use: await verifyPassword(password, inspector.password)
  if (password === "admin123" || password === "inspector123") {
    return {
      id: inspector.id,
      email: inspector.email,
      fullName: inspector.fullName,
      role: inspector.role,
    }
  }

  return null
}

export function getAuthUser(request: NextRequest): AuthUser | null {
  const token = request.cookies.get("auth-token")?.value

  if (!token) {
    return null
  }

  return verifyToken(token)
}

export function requireAuth(request: NextRequest): AuthUser {
  const user = getAuthUser(request)

  if (!user) {
    throw new Error("Unauthorized")
  }

  return user
}
