"use client"

import { useState } from "react"
import Link from "next/link"
import StatCard from "@/components/stat-card"

export default function AdminOverview() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months")

  // Mock data for statistics
  const stats = {
    totalRequests: 1247,
    pendingReview: 89,
    approvalRate: 78,
    avgProcessingDays: 5.2,
  }

  // Mock data for monthly chart (last 6 months)
  const monthlyData = [
    { month: "يناير", requests: 156 },
    { month: "فبراير", requests: 189 },
    { month: "مارس", requests: 234 },
    { month: "أبريل", requests: 198 },
    { month: "مايو", requests: 267 },
    { month: "يونيو", requests: 203 },
  ]

  // Recent activities
  const recentActivities = [
    {
      id: "1",
      type: "approval",
      message: "تم قبول الطلب REQ001 من أحمد محمد",
      time: "منذ 10 دقائق",
      inspector: "د. محمد الأمين",
    },
    {
      id: "2",
      type: "new_request",
      message: "طلب جديد REQ007 من فاطمة خالد",
      time: "منذ 25 دقيقة",
      inspector: "-",
    },
    {
      id: "3",
      type: "rejection",
      message: "تم رفض الطلب REQ003 - وثائق ناقصة",
      time: "منذ ساعة",
      inspector: "أ. سعاد بن علي",
    },
    {
      id: "4",
      type: "review",
      message: "بدء مراجعة الطلب REQ005",
      time: "منذ ساعتين",
      inspector: "م. كريم بن عيسى",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "approval":
        return "✅"
      case "rejection":
        return "❌"
      case "new_request":
        return "🆕"
      case "review":
        return "👁️"
      default:
        return "📄"
    }
  }

  const maxRequests = Math.max(...monthlyData.map((d) => d.requests))

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-600">نظرة عامة على أداء النظام والإحصائيات</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            الطلبات الجديدة
          </Link>
          <Link
            href="/admin/reports"
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            التقارير
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي الطلبات"
          value={stats.totalRequests.toLocaleString()}
          change="+12% من الشهر الماضي"
          changeType="increase"
          gradient
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          }
        />
        <StatCard
          title="قيد المراجعة"
          value={stats.pendingReview}
          change="-5% من الأسبوع الماضي"
          changeType="decrease"
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="معدل القبول"
          value={`${stats.approvalRate}%`}
          change="+3% من الشهر الماضي"
          changeType="increase"
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          }
        />
        <StatCard
          title="متوسط المعالجة"
          value={`${stats.avgProcessingDays} أيام`}
          change="-0.8 يوم من الشهر الماضي"
          changeType="decrease"
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Requests Chart */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">الطلبات الشهرية</h3>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1"
              >
                <option value="6months">آخر 6 أشهر</option>
                <option value="12months">آخر 12 شهر</option>
                <option value="year">هذا العام</option>
              </select>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-16 text-sm text-gray-600 text-right">{data.month}</div>
                  <div className="flex-1">
                    <div className="bg-gray-200 rounded-full h-6 relative">
                      <div
                        className="bg-blue-600 h-6 rounded-full flex items-center justify-end px-2 transition-all duration-500"
                        style={{ width: `${(data.requests / maxRequests) * 100}%` }}
                      >
                        <span className="text-white text-xs font-medium">{data.requests}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">النشاطات الأخيرة</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <span className="text-lg">{getActivityIcon(activity.type)}</span>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{activity.time}</span>
                      {activity.inspector !== "-" && (
                        <>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500">{activity.inspector}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200">
              <Link href="/admin" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                عرض جميع النشاطات →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">إجراءات سريعة</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/admin?status=received"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">الطلبات الجديدة</h4>
                <p className="text-sm text-gray-600">مراجعة الطلبات المستلمة حديثاً</p>
              </div>
            </Link>

            <Link
              href="/admin?status=under_review"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">قيد المراجعة</h4>
                <p className="text-sm text-gray-600">متابعة الطلبات قيد المعالجة</p>
              </div>
            </Link>

            <Link
              href="/admin/reports"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">التقارير</h4>
                <p className="text-sm text-gray-600">إنشاء وتصدير التقارير</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
