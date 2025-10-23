"use client"

import { useState } from "react"

interface ReportData {
  period: string
  totalRequests: number
  approvedRequests: number
  rejectedRequests: number
  pendingRequests: number
  avgProcessingTime: number
  byProvince: Array<{ province: string; count: number }>
  byCertificateType: Array<{ type: string; count: number }>
  byInspector: Array<{ inspector: string; handled: number }>
}

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState({
    from: "2025-01-01",
    to: "2025-01-30",
  })

  const [filters, setFilters] = useState({
    reportType: "monthly",
    province: "all",
    certificateType: "all",
    inspector: "all",
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedReport, setGeneratedReport] = useState<ReportData | null>(null)

  // Mock report data
  const mockReportData: ReportData = {
    period: "يناير 2025",
    totalRequests: 1247,
    approvedRequests: 972,
    rejectedRequests: 186,
    pendingRequests: 89,
    avgProcessingTime: 5.2,
    byProvince: [
      { province: "الجزائر", count: 234 },
      { province: "وهران", count: 189 },
      { province: "قسنطينة", count: 156 },
      { province: "سطيف", count: 134 },
      { province: "تلمسان", count: 98 },
      { province: "بجاية", count: 87 },
      { province: "باتنة", count: 76 },
      { province: "عنابة", count: 65 },
    ],
    byCertificateType: [
      { type: "شهادة جامعية", count: 687 },
      { type: "تكوين مهني (عام)", count: 324 },
      { type: "تكوين مهني (خاص)", count: 236 },
    ],
    byInspector: [
      { inspector: "د. محمد أحمد الزهراني", handled: 245 },
      { inspector: "أ. فاطمة علي بن صالح", handled: 189 },
      { inspector: "م. عبد الرحمن خالد", handled: 156 },
      { inspector: "أ. يوسف أحمد التونسي", handled: 134 },
      { inspector: "د. سعاد محمد العلوي", handled: 98 },
    ],
  }

  const provinces = [
    "الجزائر",
    "وهران",
    "قسنطينة",
    "سطيف",
    "تلمسان",
    "بجاية",
    "باتنة",
    "عنابة",
    "سكيكدة",
    "جيجل",
    "تيزي وزو",
    "البليدة",
    "بومرداس",
    "تيبازة",
    "المدية",
  ]

  const inspectors = [
    "د. محمد أحمد الزهراني",
    "أ. فاطمة علي بن صالح",
    "م. عبد الرحمن خالد",
    "أ. يوسف أحمد التونسي",
    "د. سعاد محمد العلوي",
  ]

  const handleGenerateReport = () => {
    setIsGenerating(true)

    // Simulate report generation
    setTimeout(() => {
      setGeneratedReport(mockReportData)
      setIsGenerating(false)
      console.log("تم إنشاء التقرير:", { filters, dateRange })
    }, 2000)
  }

  const handleExport = (format: "pdf" | "excel") => {
    console.log(`تصدير التقرير بصيغة ${format.toUpperCase()}`)
    alert(`تم تصدير التقرير بصيغة ${format.toUpperCase()} بنجاح! (محاكاة)`)
  }

  const handleEmailReport = () => {
    console.log("إرسال التقرير بالبريد الإلكتروني")
    alert("تم إرسال التقرير بالبريد الإلكتروني بنجاح! (محاكاة)")
  }

  const getReportTypeName = (type: string) => {
    switch (type) {
      case "monthly":
        return "التقرير الشهري الشامل"
      case "quarterly":
        return "التقرير الربع سنوي"
      case "yearly":
        return "التقرير السنوي"
      case "performance":
        return "تقرير الأداء"
      case "province":
        return "تقرير الولايات"
      case "trends":
        return "تقرير الاتجاهات"
      default:
        return "تقرير مخصص"
    }
  }

  const reportCards = [
    {
      id: "monthly",
      title: "التقرير الشهري الشامل",
      description: "إحصائيات شاملة للطلبات والمعالجة الشهرية",
      icon: "📄",
      color: "bg-blue-50 border-blue-200 text-blue-800",
    },
    {
      id: "performance",
      title: "تقرير الأداء",
      description: "مقاييس الأداء للمفتشين ومعدلات المعالجة",
      icon: "📊",
      color: "bg-green-50 border-green-200 text-green-800",
    },
    {
      id: "province",
      title: "تقرير الولايات",
      description: "توزيع الطلبات والإحصائيات حسب الولايات",
      icon: "🏢",
      color: "bg-purple-50 border-purple-200 text-purple-800",
    },
    {
      id: "trends",
      title: "تقرير الاتجاهات",
      description: "تحليل الاتجاهات والأنماط الزمنية",
      icon: "📈",
      color: "bg-orange-50 border-orange-200 text-orange-800",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">التقارير والإحصائيات</h1>
          <p className="text-gray-600">إنتاج وتصدير التقارير الشاملة</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">إعدادات التقرير</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📅 من تاريخ</label>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={dateRange.from}
              onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📅 إلى تاريخ</label>
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={dateRange.to}
              onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📋 نوع التقرير</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.reportType}
              onChange={(e) => setFilters({ ...filters, reportType: e.target.value })}
            >
              <option value="monthly">شهري</option>
              <option value="quarterly">ربع سنوي</option>
              <option value="yearly">سنوي</option>
              <option value="performance">الأداء</option>
              <option value="province">الولايات</option>
              <option value="trends">الاتجاهات</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📍 الولاية</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.province}
              onChange={(e) => setFilters({ ...filters, province: e.target.value })}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📜 نوع الشهادة</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.certificateType}
              onChange={(e) => setFilters({ ...filters, certificateType: e.target.value })}
            >
              <option value="all">جميع الأنواع</option>
              <option value="university">شهادة جامعية</option>
              <option value="public-vocational">تكوين مهني (عام)</option>
              <option value="private-vocational">تكوين مهني (خاص)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">👤 المفتش</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filters.inspector}
              onChange={(e) => setFilters({ ...filters, inspector: e.target.value })}
            >
              <option value="all">جميع المفتشين</option>
              {inspectors.map((inspector) => (
                <option key={inspector} value={inspector}>
                  {inspector}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                جاري الإنشاء...
              </>
            ) : (
              <>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                إنشاء التقرير
              </>
            )}
          </button>
          <button
            onClick={() => handleExport("pdf")}
            disabled={!generatedReport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            تصدير PDF
          </button>
          <button
            onClick={() => handleExport("excel")}
            disabled={!generatedReport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            تصدير Excel
          </button>
          <button
            onClick={handleEmailReport}
            disabled={!generatedReport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            إرسال بالبريد
          </button>
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportCards.map((card) => (
          <div
            key={card.id}
            className={`rounded-lg border-2 p-6 cursor-pointer transition-all hover:shadow-lg ${
              filters.reportType === card.id
                ? card.color + " border-opacity-100"
                : "bg-white border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => setFilters({ ...filters, reportType: card.id })}
          >
            <div className="text-center">
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Generated Report Display */}
      {generatedReport && (
        <div className="space-y-6">
          {/* Report Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {getReportTypeName(filters.reportType)} - {generatedReport.period}
              </h2>
              <div className="text-sm text-gray-500">تم الإنشاء: {new Date().toLocaleDateString("ar-DZ")}</div>
            </div>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-900">{generatedReport.totalRequests}</div>
                <div className="text-sm text-blue-700">إجمالي الطلبات</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-900">{generatedReport.approvedRequests}</div>
                <div className="text-sm text-green-700">مقبول</div>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-red-900">{generatedReport.rejectedRequests}</div>
                <div className="text-sm text-red-700">مرفوض</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-yellow-900">{generatedReport.pendingRequests}</div>
                <div className="text-sm text-yellow-700">قيد المراجعة</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Certificate Types Distribution */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">توزيع الطلبات حسب النوع</h3>
              <div className="space-y-4">
                {generatedReport.byCertificateType.map((item, index) => {
                  const percentage = (item.count / generatedReport.totalRequests) * 100
                  const colors = ["bg-blue-600", "bg-green-600", "bg-orange-600"]
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-700">{item.type}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className={`${colors[index]} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium w-12 text-right">{item.count}</span>
                        <span className="text-xs text-gray-500 w-12 text-right">{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Top Provinces */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">أكثر الولايات طلباً</h3>
              <div className="space-y-3">
                {generatedReport.byProvince.slice(0, 5).map((item, index) => {
                  const percentage = (item.count / generatedReport.totalRequests) * 100
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-semibold text-blue-800">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{item.province}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(item.count / generatedReport.byProvince[0].count) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium w-8 text-right">{item.count}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Inspector Performance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">أداء المفتشين</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-right py-3 px-4 font-medium text-gray-700">المفتش</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">الطلبات المراجعة</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">النسبة من الإجمالي</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">التوزيع</th>
                  </tr>
                </thead>
                <tbody>
                  {generatedReport.byInspector.map((inspector, index) => {
                    const percentage = (inspector.handled / generatedReport.totalRequests) * 100
                    return (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-3 px-4 font-medium">{inspector.inspector}</td>
                        <td className="py-3 px-4">{inspector.handled}</td>
                        <td className="py-3 px-4">{percentage.toFixed(1)}%</td>
                        <td className="py-3 px-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-600 h-2 rounded-full"
                              style={{
                                width: `${(inspector.handled / generatedReport.byInspector[0].handled) * 100}%`,
                              }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">مقاييس إضافية</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900 mb-2">
                  {((generatedReport.approvedRequests / generatedReport.totalRequests) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">معدل القبول</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-900 mb-2">{generatedReport.avgProcessingTime}</div>
                <div className="text-sm text-gray-600">متوسط وقت المعالجة (أيام)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-900 mb-2">
                  {Math.round(generatedReport.totalRequests / 30)}
                </div>
                <div className="text-sm text-gray-600">متوسط الطلبات اليومية</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* No Report Generated State */}
      {!generatedReport && !isGenerating && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">لم يتم إنشاء تقرير بعد</h3>
          <p className="text-gray-500 mb-4">اختر المعايير المطلوبة واضغط على "إنشاء التقرير" لعرض البيانات</p>
          <button
            onClick={handleGenerateReport}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            إنشاء التقرير الأول
          </button>
        </div>
      )}
    </div>
  )
}
