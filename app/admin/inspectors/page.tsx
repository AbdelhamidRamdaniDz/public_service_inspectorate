"use client"

import { useState } from "react"

interface Inspector {
  id: string
  fullName: string
  email: string
  role: "مفتش عادي" | "مدير النظام"
  status: "نشط" | "معطل"
  reviewsCount: number
  joinDate: string
  lastActive: string
}

export default function InspectorManagementPage() {
  const [inspectors, setInspectors] = useState<Inspector[]>([
    {
      id: "INS001",
      fullName: "د. محمد أحمد الزهراني",
      email: "m.alzahrani@equivalence.gov.dz",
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
      role: "مفتش عادي",
      status: "نشط",
      reviewsCount: 189,
      joinDate: "2023-03-20",
      lastActive: "2025-01-30 08:15",
    },
    {
      id: "INS003",
      fullName: "م. عبد الرحمن خالد",
      email: "a.khaled@equivalence.gov.dz",
      role: "مفتش عادي",
      status: "نشط",
      reviewsCount: 156,
      joinDate: "2023-06-10",
      lastActive: "2025-01-29 16:45",
    },
    {
      id: "INS004",
      fullName: "د. سعاد محمد العلوي",
      email: "s.alaoui@equivalence.gov.dz",
      role: "مفتش عادي",
      status: "معطل",
      reviewsCount: 98,
      joinDate: "2022-11-05",
      lastActive: "2025-01-25 14:20",
    },
    {
      id: "INS005",
      fullName: "أ. يوسف أحمد التونسي",
      email: "y.tunisi@equivalence.gov.dz",
      role: "مفتش عادي",
      status: "نشط",
      reviewsCount: 134,
      joinDate: "2023-09-12",
      lastActive: "2025-01-30 07:50",
    },
  ])

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedInspector, setSelectedInspector] = useState<Inspector | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "نشط" | "معطل">("all")
  const [roleFilter, setRoleFilter] = useState<"all" | "مفتش عادي" | "مدير النظام">("all")
  const [actionMessage, setActionMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  const [newInspector, setNewInspector] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "مفتش عادي" as "مفتش عادي" | "مدير النظام",
  })

  // Filter inspectors based on search and filters
  const filteredInspectors = inspectors.filter((inspector) => {
    const matchesSearch =
      inspector.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspector.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspector.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || inspector.status === statusFilter
    const matchesRole = roleFilter === "all" || inspector.role === roleFilter

    return matchesSearch && matchesStatus && matchesRole
  })

  const stats = {
    total: inspectors.length,
    active: inspectors.filter((i) => i.status === "نشط").length,
    inactive: inspectors.filter((i) => i.status === "معطل").length,
    totalReviews: inspectors.reduce((sum, i) => sum + i.reviewsCount, 0),
  }

  const showMessage = (message: string, type: "success" | "error") => {
    setActionMessage(message)
    setMessageType(type)
    setTimeout(() => {
      setActionMessage("")
      setMessageType("")
    }, 3000)
  }

  const handleAddInspector = () => {
    if (!newInspector.fullName || !newInspector.email || !newInspector.password) {
      showMessage("يرجى ملء جميع الحقول المطلوبة", "error")
      return
    }

    if (inspectors.some((i) => i.email === newInspector.email)) {
      showMessage("البريد الإلكتروني مستخدم بالفعل", "error")
      return
    }

    const inspector: Inspector = {
      id: `INS${String(inspectors.length + 1).padStart(3, "0")}`,
      fullName: newInspector.fullName,
      email: newInspector.email,
      role: newInspector.role,
      status: "نشط",
      reviewsCount: 0,
      joinDate: new Date().toISOString().split("T")[0],
      lastActive: "-",
    }

    setInspectors([...inspectors, inspector])
    setNewInspector({ fullName: "", email: "", password: "", role: "مفتش عادي" })
    setShowAddModal(false)
    showMessage(`تم إضافة المفتش ${inspector.fullName} بنجاح`, "success")
  }

  const handleEditInspector = () => {
    if (!selectedInspector) return

    setInspectors((prev) =>
      prev.map((inspector) => (inspector.id === selectedInspector.id ? selectedInspector : inspector)),
    )
    setShowEditModal(false)
    setSelectedInspector(null)
    showMessage(`تم تحديث بيانات المفتش بنجاح`, "success")
  }

  const handleToggleStatus = (inspectorId: string) => {
    const inspector = inspectors.find((i) => i.id === inspectorId)
    if (!inspector) return

    const newStatus = inspector.status === "نشط" ? "معطل" : "نشط"

    setInspectors((prev) => prev.map((i) => (i.id === inspectorId ? { ...i, status: newStatus } : i)))

    const action = newStatus === "نشط" ? "تفعيل" : "تعطيل"
    showMessage(`تم ${action} حساب ${inspector.fullName}`, "success")
  }

  const handleDeleteInspector = (inspectorId: string) => {
    const inspector = inspectors.find((i) => i.id === inspectorId)
    if (!inspector) return

    if (
      window.confirm(`هل أنت متأكد من حذف المفتش ${inspector.fullName}؟\nسيتم حذف جميع البيانات المرتبطة به نهائياً.`)
    ) {
      setInspectors((prev) => prev.filter((i) => i.id !== inspectorId))
      showMessage(`تم حذف المفتش ${inspector.fullName}`, "success")
    }
  }

  const openEditModal = (inspector: Inspector) => {
    setSelectedInspector({ ...inspector })
    setShowEditModal(true)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المفتشين</h1>
          <p className="text-gray-600">إضافة وتعديل وإدارة حسابات المراجعين</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          إضافة مفتش جديد
        </button>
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={messageType === "success" ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"}
              />
            </svg>
            {actionMessage}
          </div>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-blue-900 mb-1">{stats.total}</div>
          <div className="text-sm text-gray-600">إجمالي المفتشين</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-1">{stats.active}</div>
          <div className="text-sm text-gray-600">نشط</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-red-600 mb-1">{stats.inactive}</div>
          <div className="text-sm text-gray-600">معطل</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-1">{stats.totalReviews}</div>
          <div className="text-sm text-gray-600">إجمالي المراجعات</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">البحث</label>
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
                placeholder="ابحث بالاسم أو البريد..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">جميع الحالات</option>
              <option value="نشط">نشط</option>
              <option value="معطل">معطل</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الدور</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
            >
              <option value="all">جميع الأدوار</option>
              <option value="مفتش عادي">مفتش عادي</option>
              <option value="مدير النظام">مدير النظام</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm("")
                setStatusFilter("all")
                setRoleFilter("all")
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              إعادة تعيين
            </button>
          </div>
        </div>
      </div>

      {/* Inspectors Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">قائمة المفتشين ({filteredInspectors.length})</h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الاسم الكامل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  البريد الإلكتروني
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الدور
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  عدد الطلبات المراجعة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  آخر دخول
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
              {filteredInspectors.map((inspector) => (
                <tr key={inspector.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center ml-3">
                        <span className="text-blue-700 font-semibold text-sm">
                          {inspector.fullName.split(" ")[0].charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{inspector.fullName}</div>
                        <div className="text-sm text-gray-500">منذ {inspector.joinDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{inspector.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        inspector.role === "مدير النظام" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {inspector.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">
                    {inspector.reviewsCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{inspector.lastActive}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        inspector.status === "نشط" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {inspector.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditModal(inspector)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        تعديل
                      </button>
                      <button
                        onClick={() => handleToggleStatus(inspector.id)}
                        className={`inline-flex items-center px-3 py-1.5 border shadow-sm text-sm font-medium rounded-md ${
                          inspector.status === "نشط"
                            ? "border-red-300 text-red-700 bg-white hover:bg-red-50"
                            : "border-green-300 text-green-700 bg-white hover:bg-green-50"
                        }`}
                      >
                        {inspector.status === "نشط" ? "تعطيل" : "تفعيل"}
                      </button>
                      <button
                        onClick={() => handleDeleteInspector(inspector.id)}
                        className="inline-flex items-center px-3 py-1.5 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                      >
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden">
          <div className="divide-y divide-gray-200">
            {filteredInspectors.map((inspector) => (
              <div key={inspector.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center ml-3">
                      <span className="text-blue-700 font-semibold text-sm">
                        {inspector.fullName.split(" ")[0].charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{inspector.fullName}</div>
                      <div className="text-sm text-gray-500">{inspector.email}</div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      inspector.status === "نشط" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {inspector.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500">الدور:</span>
                    <span className="mr-2 font-medium">{inspector.role}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">المراجعات:</span>
                    <span className="mr-2 font-medium">{inspector.reviewsCount}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(inspector)}
                    className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => handleToggleStatus(inspector.id)}
                    className={`flex-1 inline-flex justify-center items-center px-3 py-2 border shadow-sm text-sm font-medium rounded-md ${
                      inspector.status === "نشط"
                        ? "border-red-300 text-red-700 bg-white hover:bg-red-50"
                        : "border-green-300 text-green-700 bg-white hover:bg-green-50"
                    }`}
                  >
                    {inspector.status === "نشط" ? "تعطيل" : "تفعيل"}
                  </button>
                  <button
                    onClick={() => handleDeleteInspector(inspector.id)}
                    className="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredInspectors.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">لا توجد نتائج</h3>
            <p className="text-gray-500">لم يتم العثور على مفتشين يطابقون معايير البحث المحددة</p>
          </div>
        )}
      </div>

      {/* Add Inspector Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">إضافة مفتش جديد</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={newInspector.fullName}
                  onChange={(e) => setNewInspector({ ...newInspector, fullName: e.target.value })}
                  placeholder="أدخل الاسم الكامل"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني *</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={newInspector.email}
                  onChange={(e) => setNewInspector({ ...newInspector, email: e.target.value })}
                  placeholder="example@equivalence.gov.dz"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور *</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={newInspector.password}
                  onChange={(e) => setNewInspector({ ...newInspector, password: e.target.value })}
                  placeholder="أدخل كلمة المرور"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الدور *</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={newInspector.role}
                  onChange={(e) => setNewInspector({ ...newInspector, role: e.target.value as any })}
                >
                  <option value="مفتش عادي">مفتش عادي</option>
                  <option value="مدير النظام">مدير النظام</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={handleAddInspector}
                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                إضافة المفتش
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setNewInspector({ fullName: "", email: "", password: "", role: "مفتش عادي" })
                }}
                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Inspector Modal */}
      {showEditModal && selectedInspector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">تعديل بيانات المفتش</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedInspector.fullName}
                  onChange={(e) => setSelectedInspector({ ...selectedInspector, fullName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني *</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedInspector.email}
                  onChange={(e) => setSelectedInspector({ ...selectedInspector, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الدور *</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedInspector.role}
                  onChange={(e) => setSelectedInspector({ ...selectedInspector, role: e.target.value as any })}
                >
                  <option value="مفتش عادي">مفتش عادي</option>
                  <option value="مدير النظام">مدير النظام</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedInspector.status}
                  onChange={(e) => setSelectedInspector({ ...selectedInspector, status: e.target.value as any })}
                >
                  <option value="نشط">نشط</option>
                  <option value="معطل">معطل</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={handleEditInspector}
                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-900 hover:bg-blue-800"
              >
                حفظ التغييرات
              </button>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setSelectedInspector(null)
                }}
                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
