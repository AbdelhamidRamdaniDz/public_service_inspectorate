import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { requireAuth, hashPassword } from "@/lib/auth"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const updates = await request.json()

    // If password is being updated, hash it
    if (updates.password) {
      updates.password = await hashPassword(updates.password)
    }

    const updatedInspector = await db.updateInspector(params.id, updates)

    if (!updatedInspector) {
      return NextResponse.json({ success: false, message: "لم يتم العثور على المفتش" }, { status: 404 })
    }

    // Remove password from response
    const { password, ...safeInspector } = updatedInspector

    return NextResponse.json({
      success: true,
      data: safeInspector,
      message: "تم تحديث المفتش بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Update inspector error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request)

    if (user.role !== "مدير النظام") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 403 })
    }

    const success = await db.deleteInspector(params.id)

    if (!success) {
      return NextResponse.json({ success: false, message: "لم يتم العثور على المفتش" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "تم حذف المفتش بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Delete inspector error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
