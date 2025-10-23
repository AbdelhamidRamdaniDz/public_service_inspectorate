"use client"

import { useState } from "react"

interface SystemSettings {
  general: {
    organizationName: string
    address: string
    phone: string
    website: string
    avgProcessingDays: number
    maxFileSize: number
  }
  email: {
    smtpServer: string
    smtpPort: number
    username: string
    senderEmail: string
    signature: string
    enableSSL: boolean
  }
  templates: {
    approvalTemplate: string
    rejectionTemplate: string
    notificationTemplate: string
  }
  system: {
    language: "ar" | "fr"
    timezone: string
    dateFormat: string
    sessionTimeout: number
    allowedFileTypes: string[]
    enableTwoFactor: boolean
  }
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"general" | "email" | "templates" | "system">("general")
  const [saveMessage, setSaveMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  const [settings, setSettings] = useState<SystemSettings>({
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
      approvalTemplate: `تهانينا! تم قبول طلب معادلة الشهادة الخاص بك.

رقم الطلب: {REQUEST_ID}
الاسم: {APPLICANT_NAME}
نوع الشهادة: {CERTIFICATE_TYPE}
تاريخ القرار: {DECISION_DATE}

تم اعتماد شهادتك وهي معادلة للشهادات المحلية المماثلة.
يمكنك تحميل الشهادة المعادلة من الرابط المرفق.

{EMAIL_SIGNATURE}`,
      rejectionTemplate: `نأسف لإبلاغك بأنه تم رفض طلب معادلة الشهادة.

رقم الطلب: {REQUEST_ID}
الاسم: {APPLICANT_NAME}
تاريخ القرار: {DECISION_DATE}

سبب الرفض: {REJECTION_REASON}

يمكنك إعادة تقديم الطلب بعد تصحيح النواقص المذكورة أعلاه.
للاستفسار، يرجى الاتصال بنا على الرقم: {PHONE}

{EMAIL_SIGNATURE}`,
      notificationTemplate: `إشعار بتحديث حالة الطلب

رقم الطلب: {REQUEST_ID}
الاسم: {APPLICANT_NAME}
الحالة الجديدة: {NEW_STATUS}
تاريخ التحديث: {UPDATE_DATE}

{ADDITIONAL_NOTES}

{EMAIL_SIGNATURE}`,
    },
    system: {
      language: "ar",
      timezone: "Africa/Algiers",
      dateFormat: "DD/MM/YYYY",
      sessionTimeout: 30,
      allowedFileTypes: ["pdf", "jpg", "jpeg", "png"],
      enableTwoFactor: false,
    },
  })

  const showMessage = (message: string, type: "success" | "error") => {
    setSaveMessage(message)
    setMessageType(type)
    setTimeout(() => {
      setSaveMessage("")
      setMessageType("")
    }, 3000)
  }

  const handleSave = (section: keyof SystemSettings) => {
    try {
      // Simulate saving to localStorage or API
      localStorage.setItem(`admin_settings_${section}`, JSON.stringify(settings[section]))
      showMessage(`تم حفظ إعدادات ${getSectionName(section)} بنجاح`, "success")
      console.log(`تم حفظ إعدادات ${section}:`, settings[section])
    } catch (error) {
      showMessage(`حدث خطأ أثناء حفظ الإعدادات`, "error")
    }
  }

  const getSectionName = (section: keyof SystemSettings) => {
    switch (section) {
      case "general":
        return "العامة"
      case "email":
        return "البريد الإلكتروني"
      case "templates":
        return "القوالب"
      case "system":
        return "النظام"
      default:
        return ""
    }
  }

