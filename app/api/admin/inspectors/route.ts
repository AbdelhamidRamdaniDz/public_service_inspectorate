import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { requireAuth, hashPassword } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const inspectors = await db.getInspectors()

    // Remove password from response
    const safeInspectors = inspectors.map(({ password, ...inspector }) => inspector)

    return NextResponse.json({
      success: true,
      data: safeInspectors,
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Get inspectors error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const { fullName, email, password, role } = await request.json()

    if (!fullName || !email || !password || !role) {
      return NextResponse.json({ success: false, message: "جميع الحقول مطلوبة" }, { status: 400 })
    }

    // Check if email already exists
    const existingInspector = await db.getInspectorByEmail(email)
    if (existingInspector) {
      return NextResponse.json({ success: false, message: "البريد الإلكتروني مستخدم بالفعل" }, { status: 400 })
    }

    const inspectors = await db.getInspectors()
    const newInspector = {
      id: `INS${String(inspectors.length + 1).padStart(3, "0")}`,
      fullName,
      email,
      password: await hashPassword(password),
      role,
      status: "نشط",
      reviewsCount: 0,
      joinDate: new Date().toISOString().split("T")[0],
      lastActive: "-",
    }

    await db.saveInspector(newInspector)

    // Remove password from response
    const { password: _, ...safeInspector } = newInspector

    return NextResponse.json({
      success: true,
      data: safeInspector,
      message: "تم إضافة المفتش بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Create inspector error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
