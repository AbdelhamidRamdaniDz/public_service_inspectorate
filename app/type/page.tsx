"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"

export default function CertificateTypePage() {
  const router = useRouter()

  const certificateTypes = [
    {
      id: "university",
      title: "شهادة جامعية",
      description: "معادلة الشهادات الجامعية (ليسانس، ماستر، دكتوراه)",
      color: "bg-blue-500",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
          />
        </svg>
      ),
      requirements: ["نسخة من الشهادة الأصلية", "كشف النقاط التفصيلي", "برنامج الدراسة", "شهادة الميلاد"],
    },
    {
      id: "public-vocational",
      title: "تكوين مهني (قطاع عام)",
      description: "معادلة شهادات التكوين المهني من المؤسسات العمومية",
      color: "bg-green-500",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
      requirements: ["شهادة التكوين المهني", "كشف النقاط", "شهادة التربص", "بطاقة التعريف الوطنية"],
    },
    {
      id: "private-vocational",
      title: "تكوين مهني (قطاع خاص)",
      description: "معادلة شهادات التكوين المهني من المؤسسات الخاصة",
      color: "bg-orange-500",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
      requirements: ["شهادة التكوين المهني", "اعتماد المؤسسة", "برنامج التكوين", "شهادة التربص العملي"],
    },
  ]

  const handleTypeSelect = (type: string) => {
    router.push(`/apply?type=${type}`)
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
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
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl font-bold text-blue-900 mb-4">اختر نوع الشهادة</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            يرجى اختيار نوع الشهادة التي تريد معادلتها لمتابعة عملية التقديم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificateTypes.map((type, index) => (
            <div
              key={type.id}
              className="card card-hover cursor-pointer border-2 hover:border-blue-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleTypeSelect(type.id)}
            >
              <div className="card-header text-center">
                <div className={`w-16 h-16 ${type.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  {type.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{type.title}</h3>
                <p className="text-slate-600">{type.description}</p>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700">الوثائق المطلوبة:</h4>
                  <ul className="space-y-2">
                    {type.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center text-sm text-slate-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-3 flex-shrink-0"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="btn btn-primary w-full mt-6" onClick={() => handleTypeSelect(type.id)}>
                  اختيار هذا النوع
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div
            className="card max-w-2xl mx-auto bg-blue-50 border-blue-200 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="card-content pt-6">
              <h3 className="font-semibold text-blue-900 mb-2">ملاحظة مهمة</h3>
              <p className="text-blue-800 text-sm">
                تأكد من توفر جميع الوثائق المطلوبة قبل بدء عملية التقديم. يمكنك رفع الملفات بصيغة PDF أو صور بجودة عالية
                (JPG, PNG) بحد أقصى 5 ميجابايت للملف الواحد.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