  const handleInputChange = (section: keyof SystemSettings, field: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }))
  }

  const handleFileTypeToggle = (fileType: string) => {
    const currentTypes = settings.system.allowedFileTypes
    const newTypes = currentTypes.includes(fileType)
      ? currentTypes.filter((type) => type !== fileType)
      : [...currentTypes, fileType]

    handleInputChange("system", "allowedFileTypes", newTypes)
  }

  const tabs = [
    { id: "general", label: "العام", icon: "🏢" },
    { id: "email", label: "البريد", icon: "📧" },
    { id: "templates", label: "القوالب", icon: "📄" },
    { id: "system", label: "النظام", icon: "⚙️" },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إعدادات النظام</h1>
          <p className="text-gray-600">تكوين الإعدادات العامة والقوالب</p>
        </div>
      </div>

      {/* Save Message */}
      {saveMessage && (
        <div
          className={`p-4 rounded-lg border animate-fade-in ${
            messageType === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={messageType === "success" ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"}
              />
            </svg>
            {saveMessage}
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Settings Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* General Settings Tab */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">🔧 الإعدادات العامة</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">معلومات المؤسسة</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">اسم المؤسسة</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.general.organizationName}
                      onChange={(e) => handleInputChange("general", "organizationName", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">العنوان الرسمي</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      value={settings.general.address}
                      onChange={(e) => handleInputChange("general", "address", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.general.phone}
                      onChange={(e) => handleInputChange("general", "phone", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الموقع الإلكتروني</label>
                    <input
                      type="url"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.general.website}
                      onChange={(e) => handleInputChange("general", "website", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">إعدادات المعالجة</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      متوسط وقت المعالجة المتوقع (أيام)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.general.avgProcessingDays}
                      onChange={(e) =>
                        handleInputChange("general", "avgProcessingDays", Number.parseInt(e.target.value))
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الحد الأقصى لحجم الملفات (MB)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.general.maxFileSize}
                      onChange={(e) => handleInputChange("general", "maxFileSize", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSave("general")}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                حفظ الإعدادات العامة
              </button>
            </div>
          )}

          {/* Email Settings Tab */}
          {activeTab === "email" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">📧 إعدادات البريد الإلكتروني</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">تكوين SMTP</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">خادم البريد الصادر</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.email.smtpServer}
                      onChange={(e) => handleInputChange("email", "smtpServer", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">منفذ الاتصال</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.email.smtpPort}
                      onChange={(e) => handleInputChange("email", "smtpPort", Number.parseInt(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">اسم المستخدم</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.email.username}
                      onChange={(e) => handleInputChange("email", "username", e.target.value)}
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="enableSSL"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      checked={settings.email.enableSSL}
                      onChange={(e) => handleInputChange("email", "enableSSL", e.target.checked)}
                    />
                    <label htmlFor="enableSSL" className="mr-2 block text-sm text-gray-900">
                      تفعيل تشفير SSL
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">إعدادات الرسائل</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني للمرسل</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.email.senderEmail}
                      onChange={(e) => handleInputChange("email", "senderEmail", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">التوقيع الإلكتروني</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      value={settings.email.signature}
                      onChange={(e) => handleInputChange("email", "signature", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSave("email")}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                حفظ إعدادات البريد الإلكتروني
              </button>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === "templates" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">📄 قوالب الرسائل</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">رسائل القبول</h4>
                  <label className="block text-sm font-medium text-gray-700 mb-2">قالب رسالة القبول</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={8}
                    value={settings.templates.approvalTemplate}
                    onChange={(e) => handleInputChange("templates", "approvalTemplate", e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    المتغيرات المتاحة: {"{REQUEST_ID}"}, {"{APPLICANT_NAME}"}, {"{CERTIFICATE_TYPE}"},{" "}
                    {"{DECISION_DATE}"}, {"{EMAIL_SIGNATURE}"}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">رسائل الرفض</h4>
                  <label className="block text-sm font-medium text-gray-700 mb-2">قالب رسالة الرفض</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={8}
                    value={settings.templates.rejectionTemplate}
                    onChange={(e) => handleInputChange("templates", "rejectionTemplate", e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    المتغيرات المتاحة: {"{REQUEST_ID}"}, {"{APPLICANT_NAME}"}, {"{DECISION_DATE}"},{" "}
                    {"{REJECTION_REASON}"}, {"{PHONE}"}, {"{EMAIL_SIGNATURE}"}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">إشعارات عامة</h4>
                  <label className="block text-sm font-medium text-gray-700 mb-2">قالب الإشعارات</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={6}
                    value={settings.templates.notificationTemplate}
                    onChange={(e) => handleInputChange("templates", "notificationTemplate", e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    المتغيرات المتاحة: {"{REQUEST_ID}"}, {"{APPLICANT_NAME}"}, {"{NEW_STATUS}"}, {"{UPDATE_DATE}"},{" "}
                    {"{ADDITIONAL_NOTES}"}, {"{EMAIL_SIGNATURE}"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleSave("templates")}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                حفظ القوالب
              </button>
            </div>
          )}

          {/* System Settings Tab */}
          {activeTab === "system" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">⚙️ إعدادات النظام</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">تفضيلات الواجهة</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">اللغة الافتراضية</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.system.language}
                      onChange={(e) => handleInputChange("system", "language", e.target.value)}
                    >
                      <option value="ar">العربية</option>
                      <option value="fr">الفرنسية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">المنطقة الزمنية</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.system.timezone}
                      onChange={(e) => handleInputChange("system", "timezone", e.target.value)}
                    >
                      <option value="Africa/Algiers">الجزائر (GMT+1)</option>
                      <option value="UTC">UTC (GMT+0)</option>
                      <option value="Europe/Paris">باريس (GMT+1)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">تنسيق التاريخ</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.system.dateFormat}
                      onChange={(e) => handleInputChange("system", "dateFormat", e.target.value)}
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">الأمان والصلاحيات</h4>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">مدة انتهاء الجلسة (دقيقة)</label>
                    <input
                      type="number"
                      min="5"
                      max="120"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.system.sessionTimeout}
                      onChange={(e) => handleInputChange("system", "sessionTimeout", Number.parseInt(e.target.value))}
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="enableTwoFactor"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      checked={settings.system.enableTwoFactor}
                      onChange={(e) => handleInputChange("system", "enableTwoFactor", e.target.checked)}
                    />
                    <label htmlFor="enableTwoFactor" className="mr-2 block text-sm text-gray-900">
                      تمكين المصادقة الثنائية
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">أنواع الملفات المسموحة</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["pdf", "jpg", "jpeg", "png", "doc", "docx", "xls", "xlsx"].map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        checked={settings.system.allowedFileTypes.includes(type)}
                        onChange={() => handleFileTypeToggle(type)}
                      />
                      <span className="mr-2 text-sm text-gray-900">{type.toUpperCase()}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleSave("system")}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                حفظ إعدادات النظام
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
