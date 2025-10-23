"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"

interface Request {
  id: string
  applicantName: string
  nationalId: string
  certificateType: "university" | "public-vocational" | "private-vocational"
  province: string
  status: "received" | "under_review" | "approved" | "rejected"
  submissionDate: string
  email: string
  phone: string
  institutionName: string
  specialization: string
  graduationDate: string
  documents: { name: string; type: string; url: string }[]
  notes: string
  inspector?: string
  lastUpdated?: string
  emailSent?: boolean
  archived?: boolean
}

export default function AdminRequests() {
  const searchParams = useSearchParams()
  const initialStatus = searchParams.get("status") || "all"

  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"general" | "documents" | "notes">("general")
  const [viewMode, setViewMode] = useState<"active" | "archived">("active")
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    status: initialStatus,
    province: "all",
  })
  const [newStatus, setNewStatus] = useState("")
  const [reviewerNotes, setReviewerNotes] = useState("")
  const [actionMessage, setActionMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  // Algerian Provinces (Wilayas)
  const provinces = [
    "أدرار",
    "الشلف",
    "الأغواط",
    "أم البواقي",
    "باتنة",
    "بجاية",
    "بسكرة",
    "بشار",
    "البليدة",
    "البويرة",
    "تمنراست",
    "تبسة",
    "تلمسان",
    "تيارت",
    "تيزي وزو",
    "الجزائر",
    "الجلفة",
    "جيجل",
    "سطيف",
    "سعيدة",
    "سكيكدة",
    "سيدي بلعباس",
    "عنابة",
    "قالمة",
    "قسنطينة",
    "المدية",
    "مستغانم",
    "المسيلة",
    "معسكر",
    "ورقلة",
    "وهران",
    "البيض",
    "إليزي",
    "برج بوعريريج",
    "بومرداس",
    "الطارف",
    "تندوف",
    "تيسمسيلت",
    "الوادي",
    "خنشلة",
    "سوق أهراس",
    "تيبازة",
    "ميلة",
    "عين الدفلى",
    "النعامة",
    "عين تموشنت",
    "غرداية",
    "غليزان",
  ]

  // Mock data with comprehensive information
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "REQ001",
      applicantName: "أحمد محمد العلي",
      nationalId: "1234567890123456",
      certificateType: "university",
      province: "الجزائر",
      status: "under_review",
      submissionDate: "2025-07-25",
      email: "ahmed.ali@email.com",
      phone: "0555123456",
      institutionName: "جامعة الجزائر 3 - كلية علوم الإعلام الآلي",
      specialization: "هندسة البرمجيات",
      graduationDate: "2023-06-15",
      documents: [
        { name: "diploma.pdf", type: "application/pdf", url: "#" },
        { name: "transcript.pdf", type: "application/pdf", url: "#" },
        { name: "id_front.jpg", type: "image/jpeg", url: "#" },
        { name: "id_back.jpg", type: "image/jpeg", url: "#" },
      ],
      notes: "الوثائق مكتملة، قيد المراجعة النهائية من قبل اللجنة المختصة",
      inspector: "د. محمد الأمين",
      lastUpdated: "2025-07-28",
      emailSent: false,
      archived: false,
    },
    {
      id: "REQ002",
      applicantName: "فاطمة خالد حسن",
      nationalId: "9876543210987654",
      certificateType: "public-vocational",
      province: "وهران",
      status: "received",
      submissionDate: "2025-07-24",
      email: "fatima.hassan@email.com",
      phone: "0666789012",
      institutionName: "معهد التكوين المهني المتخصص وهران",
      specialization: "تقني سامي في الإلكترونيك الصناعي",
      graduationDate: "2023-07-10",
      documents: [
        { name: "certificate.pdf", type: "application/pdf", url: "#" },
        { name: "internship_report.pdf", type: "application/pdf", url: "#" },
        { name: "id_card.pdf", type: "application/pdf", url: "#" },
      ],
      notes: "",
      lastUpdated: "2025-07-24",
      emailSent: false,
      archived: false,
    },
    {
      id: "REQ003",
      applicantName: "محمد عبد الرحمن بوعلام",
      nationalId: "1122334455667788",
      certificateType: "private-vocational",
      province: "قسنطينة",
      status: "approved",
      submissionDate: "2025-07-20",
      email: "mohamed.boualem@email.com",
      phone: "0777345678",
      institutionName: "مركز التكوين المهني الخاص - الأمل",
      specialization: "تقني في صيانة السيارات",
      graduationDate: "2023-05-20",
      documents: [
        { name: "diploma.pdf", type: "application/pdf", url: "#" },
        { name: "accreditation.pdf", type: "application/pdf", url: "#" },
        { name: "practical_training.pdf", type: "application/pdf", url: "#" },
      ],
      notes: "تم قبول الطلب بعد التحقق من اعتماد المؤسسة. الشهادة معادلة ومعترف بها.",
      inspector: "أ. سعاد بن علي",
      lastUpdated: "2025-07-22",
      emailSent: true,
      archived: true,
    },
    {
      id: "REQ004",
      applicantName: "عائشة بن صالح",
      nationalId: "5566778899001122",
      certificateType: "university",
      province: "سطيف",
      status: "rejected",
      submissionDate: "2025-07-18",
      email: "aicha.bensalah@email.com",
      phone: "0888456789",
      institutionName: "جامعة فرحات عباس سطيف",
      specialization: "علم النفس التربوي",
      graduationDate: "2022-09-15",
      documents: [
        { name: "incomplete_diploma.pdf", type: "application/pdf", url: "#" },
        { name: "partial_transcript.pdf", type: "application/pdf", url: "#" },
      ],
      notes: "تم رفض الطلب لعدم اكتمال الوثائق المطلوبة. ينقص كشف النقاط التفصيلي وشهادة الميلاد.",
      inspector: "د. عمر زيتوني",
      lastUpdated: "2025-07-19",
      emailSent: true,
      archived: true,
    },
    {
      id: "REQ005",
      applicantName: "يوسف أحمد الطاهر",
      nationalId: "3344556677889900",
      certificateType: "university",
      province: "تلمسان",
      status: "under_review",
      submissionDate: "2025-07-26",
      email: "youssef.taher@email.com",
      phone: "0999123456",
      institutionName: "جامعة أبو بكر بلقايد تلمسان",
      specialization: "الهندسة المدنية",
      graduationDate: "2024-01-15",
      documents: [
        { name: "engineering_diploma.pdf", type: "application/pdf", url: "#" },
        { name: "detailed_transcript.pdf", type: "application/pdf", url: "#" },
        { name: "birth_certificate.pdf", type: "application/pdf", url: "#" },
        { name: "id_both_sides.pdf", type: "application/pdf", url: "#" },
      ],
      notes: "طلب جديد، بدء المراجعة الأولية للوثائق",
      inspector: "م. كريم بن عيسى",
      lastUpdated: "2025-07-27",
      emailSent: false,
      archived: false,
    },
    {
      id: "REQ006",
      applicantName: "زينب محمد الزهراء",
      nationalId: "7788990011223344",
      certificateType: "public-vocational",
      province: "بجاية",
      status: "approved",
      submissionDate: "2025-07-15",
      email: "zineb.zahra@email.com",
      phone: "0555987654",
      institutionName: "معهد التكوين المهني بجاية",
      specialization: "تقني سامي في المحاسبة والمالية",
      graduationDate: "2023-09-30",
      documents: [
        { name: "accounting_certificate.pdf", type: "application/pdf", url: "#" },
        { name: "grades_report.pdf", type: "application/pdf", url: "#" },
        { name: "internship_certificate.pdf", type: "application/pdf", url: "#" },
      ],
      notes: "تم قبول الطلب. الشهادة معترف بها ومطابقة للمعايير المطلوبة.",
      inspector: "أ. نادية بوزيد",
      lastUpdated: "2025-07-17",
      emailSent: true,
      archived: false,
    },
  ])

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "received":
        return { label: "مستلم", badgeClass: "bg-blue-100 text-blue-800", dotClass: "bg-blue-500" }
      case "under_review":
        return { label: "قيد المراجعة", badgeClass: "bg-yellow-100 text-yellow-800", dotClass: "bg-yellow-500" }
      case "approved":
        return { label: "مقبول", badgeClass: "bg-green-100 text-green-800", dotClass: "bg-green-500" }
      case "rejected":
        return { label: "مرفوض", badgeClass: "bg-red-100 text-red-800", dotClass: "bg-red-500" }
      default:
        return { label: "غير محدد", badgeClass: "bg-gray-100 text-gray-800", dotClass: "bg-gray-500" }
    }
  }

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

  // Filtered requests based on current filters and view mode
  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesViewMode = viewMode === "active" ? !request.archived : request.archived

      const matchesSearch =
        filters.search === "" ||
        request.applicantName.toLowerCase().includes(filters.search.toLowerCase()) ||
        request.id.toLowerCase().includes(filters.search.toLowerCase()) ||
        request.nationalId.includes(filters.search)

      const matchesType = filters.type === "all" || request.certificateType === filters.type
      const matchesStatus = filters.status === "all" || request.status === filters.status
      const matchesProvince = filters.province === "all" || request.province === filters.province

      return matchesViewMode && matchesSearch && matchesType && matchesStatus && matchesProvince
    })
  }, [requests, filters, viewMode])

  const handleStatusUpdate = (requestId: string, status: string, notes: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: status as any,
              notes: notes,
              lastUpdated: new Date().toISOString().split("T")[0],
              inspector: "المفتش الحالي",
            }
          : req,
      ),
    )

    setActionMessage(`تم تحديث حالة الطلب ${requestId} إلى: ${getStatusInfo(status).label}`)
    setMessageType("success")
    setTimeout(() => {
      setActionMessage("")
      setMessageType("")
    }, 3000)

    setShowModal(false)
    setSelectedRequest(null)
    setReviewerNotes("")
    setNewStatus("")
  }

  const handleSendEmail = (requestId: string) => {
    const request = requests.find((r) => r.id === requestId)
    if (!request) return

    setRequests((prev) => prev.map((req) => (req.id === requestId ? { ...req, emailSent: true } : req)))

    console.log("=== MOCK EMAIL SENT ===")
    console.log(`To: ${request.email}`)
    console.log(`Subject: نتيجة طلب معادلة الشهادة - ${requestId}`)
    console.log(`Status: ${getStatusInfo(request.status).label}`)
    console.log(`Notes: ${request.notes || "لا توجد ملاحظات"}`)
    console.log("========================")

    setActionMessage(`تم إرسال النتيجة بالبريد الإلكتروني للطلب ${requestId}`)
    setMessageType("success")
    setTimeout(() => {
      setActionMessage("")
      setMessageType("")
    }, 3000)
  }

  const handleArchive = (requestId: string) => {
    setRequests((prev) => prev.map((req) => (req.id === requestId ? { ...req, archived: !req.archived } : req)))

    const request = requests.find((r) => r.id === requestId)
    const action = request?.archived ? "إلغاء أرشفة" : "أرشفة"
    setActionMessage(`تم ${action} الطلب ${requestId}`)
    setMessageType("success")
    setTimeout(() => {
      setActionMessage("")
      setMessageType("")
    }, 3000)
  }

  const openRequestModal = (request: Request) => {
    setSelectedRequest(request)
    setNewStatus(request.status)
    setReviewerNotes(request.notes)
    setActiveTab("general")
    setShowModal(true)
  }

  const activeRequests = requests.filter((r) => !r.archived)
  const archivedRequests = requests.filter((r) => r.archived)

  const stats = {
    total: activeRequests.length,
    received: activeRequests.filter((r) => r.status === "received").length,
    underReview: activeRequests.filter((r) => r.status === "under_review").length,
    approved: activeRequests.filter((r) => r.status === "approved").length,
    rejected: activeRequests.filter((r) => r.status === "rejected").length,
    archived: archivedRequests.length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الطلبات</h1>
          <p className="text-gray-600">مراجعة ومتابعة طلبات معادلة الشهادات</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode("active")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === "active" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              النشطة ({stats.total})
            </button>
            <button
              onClick={() => setViewMode("archived")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === "archived" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              الأرشيف ({stats.archived})
            </button>
          </div>
        </div>
      </div>

      {/* Action Message */}
      {actionMessage && (
        <div
          className={`p-4 rounded-lg border animate-fade-in ${
            messageType === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {actionMessage}
          </div>
        </div>
      )}

      {/* Statistics Cards - Only for Active View */}
      {viewMode === "active" && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
            <div className="text-3xl font-bold text-blue-900 mb-1">{stats.total}</div>
            <div className="text-sm text-gray-600">إجمالي النشطة</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
            <div className="text-3xl font-bold text-blue-500 mb-1">{stats.received}</div>
            <div className="text-sm text-gray-600">مستلم</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
            <div className="text-3xl font-bold text-yellow-500 mb-1">{stats.underReview}</div>
            <div className="text-sm text-gray-600">قيد المراجعة</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
            <div className="text-3xl font-bold text-green-500 mb-1">{stats.approved}</div>
            <div className="text-sm text-gray-600">مقبول</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
            <div className="text-3xl font-bold text-red-500 mb-1">{stats.rejected}</div>
            <div className="text-sm text-gray-600">مرفوض</div>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="sticky top-0 z-20 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">البحث برقم الطلب أو الاسم</label>
            <div className="relative">
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="ابحث هنا..."
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">نوع الشهادة</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.type}
              onChange={(e) => setFilters((prev) => ({ ...prev, type: e.target.value }))}
            >
              <option value="all">جميع الأنواع</option>
              <option value="university">شهادة جامعية</option>
              <option value="public-vocational">تكوين مهني (عام)</option>
              <option value="private-vocational">تكوين مهني (خاص)</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">الحالة</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.status}
              onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="all">جميع الحالات</option>
              <option value="received">مستلم</option>
              <option value="under_review">قيد المراجعة</option>
              <option value="approved">مقبول</option>
              <option value="rejected">مرفوض</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">الولاية</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.province}
              onChange={(e) => setFilters((prev) => ({ ...prev, province: e.target.value }))}
            >
              <option value="all">جميع الولايات</option>
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              {viewMode === "active" ? "الطلبات النشطة" : "الطلبات المؤرشفة"} ({filteredRequests.length})
            </h2>
            <div className="text-sm text-gray-600">آخر تحديث: {new Date().toLocaleDateString("ar-DZ")}</div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  رقم الطلب
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الاسم الكامل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  نوع الشهادة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الولاية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-900">{request.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {request.applicantName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {getCertificateTypeName(request.certificateType)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.province}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusInfo(request.status).badgeClass}`}
                    >
                      <div className={`w-2 h-2 rounded-full mr-2 ${getStatusInfo(request.status).dotClass}`}></div>
                      {getStatusInfo(request.status).label}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openRequestModal(request)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        عرض التفاصيل
                      </button>
                      {viewMode === "active" && (request.status === "approved" || request.status === "rejected") && (
                        <button
                          onClick={() => handleArchive(request.id)}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                          title="أرشفة الطلب"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                            />
                          </svg>
                        </button>
                      )}
                      {viewMode === "archived" && (
                        <button
                          onClick={() => handleArchive(request.id)}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                          title="إلغاء الأرشفة"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden">
          <div className="divide-y divide-gray-200">
            {filteredRequests.map((request) => (
              <div key={request.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-blue-900">{request.id}</div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusInfo(request.status).badgeClass}`}
                  >
                    <div className={`w-2 h-2 rounded-full mr-2 ${getStatusInfo(request.status).dotClass}`}></div>
                    {getStatusInfo(request.status).label}
                  </span>
                </div>
                <div className="text-sm font-medium text-gray-900 mb-1">{request.applicantName}</div>
                <div className="text-sm text-gray-600 mb-2">{getCertificateTypeName(request.certificateType)}</div>
                <div className="text-sm text-gray-600 mb-3">{request.province}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openRequestModal(request)}
                    className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    عرض التفاصيل
                  </button>
                  {viewMode === "active" && (request.status === "approved" || request.status === "rejected") && (
                    <button
                      onClick={() => handleArchive(request.id)}
                      className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      title="أرشفة"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                        />
                      </svg>
                    </button>
                  )}
                  {viewMode === "archived" && (
                    <button
                      onClick={() => handleArchive(request.id)}
                      className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      title="إلغاء الأرشفة"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredRequests.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              {viewMode === "active" ? "لا توجد طلبات نشطة" : "لا توجد طلبات مؤرشفة"}
            </h3>
            <p className="text-gray-500">
              {viewMode === "active"
                ? "لم يتم العثور على طلبات نشطة تطابق معايير البحث المحددة"
                : "لم يتم العثور على طلبات مؤرشفة تطابق معايير البحث المحددة"}
            </p>
          </div>
        )}
      </div>

      {/* Request Details Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-blue-900">تفاصيل الطلب - {selectedRequest.id}</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 p-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "general"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  معلومات عامة
                </button>
                <button
                  onClick={() => setActiveTab("documents")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "documents"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  الوثائق ({selectedRequest.documents.length})
                </button>
                <button
                  onClick={() => setActiveTab("notes")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "notes"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  الملاحظات
                </button>
              </nav>
            </div>

            <div className="p-6">
              {/* General Info Tab */}
              {activeTab === "general" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">البيانات الشخصية</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <strong>الاسم الكامل:</strong>
                          <span>{selectedRequest.applicantName}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>رقم التعريف الوطني:</strong>
                          <span className="font-mono">{selectedRequest.nationalId}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>البريد الإلكتروني:</strong>
                          <span className="text-blue-600">{selectedRequest.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>رقم الهاتف:</strong>
                          <span>{selectedRequest.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>الولاية:</strong>
                          <span>{selectedRequest.province}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">تفاصيل الشهادة</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <strong>نوع الشهادة:</strong>
                          <span>{getCertificateTypeName(selectedRequest.certificateType)}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>المؤسسة التعليمية:</strong>
                          <span>{selectedRequest.institutionName}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>التخصص:</strong>
                          <span>{selectedRequest.specialization}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>تاريخ التخرج:</strong>
                          <span>{selectedRequest.graduationDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <strong>تاريخ التقديم:</strong>
                          <span>{selectedRequest.submissionDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusInfo(selectedRequest.status).badgeClass}`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mr-2 ${getStatusInfo(selectedRequest.status).dotClass}`}
                          ></div>
                          {getStatusInfo(selectedRequest.status).label}
                        </span>
                        <div className="text-sm">
                          <div className="font-semibold">آخر تحديث: {selectedRequest.lastUpdated}</div>
                          {selectedRequest.inspector && (
                            <div className="text-gray-600">المفتش: {selectedRequest.inspector}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">حالة البريد الإلكتروني</div>
                        <div
                          className={`font-semibold ${selectedRequest.emailSent ? "text-green-600" : "text-red-600"}`}
                        >
                          {selectedRequest.emailSent ? "تم الإرسال ✅" : "لم يتم الإرسال ❌"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Documents Tab */}
              {activeTab === "documents" && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">الوثائق المرفقة</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedRequest.documents.map((doc, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <svg
                              className="w-8 h-8 text-blue-500"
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
                            <div>
                              <div className="font-medium text-gray-900">{doc.name}</div>
                              <div className="text-sm text-gray-500">{doc.type}</div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button className="inline-flex items-center px-2 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
                              معاينة
                            </button>
                            <button className="inline-flex items-center px-2 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
                              تحميل
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes Tab */}
              {activeTab === "notes" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">تغيير الحالة</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        disabled={selectedRequest.archived}
                      >
                        <option value="received">مستلم</option>
                        <option value="under_review">قيد المراجعة</option>
                        <option value="approved">مقبول ✅</option>
                        <option value="rejected">مرفوض ❌</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">الحالة الحالية</label>
                      <div className="p-2 bg-gray-100 rounded-md">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusInfo(selectedRequest.status).badgeClass}`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mr-2 ${getStatusInfo(selectedRequest.status).dotClass}`}
                          ></div>
                          {getStatusInfo(selectedRequest.status).label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">ملاحظات المفتش</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={4}
                      value={reviewerNotes}
                      onChange={(e) => setReviewerNotes(e.target.value)}
                      placeholder="أدخل ملاحظاتك حول الطلب، أسباب القبول أو الرفض، أو أي تعليقات أخرى..."
                      disabled={selectedRequest.archived}
                    />
                  </div>

                  {selectedRequest.notes && (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <label className="text-sm font-semibold text-blue-900">الملاحظات السابقة:</label>
                      <p className="text-sm text-blue-800 mt-2">{selectedRequest.notes}</p>
                      {selectedRequest.inspector && (
                        <p className="text-xs text-blue-600 mt-1">بواسطة: {selectedRequest.inspector}</p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200">
                    {!selectedRequest.archived && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(selectedRequest.id, newStatus, reviewerNotes)}
                          disabled={!newStatus || !reviewerNotes.trim()}
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          حفظ التغييرات
                        </button>
                        <button
                          onClick={() => handleSendEmail(selectedRequest.id)}
                          disabled={selectedRequest.emailSent}
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          {selectedRequest.emailSent ? "تم إرسال الرد" : "إرسال الرد"}
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setShowModal(false)}
                      className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      إغلاق
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
