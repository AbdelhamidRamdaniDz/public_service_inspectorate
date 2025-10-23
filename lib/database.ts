import fs from "fs/promises"
import path from "path"

const DB_PATH = path.join(process.cwd(), "data")

interface Application {
  id: string
  nationalId: string
  fullName: string
  email: string
  phone: string
  certificateType: string
  institutionName: string
  specialization: string
  graduationDate: string
  submissionDate: string
  status: string
  reviewerNotes: string
  estimatedCompletion: string
  resultSentByEmail: boolean
  inspector: string
  lastUpdated: string
  archived: boolean
  documents: any[]
  [key: string]: any
}

interface Inspector {
  id: string
  email: string
  fullName: string
  role: string
  status: string
  password?: string
  reviewsCount?: number
  joinDate?: string
  lastActive?: string
  [key: string]: any
}

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DB_PATH)
  } catch {
    await fs.mkdir(DB_PATH, { recursive: true })
  }
}

// Generic database operations
export class Database {
  private async readFile<T>(filename: string): Promise<T[]> {
    await ensureDataDir()
    const filePath = path.join(DB_PATH, `${filename}.json`)
    try {
      const data = await fs.readFile(filePath, "utf-8")
      return JSON.parse(data)
    } catch {
      return []
    }
  }

  private async writeFile<T>(filename: string, data: T[]): Promise<void> {
    await ensureDataDir()
    const filePath = path.join(DB_PATH, `${filename}.json`)
    await fs.writeFile(filePath, JSON.stringify(data, null, 2))
  }

  // Applications
  async getApplications(): Promise<Application[]> {
    return this.readFile<Application>("applications")
  }

  async saveApplication(application: Application): Promise<Application> {
    const applications = await this.getApplications()
    applications.push(application)
    await this.writeFile("applications", applications)
    return application
  }

  async updateApplication(id: string, updates: Partial<Application>): Promise<Application | null> {
    const applications = await this.getApplications()
    const index = applications.findIndex(app => app.id === id)
    if (index !== -1) {
      applications[index] = { ...applications[index], ...updates }
      await this.writeFile("applications", applications)
      return applications[index]
    }
    return null
  }

  async getApplicationById(id: string): Promise<Application | null> {
    const applications = await this.getApplications()
    return applications.find(app => app.id === id) || null
  }

  async getApplicationByTrackingAndNationalId(trackingNumber: string, nationalId: string): Promise<Application | undefined> {
    const applications = await this.getApplications()
    return applications.find(app => app.id === trackingNumber && app.nationalId === nationalId)
  }

  // Inspectors
  async getInspectors(): Promise<Inspector[]> {
    return this.readFile<Inspector>("inspectors")
  }

  async saveInspector(inspector: Inspector): Promise<Inspector> {
    const inspectors = await this.getInspectors()
    inspectors.push(inspector)
    await this.writeFile("inspectors", inspectors)
    return inspector
  }

  async updateInspector(id: string, updates: Partial<Inspector>): Promise<Inspector | null> {
    const inspectors = await this.getInspectors()
    const index = inspectors.findIndex(inspector => inspector.id === id)
    if (index !== -1) {
      inspectors[index] = { ...inspectors[index], ...updates }
      await this.writeFile("inspectors", inspectors)
      return inspectors[index]
    }
    return null
  }

  async deleteInspector(id: string): Promise<boolean> {
    const inspectors = await this.getInspectors()
    const filtered = inspectors.filter(inspector => inspector.id !== id)
    await this.writeFile("inspectors", filtered)
    return true
  }

  async getInspectorByEmail(email: string): Promise<Inspector | undefined> {
    const inspectors = await this.getInspectors()
    return inspectors.find(inspector => inspector.email === email)
  }

  // Settings
  async getSettings(): Promise<any> {
    const settings = await this.readFile<any>("settings")
    return settings[0] || null
  }

  async saveSettings(settingsData: any): Promise<any> {
    await this.writeFile("settings", [settingsData])
    return settingsData
  }

