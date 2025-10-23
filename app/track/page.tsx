"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

interface RequestStatus {
  id: string
  nationalId: string
  fullName: string
  certificateType: string
  submissionDate: string
  status: "received" | "under_review" | "approved" | "rejected"
  reviewerNotes?: string
  estimatedCompletion?: string
  resultSentByEmail?: boolean
}

export default function TrackPage() {
  const searchParams = useSearchParams()
  const initialNumber = searchParams.get("number") || ""

  const [requestNumber, setRequestNumber] = useState(initialNumber)
  const [nationalId, setNationalId] = useState("")
  const [requestData, setRequestData] = useState<RequestStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Mock data for demonstration
  const mockRequests: RequestStatus[] = [
    {
      id: "REQ12345678",
      nationalId: "1234567890123456",
      fullName: "أحمد محمد علي",
      certificateType: "شهادة جامعية",
      submissionDate: "2024-01-15",
      status: "approved",
      reviewerNotes: "تم قبول الطلب. الشهادة معادلة بنجاح.",
      estimatedCompletion: "2024-02-05",
      resultSentByEmail: true,
    },
    {
      id: "REQ87654321",
      nationalId: "9876543210987654",
      fullName: "فاطمة خالد حسن",
      certificateType: "تكوين مهني (قطاع عام)",
      submissionDate: "2024-01-20",
      status: "under_review",
      reviewerNotes: "الطلب قيد المراجعة. يرجى انتظار النتيجة.",
      estimatedCompletion: "2024-02-10",
    },
    {
      id: "REQ11223344",
      nationalId: "1122334455667788",
      fullName: "محمد عبد الرحمن",
      certificateType: "تكوين مهني (قطاع خاص)",
      submissionDate: "2024-01-18",
      status: "rejected",
      reviewerNotes: "الوثائق غير مكتملة. يرجى إعادة التقديم مع الوثائق المطلوبة.",
    },
  ]

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "received":
        return { label: "مستلم", badgeClass: "badge-blue", dotClass: "status-received" }
      case "under_review":
        return { label: "قيد المراجعة", badgeClass: "badge-yellow", dotClass: "status-review" }
      case "approved":
        return { label: "مقبول", badgeClass: "badge-green", dotClass: "status-approved" }
      case "rejected":
        return { label: "مرفوض", badgeClass: "badge-red", dotClass: "status-rejected" }
      default:
        return { label: "غير محدد", badgeClass: "badge-gray", dotClass: "status-received" }
    }
  }

  const handleSearch = async () => {
    if (!requestNumber || !nationalId) {
      setError("يرجى إدخال رقم الطلب ورقم التعريف الوطني")
      return
    }

    setLoading(true)
    setError("")

    // Simulate API call
    setTimeout(() => {
      const found = mockRequests.find((req) => req.id === requestNumber && req.nationalId === nationalId)

      if (found) {
        setRequestData(found)
        console.log("Request found:", found)
      } else {
        setError("لم يتم العثور على الطلب. يرجى التأكد من صحة البيانات المدخلة.")
        setRequestData(null)
      }
      setLoading(false)
    }, 1000)
  }

  const StatusTracker = ({ status }: { status: string }) => {
    const steps = [
      { key: "received", label: "مستلم" },
      { key: "under_review", label: "قيد المراجعة" },
      { key: status === "approved" ? "approved" : "rejected", label: status === "approved" ? "مقبول" : "مرفوض" },
    ]

    const currentStepIndex = steps.findIndex((step) => step.key === status)

    return (
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex
          const isActive = index === currentStepIndex

          return (
            <div key={step.key} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  isCompleted
                    ? status === "approved"
                      ? "bg-green-500 border-green-500 text-white"
                      : status === "rejected" && isActive
                        ? "bg-red-500 border-red-500 text-white"
                        : "bg-blue-500 border-blue-500 text-white"
                    : "bg-white border-slate-300 text-slate-500"
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="mr-3 text-right">
                <div className={`text-sm font-medium ${isCompleted ? "text-blue-900" : "text-slate-500"}`}>
                  {step.label}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-4 ${index < currentStepIndex ? "bg-blue-500" : "bg-slate-300"}`} />
              )}
            </div>
          )
        })}
      </div>
    )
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
            <Link href="/" className="btn btn-outline">
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-blue-900 mb-4">تتبع حالة الطلب</h1>
            <p className="text-slate-600">أدخل رقم الطلب ورقم التعريف الوطني لتتبع حالة طلب معادلة الشهادة</p>
          </div>

          {/* Search Form */}
          <div className="card mb-8 animate-fade-in">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                البحث عن الطلب
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <label className="form-label">رقم الطلب</label>
                  <input
                    type="text"
                    className="form-input"
                    value={requestNumber}
                    onChange={(e) => setRequestNumber(e.target.value)}
                    placeholder="REQ12345678"
                  />
                </div>
                <div className="space-y-2">
                  <label className="form-label">رقم التعريف الوطني</label>
                  <input
                    type="text"
                    className="form-input"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    placeholder="أدخل رقم التعريف الوطني"
                  />
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm mb-4 p-3 bg-red-50 rounded-lg border border-red-200">{error}</div>
              )}

              <button onClick={handleSearch} disabled={loading} className="btn btn-primary disabled:opacity-50">
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {loading ? "جاري البحث..." : "البحث"}
              </button>
            </div>
          </div>

          {/* Request Details */}
          {requestData && (
            <div className="space-y-6 animate-fade-in">
              {/* Basic Information */}
              <div className="card">
                <div className="card-header">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">معلومات الطلب</h2>
                    <span className={`badge ${getStatusInfo(requestData.status).badgeClass}`}>
                      <div className={`status-dot ${getStatusInfo(requestData.status).dotClass}`}></div>
                      {getStatusInfo(requestData.status).label}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-slate-600">رقم الطلب</div>
                      <div className="font-semibold">{requestData.id}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">الاسم الكامل</div>
                      <div className="font-semibold">{requestData.fullName}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">نوع الشهادة</div>
                      <div className="font-semibold">{requestData.certificateType}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">تاريخ التقديم</div>
                      <div className="font-semibold">{requestData.submissionDate}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Tracker */}
              <div className="card">
                <div className="card-header">
                  <h2 className="text-xl font-semibold">حالة الطلب</h2>
                </div>
                <div className="card-content">
                  <StatusTracker status={requestData.status} />

                  {requestData.estimatedCompletion && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="font-semibold text-blue-900">التاريخ المتوقع للانتهاء</span>
                      </div>
                      <div className="text-blue-800">{requestData.estimatedCompletion}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Reviewer Notes */}
              {requestData.reviewerNotes && (
                <div className="card">
                  <div className="card-header">
                    <h2 className="text-xl font-semibold">ملاحظات المراجع</h2>
                  </div>
                  <div className="card-content">
                    <p className="text-slate-700">{requestData.reviewerNotes}</p>
                  </div>
                </div>
              )}

              {/* Actions for Approved Requests */}
              {requestData.status === "approved" && (
                <div className="card bg-green-50 border-green-200">
                  <div className="card-header">
                    <h2 className="text-xl font-semibold text-green-900 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      تم قبول الطلب
                    </h2>
                  </div>
                  <div className="card-content">
                    <div className="space-y-4">
                      <p className="text-green-800">تهانينا! تم قبول طلب معادلة الشهادة الخاص بك.</p>

                      {requestData.resultSentByEmail && (
                        <div className="flex items-center gap-2 p-3 bg-green-100 rounded-lg">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="text-green-800">تم إرسال الشهادة المعادلة إلى بريدك الإلكتروني</span>
                          <svg
                            className="w-4 h-4 text-green-600 mr-auto"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}

                      <div className="flex gap-4">
                        <button
                          className="btn btn-secondary"
                          onClick={() => console.log("Download certificate clicked")}
                        >
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          تحميل الشهادة
                        </button>
                        <button className="btn btn-outline" onClick={() => console.log("Resend email clicked")}>
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          إعادة إرسال بالبريد
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions for Rejected Requests */}
              {requestData.status === "rejected" && (
                <div className="card bg-red-50 border-red-200">
                  <div className="card-header">
                    <h2 className="text-xl font-semibold text-red-900 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      تم رفض الطلب
                    </h2>
                  </div>
                  <div className="card-content">
                    <div className="space-y-4">
                      <p className="text-red-800">
                        نأسف لإبلاغك بأنه تم رفض طلب معادلة الشهادة. يرجى مراجعة الملاحظات أعلاه.
                      </p>

                      <div className="flex gap-4">
                        <Link href="/type" className="btn btn-outline">
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          تقديم طلب جديد
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Demo Data Notice */}
          <div className="card mt-8 bg-yellow-50 border-yellow-200 animate-fade-in">
            <div className="card-content pt-6">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-2">بيانات تجريبية</h3>
                  <p className="text-yellow-800 text-sm mb-3">يمكنك تجربة النظام باستخدام البيانات التالية:</p>
                  <div className="space-y-2 text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <strong>طلب مقبول:</strong>
                        <br />
                        رقم الطلب: REQ12345678
                        <br />
                        رقم التعريف: 1234567890123456
                      </div>
                      <div>
                        <strong>طلب قيد المراجعة:</strong>
                        <br />
                        رقم الطلب: REQ87654321
                        <br />
                        رقم التعريف: 9876543210987654
                      </div>
                      <div>
                        <strong>طلب مرفوض:</strong>
                        <br />
                        رقم الطلب: REQ11223344
                        <br />
                        رقم التعريف: 1122334455667788
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
