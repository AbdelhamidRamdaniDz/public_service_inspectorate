"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"

interface FormData {
  fullName: string
  nationalId: string
  birthDate: string
  birthPlace: string
  address: string
  email: string
  confirmEmail: string
  phone: string
  certificateType: string
  institutionName: string
  graduationDate: string
  specialization: string
  files: (File | undefined)[]
  agreeToTerms: boolean
}

export default function ApplicationPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const certificateType = searchParams.get("type") || "university"

  const [currentStep, setCurrentStep] = useState(1)
  const [dragOver, setDragOver] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    nationalId: "",
    birthDate: "",
    birthPlace: "",
    address: "",
    email: "",
    confirmEmail: "",
    phone: "",
    certificateType: certificateType,
    institutionName: "",
    graduationDate: "",
    specialization: "",
    files: [undefined, undefined, undefined],
    agreeToTerms: false,
  })

  const steps = [
    { number: 1, title: "المعلومات الشخصية", completed: currentStep > 1 },
    { number: 2, title: "معلومات الشهادة", completed: currentStep > 2 },
    { number: 3, title: "رفع الوثائق", completed: currentStep > 3 },
    { number: 4, title: "المراجعة والإرسال", completed: false },
  ]

  const getCertificateTypeName = (type: string) => {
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

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return

    const newFiles = Array.from(files).filter((file) => {
      const validTypes = ["application/pdf", "image/jpeg", "image/png"]
      const maxSize = 5 * 1024 * 1024 // 5MB
      return validTypes.includes(file.type) && file.size <= maxSize
    })

    setFormData((prev) => ({
      ...prev,
      files: [...prev.files, ...newFiles].slice(0, 10), // Max 10 files
    }))
  }

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }))
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return (
          formData.fullName &&
          formData.nationalId &&
          formData.birthDate &&
          formData.email &&
          formData.confirmEmail &&
          formData.email === formData.confirmEmail
        )
      case 2:
        return formData.institutionName && formData.graduationDate && formData.specialization
      case 3:
        return formData.files[0] && formData.files[1] && formData.files[2]
      case 4:
        return formData.agreeToTerms
      default:
        return false
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) return

    const trackingNumber = "REQ" + Date.now().toString().slice(-8)

    // Mock email sending
    console.log("Email sent to:", formData.email)
    console.log("Application submitted:", { ...formData, trackingNumber })

    router.push(`/success?tracking=${trackingNumber}`)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleSingleFileUpload = (file: File, index: number) => {
    const validTypes = ["application/pdf", "image/jpeg", "image/png"]
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!validTypes.includes(file.type)) {
      alert("نوع الملف غير مدعوم. يرجى اختيار ملف PDF أو صورة (JPG, PNG)")
      return
    }

    if (file.size > maxSize) {
      alert("حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت")
      return
    }

    setFormData((prev) => {
      const newFiles = [...prev.files]
      newFiles[index] = file
      return { ...prev, files: newFiles }
    })
  }

  const removeSingleFile = (index: number) => {
    setFormData((prev) => {
      const newFiles = [...prev.files]
      delete newFiles[index]
      return { ...prev, files: newFiles }
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <span className="font-semibold text-blue-900">منصة معادلة الشهادات</span>
            </Link>
            <span className="badge badge-gray">{getCertificateTypeName(certificateType)}</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Stepper */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.completed
                      ? "bg-green-500 border-green-500 text-white"
                      : currentStep === step.number
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-white border-slate-300 text-slate-500"
                  }`}
                >
                  {step.completed ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm font-semibold">{step.number}</span>
                  )}
                </div>
                <div className="mr-3 text-right">
                  <div
                    className={`text-sm font-medium ${
                      step.completed || currentStep === step.number ? "text-blue-900" : "text-slate-500"
                    }`}
                  >
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${step.completed ? "bg-green-500" : "bg-slate-300"}`} />
                )}
              </div>
            ))}
          </div>
          <div className="progress-bar mt-6 max-w-4xl mx-auto">
            <div className="progress-fill" style={{ width: `${(currentStep / 4) * 100}%` }}></div>
          </div>
        </div>

        {/* Form Content */}
        <div className="card max-w-4xl mx-auto animate-fade-in">
          <div className="card-header">
            <h2 className="text-2xl text-center font-semibold">{steps[currentStep - 1].title}</h2>
          </div>
          <div className="card-content space-y-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="form-label">الاسم الكامل *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder="أدخل الاسم الكامل"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">رقم التعريف الوطني *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.nationalId}
                    onChange={(e) => handleInputChange("nationalId", e.target.value)}
                    placeholder="أدخل رقم التعريف الوطني"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">تاريخ الميلاد *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.birthDate}
                    onChange={(e) => handleInputChange("birthDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">مكان الميلاد</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.birthPlace}
                    onChange={(e) => handleInputChange("birthPlace", e.target.value)}
                    placeholder="أدخل مكان الميلاد"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="form-label">العنوان</label>
                  <textarea
                    className="form-textarea"
                    rows={3}
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="أدخل العنوان الكامل"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">البريد الإلكتروني *</label>
                  <input
                    type="email"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="example@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">تأكيد البريد الإلكتروني *</label>
                  <input
                    type="email"
                    className="form-input"
                    value={formData.confirmEmail}
                    onChange={(e) => handleInputChange("confirmEmail", e.target.value)}
                    placeholder="أعد إدخال البريد الإلكتروني"
                  />
                  {formData.email && formData.confirmEmail && formData.email !== formData.confirmEmail && (
                    <p className="form-error">البريد الإلكتروني غير متطابق</p>
                  )}
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="form-label">رقم الهاتف</label>
                  <input
                    type="tel"
                    className="form-input"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="أدخل رقم الهاتف"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Certificate Information */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="form-label">نوع الشهادة</label>
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <span className="font-medium text-blue-900">
                      {getCertificateTypeName(formData.certificateType)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="form-label">اسم المؤسسة *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.institutionName}
                    onChange={(e) => handleInputChange("institutionName", e.target.value)}
                    placeholder="أدخل اسم المؤسسة التعليمية"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">تاريخ التخرج *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.graduationDate}
                    onChange={(e) => handleInputChange("graduationDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="form-label">التخصص *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.specialization}
                    onChange={(e) => handleInputChange("specialization", e.target.value)}
                    placeholder="أدخل التخصص أو المجال"
                  />
                </div>
              </div>
            )}

            {/* Step 3: File Upload */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">رفع الوثائق المطلوبة</h3>
                  <p className="text-slate-600 text-sm">يرجى رفع جميع الوثائق المطلوبة بصيغة واضحة ومقروءة</p>
                </div>

                {/* Document 1: Original Certificate */}
                <div className="space-y-3">
                  <label className="form-label text-lg font-semibold text-blue-900">1. صورة الشهادة الأصلية *</label>
                  <div
                    className={`file-upload-area ${dragOver ? "dragover" : ""} ${
                      formData.files[0] ? "border-green-300 bg-green-50" : ""
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setDragOver(true)
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                      const files = e.dataTransfer.files
                      if (files.length > 0) {
                        handleSingleFileUpload(files[0], 0)
                      }
                    }}
                    onClick={() => document.getElementById("certificate-file")?.click()}
                  >
                    {formData.files[0] ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <div>
                            <div className="font-medium text-green-700">{formData.files[0]?.name}</div>
                            <div className="text-sm text-green-600">
                              {formData.files[0] ? formatFileSize(formData.files[0].size) : ""}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSingleFile(0)
                          }}
                          className="text-red-500 hover:text-red-700 p-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-slate-400 mx-auto mb-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">اسحب الملف هنا أو انقر للاختيار</h4>
                        <p className="text-slate-500 text-sm">الملف بصيغة PDF أو صورة واضحة (حد أقصى 5 ميجابايت)</p>
                      </div>
                    )}
                    <input
                      id="certificate-file"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleSingleFileUpload(e.target.files[0], 0)
                        }
                      }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">الملف بصيغة PDF أو صورة واضحة</p>
                </div>

                {/* Document 2: ID Card Front */}
                <div className="space-y-3">
                  <label className="form-label text-lg font-semibold text-blue-900">
                    2. صورة بطاقة الهوية – الوجه الأمامي *
                  </label>
                  <div
                    className={`file-upload-area ${dragOver ? "dragover" : ""} ${
                      formData.files[1] ? "border-green-300 bg-green-50" : ""
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setDragOver(true)
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                      const files = e.dataTransfer.files
                      if (files.length > 0) {
                        handleSingleFileUpload(files[0], 1)
                      }
                    }}
                    onClick={() => document.getElementById("id-front-file")?.click()}
                  >
                    {formData.files[1] ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <div>
                            <div className="font-medium text-green-700">{formData.files[1]?.name}</div>
                            <div className="text-sm text-green-600">
                              {formData.files[1] ? formatFileSize(formData.files[1].size) : ""}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSingleFile(1)
                          }}
                          className="text-red-500 hover:text-red-700 p-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-slate-400 mx-auto mb-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                          />
                        </svg>
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">اسحب الملف هنا أو انقر للاختيار</h4>
                        <p className="text-slate-500 text-sm">صورة الوجه الأمامي لبطاقة الهوية (حد أقصى 5 ميجابايت)</p>
                      </div>
                    )}
                    <input
                      id="id-front-file"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleSingleFileUpload(e.target.files[0], 1)
                        }
                      }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">صورة واضحة للوجه الأمامي لبطاقة الهوية</p>
                </div>

                {/* Document 3: ID Card Back */}
                <div className="space-y-3">
                  <label className="form-label text-lg font-semibold text-blue-900">
                    3. صورة بطاقة الهوية – الوجه الخلفي *
                  </label>
                  <div
                    className={`file-upload-area ${dragOver ? "dragover" : ""} ${
                      formData.files[2] ? "border-green-300 bg-green-50" : ""
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setDragOver(true)
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragOver(false)
                      const files = e.dataTransfer.files
                      if (files.length > 0) {
                        handleSingleFileUpload(files[0], 2)
                      }
                    }}
                    onClick={() => document.getElementById("id-back-file")?.click()}
                  >
                    {formData.files[2] ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <div>
                            <div className="font-medium text-green-700">{formData.files[2]?.name}</div>
                            <div className="text-sm text-green-600">
                              {formData.files[2] ? formatFileSize(formData.files[2].size) : ""}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSingleFile(2)
                          }}
                          className="text-red-500 hover:text-red-700 p-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-slate-400 mx-auto mb-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                          />
                        </svg>
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">اسحب الملف هنا أو انقر للاختيار</h4>
                        <p className="text-slate-500 text-sm">صورة الوجه الخلفي لبطاقة الهوية (حد أقصى 5 ميجابايت)</p>
                      </div>
                    )}
                    <input
                      id="id-back-file"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleSingleFileUpload(e.target.files[0], 2)
                        }
                      }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">صورة واضحة للوجه الخلفي لبطاقة الهوية</p>
                </div>

                {/* Upload Progress Summary */}
                <div className="card bg-blue-50 border-blue-200">
                  <div className="card-content pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <h4 className="font-semibold text-blue-900">حالة رفع الوثائق</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>صورة الشهادة الأصلية</span>
                        <span className={`badge ${formData.files[0] ? "badge-green" : "badge-gray"}`}>
                          {formData.files[0] ? "تم الرفع" : "مطلوب"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>صورة بطاقة الهوية – الوجه الأمامي</span>
                        <span className={`badge ${formData.files[1] ? "badge-green" : "badge-gray"}`}>
                          {formData.files[1] ? "تم الرفع" : "مطلوب"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>صورة بطاقة الهوية – الوجه الخلفي</span>
                        <span className={`badge ${formData.files[2] ? "badge-green" : "badge-gray"}`}>
                          {formData.files[2] ? "تم الرفع" : "مطلوب"}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-blue-200">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">إجمالي الملفات المرفوعة:</span>
                        <span className="font-bold text-blue-900">{formData.files.filter((f) => f).length} من 3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review and Submit */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="card">
                    <div className="card-header">
                      <h3 className="text-lg font-semibold">المعلومات الشخصية</h3>
                    </div>
                    <div className="card-content space-y-2 text-sm">
                      <div>
                        <strong>الاسم:</strong> {formData.fullName}
                      </div>
                      <div>
                        <strong>رقم التعريف:</strong> {formData.nationalId}
                      </div>
                      <div>
                        <strong>تاريخ الميلاد:</strong> {formData.birthDate}
                      </div>
                      <div>
                        <strong>البريد الإلكتروني:</strong> {formData.email}
                      </div>
                      <div>
                        <strong>الهاتف:</strong> {formData.phone}
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <h3 className="text-lg font-semibold">معلومات الشهادة</h3>
                    </div>
                    <div className="card-content space-y-2 text-sm">
                      <div>
                        <strong>النوع:</strong> {getCertificateTypeName(formData.certificateType)}
                      </div>
                      <div>
                        <strong>المؤسسة:</strong> {formData.institutionName}
                      </div>
                      <div>
                        <strong>تاريخ التخرج:</strong> {formData.graduationDate}
                      </div>
                      <div>
                        <strong>التخصص:</strong> {formData.specialization}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h3 className="text-lg font-semibold">
                      الملفات المرفقة ({formData.files.filter((f) => f).length})
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {formData.files.map(
                        (file, index) =>
                          file && (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <svg
                                className="w-4 h-4 text-blue-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                              <span>{file.name}</span>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={formData.agreeToTerms}
                    onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="terms" className="text-sm">
                    أوافق على شروط وأحكام الخدمة وسياسة الخصوصية
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                السابق
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!validateStep(currentStep)}
                  className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  التالي
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!validateStep(4)}
                  className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  تأكيد الإرسال
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
