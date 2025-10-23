import { type NextRequest, NextResponse } from "next/server"
import { saveFile, validateFile } from "@/lib/file-upload"
import { db } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const applicationId = formData.get("applicationId") as string

    if (!file) {
      return NextResponse.json({ success: false, message: "لم يتم اختيار ملف" }, { status: 400 })
    }

    // Get system settings for file validation
    const settings = await db.getSettings()
    const allowedTypes = settings?.system?.allowedFileTypes || ["pdf", "jpg", "jpeg", "png"]
    const maxSize = settings?.general?.maxFileSize || 5

    // Validate file
    const validationError = validateFile(file, allowedTypes, maxSize)
    if (validationError) {
      return NextResponse.json({ success: false, message: validationError }, { status: 400 })
    }

    // Save file
    const uploadedFile = await saveFile(file, applicationId || "general")

    return NextResponse.json({
      success: true,
      data: {
        id: uploadedFile.id,
        name: uploadedFile.originalName,
        size: uploadedFile.size,
        url: `/api/files/${uploadedFile.id}`,
      },
      message: "تم رفع الملف بنجاح",
    })
  } catch (error) {
    console.error("File upload error:", error)
    return NextResponse.json({ success: false, message: "فشل في رفع الملف" }, { status: 500 })
  }
}
