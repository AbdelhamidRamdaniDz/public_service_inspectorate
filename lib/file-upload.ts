import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { v4 as uuidv4 } from "uuid"

const UPLOAD_DIR = path.join(process.cwd(), "uploads")

export interface UploadedFile {
  id: string
  originalName: string
  filename: string
  path: string
  size: number
  mimetype: string
}

export async function ensureUploadDir() {
  try {
    await mkdir(UPLOAD_DIR, { recursive: true })
  } catch (error) {
    // Directory already exists
  }
}

export async function saveFile(file: File, subfolder = ""): Promise<UploadedFile> {
  await ensureUploadDir()

  const fileId = uuidv4()
  const extension = path.extname(file.name)
  const filename = `${fileId}${extension}`
  const uploadPath = subfolder ? path.join(UPLOAD_DIR, subfolder) : UPLOAD_DIR

  // Ensure subfolder exists
  if (subfolder) {
    await mkdir(uploadPath, { recursive: true })
  }

  const filePath = path.join(uploadPath, filename)
  const buffer = Buffer.from(await file.arrayBuffer())

  await writeFile(filePath, buffer)

  return {
    id: fileId,
    originalName: file.name,
    filename,
    path: filePath,
    size: file.size,
    mimetype: file.type,
  }
}

export function validateFile(file: File, allowedTypes: string[], maxSize: number): string | null {
  // Check file type
  const extension = path.extname(file.name).toLowerCase().slice(1)
  if (!allowedTypes.includes(extension)) {
    return `نوع الملف غير مدعوم. الأنواع المسموحة: ${allowedTypes.join(", ")}`
  }

  // Check file size (maxSize in MB)
  const maxSizeBytes = maxSize * 1024 * 1024
  if (file.size > maxSizeBytes) {
    return `حجم الملف كبير جداً. الحد الأقصى: ${maxSize} ميجابايت`
  }

  return null
}
