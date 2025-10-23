import { type NextRequest, NextResponse } from "next/server"
import { emailService } from "@/lib/email"
import { requireAuth } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = requireAuth(request)
    const { to, subject, html, applicationId, status, notes } = await request.json()

    let success = false

    if (applicationId && status) {
      // Send application status email
      success = await emailService.sendApplicationStatusEmail(applicationId, status, notes)
    } else if (to && subject && html) {
      // Send custom email
      success = await emailService.sendEmail({ to, subject, html })
    } else {
      return NextResponse.json({ success: false, message: "بيانات البريد الإلكتروني غير مكتملة" }, { status: 400 })
    }

    if (success) {
      return NextResponse.json({
        success: true,
        message: "تم إرسال البريد الإلكتروني بنجاح",
      })
    } else {
      return NextResponse.json({ success: false, message: "فشل في إرسال البريد الإلكتروني" }, { status: 500 })
    }
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "غير مصرح" }, { status: 401 })
    }

    console.error("Send email error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
