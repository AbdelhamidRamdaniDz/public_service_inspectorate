import nodemailer from "nodemailer"
import { db } from "./database"

export interface EmailOptions {
  to: string
  subject: string
  html: string
  attachments?: Array<{
    filename: string
    content: Buffer
    contentType: string
  }>
}

export class EmailService {
  private transporter: nodemailer.Transporter | null = null

  async initialize() {
    const settings = await db.getSettings()

    if (!settings?.email) {
      console.warn("Email settings not configured")
      return
    }

    this.transporter = nodemailer.createTransport({
      host: settings.email.smtpServer,
      port: settings.email.smtpPort,
      secure: settings.email.enableSSL,
      auth: {
        user: settings.email.username,
        pass: process.env.EMAIL_PASSWORD || "your-email-password",
      },
    })
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    if (!this.transporter) {
      await this.initialize()
    }

    if (!this.transporter) {
      console.error("Email transporter not configured")
      return false
    }

    try {
      const settings = await db.getSettings()

      await this.transporter.sendMail({
        from: settings?.email?.senderEmail || "noreply@equivalence.gov.dz",
        to: options.to,
        subject: options.subject,
        html: options.html,
        attachments: options.attachments,
      })

      console.log(`Email sent successfully to ${options.to}`)
      return true
    } catch (error) {
      console.error("Failed to send email:", error)
      return false
    }
  }

  async sendApplicationStatusEmail(applicationId: string, status: string, notes?: string): Promise<boolean> {
    const application = await db.getApplicationById(applicationId)
    const settings = await db.getSettings()

    if (!application || !settings) {
      return false
    }

    let template = ""
    let subject = ""

    if (status === "approved") {
      template = settings.templates.approvalTemplate
      subject = `تم قبول طلب معادلة الشهادة - ${applicationId}`
    } else if (status === "rejected") {
      template = settings.templates.rejectionTemplate
      subject = `تم رفض طلب معادلة الشهادة - ${applicationId}`
    } else {
      template = settings.templates.notificationTemplate || "تم تحديث حالة طلبك"
      subject = `تحديث حالة الطلب - ${applicationId}`
    }

    const html = template
      .replace(/{REQUEST_ID}/g, application.id)
      .replace(/{APPLICANT_NAME}/g, application.fullName)
      .replace(/{CERTIFICATE_TYPE}/g, this.getCertificateTypeName(application.certificateType))
      .replace(/{DECISION_DATE}/g, new Date().toLocaleDateString("ar-DZ"))
      .replace(/{REJECTION_REASON}/g, notes || "غير محدد")
      .replace(/{NEW_STATUS}/g, this.getStatusName(status))
      .replace(/{UPDATE_DATE}/g, new Date().toLocaleDateString("ar-DZ"))
      .replace(/{ADDITIONAL_NOTES}/g, notes || "")
      .replace(/{PHONE}/g, settings.general.phone)
      .replace(/{EMAIL_SIGNATURE}/g, settings.email.signature)

    return this.sendEmail({
      to: application.email,
      subject,
      html: html.replace(/\n/g, "<br>"),
    })
  }

  private getCertificateTypeName(type: string): string {
    switch (type) {
      case "university":
        return "شهادة جامعية"
      case "public-vocational":
        return "تكوين مهني (قطاع عام)"
      case "private-vocational":
        return "تكوين مهني (قطاع خاص)"
      default:
        return "غير محدد"
    }
  }

  private getStatusName(status: string): string {
    switch (status) {
      case "received":
        return "مستلم"
      case "under_review":
        return "قيد المراجعة"
      case "approved":
        return "مقبول"
      case "rejected":
        return "مرفوض"
      default:
        return "غير محدد"
    }
  }
}

export const emailService = new EmailService()
