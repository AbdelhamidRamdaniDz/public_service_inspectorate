import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { requireAuth } from "@/lib/auth"
import { emailService } from "@/lib/email"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request)
    const { status, notes } = await request.json()

    if (!status) {
      return NextResponse.json({ success: false, message: "الحالة مطلوبة" }, { status: 400 })
    }

    const updates = {
      status,
      reviewerNotes: notes || "",
      inspector: user.fullName,
      lastUpdated: new Date().toISOString().split("T")[0],
    }

    const updatedApplication = await db.updateApplication(params.id, updates)

    if (!updatedApplication) {
      return NextResponse.json({ success: false, message: "لم يتم العثور على الطلب" }, { status: 404 })
    }

    // Send status update email
    try {
      await emailService.sendApplicationStatusEmail(params.id, status, notes)
      await db.updateApplication(params.id, { resultSentByEmail: true })
    } catch (emailError) {
      console.error("Failed to send status email:", emailError)
    }

    return NextResponse.json({
      success: true,
      data: updatedApplication,
      message: "تم تحديث الطلب بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Update application error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request)
    const updates = await request.json()

    const updatedApplication = await db.updateApplication(params.id, {
      ...updates,
      lastUpdated: new Date().toISOString().split("T")[0],
    })

    if (!updatedApplication) {
      return NextResponse.json({ success: false, message: "لم يتم العثور على الطلب" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: updatedApplication,
      message: "تم تحديث الطلب بنجاح",
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Patch application error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
