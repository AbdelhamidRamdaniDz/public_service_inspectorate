import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { requireAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const settings = await db.getSettings()

    return NextResponse.json({
      success: true,
      data: settings,
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Get settings error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const settingsData = await request.json()

    const updatedSettings = await db.saveSettings({
      ...settingsData,
      lastUpdated: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      data: updatedSettings,
      message: "تم حفظ الإعدادات بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Update settings error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