  // Initialize with default data
  async initialize() {
    const applications = await this.getApplications()
    const inspectors = await this.getInspectors()
    const settings = await this.getSettings()

    if (applications.length === 0) {
      const defaultApplications: Application[] = [
        {
          id: "REQ12345678",
          nationalId: "1234567890123456",
          fullName: "أحمد محمد علي",
          email: "ahmed.ali@email.com",
          phone: "0555123456",
          certificateType: "university",
          institutionName: "جامعة الجزائر",
          specialization: "هندسة الحاسوب",
          graduationDate: "2023-06-15",
          submissionDate: "2024-01-15",
          status: "approved",
          reviewerNotes: "تم قبول الطلب. الشهادة معادلة بنجاح.",
          estimatedCompletion: "2024-02-05",
          resultSentByEmail: true,
          inspector: "د. محمد أحمد الزهراني",
          lastUpdated: "2024-01-20",
          archived: false,
          documents: [],
        },
        {
          id: "REQ87654321",
          nationalId: "9876543210987654",
          fullName: "فاطمة خالد حسن",
          email: "fatima.hassan@email.com",
          phone: "0666789012",
          certificateType: "public-vocational",
          institutionName: "معهد التكوين المهني",
          specialization: "تقني سامي في الإلكترونيك",
          graduationDate: "2023-07-10",
          submissionDate: "2024-01-20",
          status: "under_review",
          reviewerNotes: "الطلب قيد المراجعة. يرجى انتظار النتيجة.",
          estimatedCompletion: "2024-02-10",
          resultSentByEmail: false,
          inspector: "أ. فاطمة علي بن صالح",
          lastUpdated: "2024-01-22",
          archived: false,
          documents: [],
        },
      ]

      for (const app of defaultApplications) {
        await this.saveApplication(app)
      }
    }

    if (inspectors.length === 0) {
      const defaultInspectors: Inspector[] = [
        {
          id: "INS001",
          fullName: "د. محمد أحمد الزهراني",
          email: "m.alzahrani@equivalence.gov.dz",
          password: "$2b$10$hash",
          role: "مدير النظام",
          status: "نشط",
          reviewsCount: 245,
          joinDate: "2023-01-15",
          lastActive: "2025-01-30 09:30",
        },
        {
          id: "INS002",
          fullName: "أ. فاطمة علي بن صالح",
          email: "f.bensalah@equivalence.gov.dz",
          password: "$2b$10$hash",
          role: "مفتش عادي",
          status: "نشط",
          reviewsCount: 189,
          joinDate: "2023-03-20",
          lastActive: "2025-01-30 08:15",
        },
      ]

      for (const inspector of defaultInspectors) {
        await this.saveInspector(inspector)
      }
    }

    if (!settings) {
      const defaultSettings = {
        general: {
          organizationName: "مفتشية الوظيفة العمومية",
          address: "الجزائر العاصمة، الجزائر",
          phone: "021 XX XX XX",
          website: "www.equivalence.gov.dz",
          avgProcessingDays: 15,
          maxFileSize: 5,
        },
        email: {
          smtpServer: "smtp.gov.dz",
          smtpPort: 587,
          username: "system@equivalence.gov.dz",
          senderEmail: "noreply@equivalence.gov.dz",
          signature: "مع تحيات مفتشية الوظيفة العمومية\nالجمهورية الجزائرية الديمقراطية الشعبية",
          enableSSL: true,
        },
        templates: {
          approvalTemplate: `تهانينا! تم قبول طلب معادلة الشهادة الخاص بك.\n\nرقم الطلب: {REQUEST_ID}\nالاسم: {APPLICANT_NAME}\nنوع الشهادة: {CERTIFICATE_TYPE}\nتاريخ القرار: {DECISION_DATE}\n\n{EMAIL_SIGNATURE}`,
          rejectionTemplate: `نأسف لإبلاغك بأنه تم رفض طلب معادلة الشهادة.\n\nرقم الطلب: {REQUEST_ID}\nالاسم: {APPLICANT_NAME}\nسبب الرفض: {REJECTION_REASON}\n\n{EMAIL_SIGNATURE}`,
        },
        system: {
          language: "ar",
          timezone: "Africa/Algiers",
          dateFormat: "DD/MM/YYYY",
          sessionTimeout: 30,
          allowedFileTypes: ["pdf", "jpg", "jpeg", "png"],
          enableTwoFactor: false,
        },
      }

      await this.saveSettings(defaultSettings)
    }
  }
}

export const db = new Database()
