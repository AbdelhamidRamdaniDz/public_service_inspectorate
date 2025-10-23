"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const trackingNumber = searchParams.get("tracking") || "REQ12345678"

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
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
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-green-700 mb-4">تم إرسال طلبك بنجاح!</h1>
          <p className="text-slate-600 mb-8">
            شكراً لك على تقديم طلب معادلة الشهادة. سيتم مراجعة طلبك من قبل فريقنا المختص.
          </p>

          {/* Tracking Information */}
          <div className="card mb-8">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                معلومات الطلب
              </h2>
            </div>
            <div className="card-content space-y-4">
              <div className="text-center">
                <div className="text-sm text-slate-600">رقم الطلب</div>
                <div className="text-2xl font-bold text-blue-900 mt-1">{trackingNumber}</div>
                <span className="badge badge-blue mt-2">مستلم</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                <div className="text-center">
                  <svg
                    className="w-6 h-6 text-blue-500 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div className="font-semibold">وقت المعالجة المتوقع</div>
                  <div className="text-sm text-slate-600">10-20 يوم عمل</div>
                </div>
                <div className="text-center">
                  <svg
                    className="w-6 h-6 text-green-500 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div className="font-semibold">تأكيد بالبريد الإلكتروني</div>
                  <div className="text-sm text-slate-600">تم الإرسال</div>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="card bg-blue-50 border-blue-200 mb-8">
            <div className="card-content pt-6">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div className="text-right">
                  <h3 className="font-semibold text-blue-900 mb-2">ملاحظة مهمة</h3>
                  <p className="text-blue-800 text-sm">
                    ستتلقى النتيجة النهائية (الموافقة أو الرفض) مع الشهادة المعادلة عبر البريد الإلكتروني المسجل في
                    طلبك. يرجى التأكد من فحص صندوق البريد الوارد وصندوق الرسائل غير المرغوب فيها.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`/track?number=${trackingNumber}`} className="btn btn-primary btn-lg">
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              تتبع حالة الطلب
            </Link>
            <Link href="/" className="btn btn-outline btn-lg">
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              العودة للرئيسية
            </Link>
          </div>

          {/* Next Steps */}
          <div className="mt-12 text-center">
            <h3 className="font-semibold text-slate-700 mb-4">الخطوات التالية</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-blue-600 font-semibold">1</span>
                </div>
                <div className="font-medium">مراجعة الطلب</div>
                <div className="text-slate-600">سيتم مراجعة طلبك والوثائق المرفقة</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-blue-600 font-semibold">2</span>
                </div>
                <div className="font-medium">اتخاذ القرار</div>
                <div className="text-slate-600">سيتم اتخاذ قرار الموافقة أو الرفض</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-blue-600 font-semibold">3</span>
                </div>
                <div className="font-medium">إرسال النتيجة</div>
                <div className="text-slate-600">ستتلقى النتيجة عبر البريد الإلكتروني</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
