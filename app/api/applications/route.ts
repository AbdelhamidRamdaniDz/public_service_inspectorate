import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { emailService } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Generate tracking number
    const trackingNumber = "REQ" + Date.now().toString().slice(-8)

    // Extract form data
    const applicationData = {
      id: trackingNumber,
      fullName: formData.get("fullName") as string,
      nationalId: formData.get("nationalId") as string,
      birthDate: formData.get("birthDate") as string,
      birthPlace: formData.get("birthPlace") as string,
      address: formData.get("address") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      certificateType: formData.get("certificateType") as string,
      institutionName: formData.get("institutionName") as string,
      graduationDate: formData.get("graduationDate") as string,
      specialization: formData.get("specialization") as string,
      submissionDate: new Date().toISOString().split("T")[0],
      status: "received",
      reviewerNotes: "",
      estimatedCompletion: "",
      resultSentByEmail: false,
      inspector: "",
      lastUpdated: new Date().toISOString().split("T")[0],
      archived: false,
      documents: [], // Handle file uploads separately
    }

    // Validate required fields
    const requiredFields = ["fullName", "nationalId", "email", "certificateType", "institutionName", "specialization"]
    for (const field of requiredFields) {
      if (!applicationData[field as keyof typeof applicationData]) {
        return NextResponse.json({ success: false, message: `الحقل ${field} مطلوب` }, { status: 400 })
      }
    }

    // Save application to database
    await db.saveApplication(applicationData)

    // Send confirmation email
    try {
      await emailService.sendEmail({
        to: applicationData.email,
        subject: `تأكيد استلام طلب معادلة الشهادة - ${trackingNumber}`,
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif;">
            <h2>تأكيد استلام الطلب</h2>
            <p>عزيزي/عزيزتي ${applicationData.fullName}،</p>
            <p>تم استلام طلب معادلة الشهادة الخاص بك بنجاح.</p>
            <p><strong>رقم الطلب:</strong> ${trackingNumber}</p>
            <p><strong>تاريخ التقديم:</strong> ${applicationData.submissionDate}</p>
            <p>يمكنك تتبع حالة طلبك باستخدام رقم الطلب ورقم التعريف الوطني.</p>
            <p>مع تحيات مفتشية الوظيفة العمومية</p>
          </div>
        `,
      })
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError)
    }

    return NextResponse.json({
      success: true,
      trackingNumber,
      message: "تم تقديم الطلب بنجاح",
    })
  } catch (error) {
    console.error("Application submission error:", error)
    return NextResponse.json({ success: false, message: "فشل في تقديم الطلب" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const trackingNumber = searchParams.get("tracking")
    const nationalId = searchParams.get("nationalId")

    if (trackingNumber && nationalId) {
      const application = await db.getApplicationByTrackingAndNationalId(trackingNumber, nationalId)

      if (application) {
        return NextResponse.json({ success: true, data: application })
      } else {
        return NextResponse.json({ success: false, message: "لم يتم العثور على الطلب" }, { status: 404 })
      }
    }

    // Return all applications (for admin)
    const applications = await db.getApplications()
    return NextResponse.json({ success: true, data: applications })
  } catch (error) {
    console.error("Get applications error:", error)
    return NextResponse.json({ success: false, message: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
