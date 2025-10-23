import Link from "next/link"

export default function HomePage() {
  const stats = [
    { label: "الطلبات المعالجة", value: "12,450" },
    { label: "متوسط وقت المعالجة", value: "15 يوم" },
    { label: "المستخدمين النشطين", value: "3,200" },
    { label: "معدل القبول", value: "87%" },
  ]

  const faqs = [
    {
      question: "ما هي الوثائق المطلوبة لمعادلة الشهادة الجامعية؟",
      answer: "نسخة من الشهادة الأصلية، كشف النقاط، نسخة من بطاقة التعريف الوطنية، وشهادة الميلاد.",
    },
    {
      question: "كم يستغرق وقت معالجة الطلب؟",
      answer: "يتراوح وقت المعالجة بين 10 إلى 20 يوم عمل حسب نوع الشهادة ومدى اكتمال الملف.",
    },
    {
      question: "هل يمكنني تتبع حالة طلبي؟",
      answer: "نعم، يمكنك تتبع حالة طلبك باستخدام رقم الطلب ورقم التعريف الوطني.",
    },
    {
      question: "ماذا لو تم رفض طلبي؟",
      answer: "في حالة الرفض، ستتلقى إشعاراً بالأسباب ويمكنك إعادة تقديم الطلب بعد تصحيح النواقص.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-900">مفتشية الوظيفة العمومية</h1>
                <p className="text-sm text-slate-600">الجمهورية الجزائرية الديمقراطية الشعبية</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/admin" className="btn btn-outline btn-sm">
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                دخول المفتشين
              </Link>
              <span className="badge badge-gray">النسخة 1.0</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 animate-fade-in">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">منصة معادلة الشهادات</h2>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            منصة إلكترونية موحدة لطلب معادلة الشهادات الجامعية والمهنية، تهدف إلى تبسيط الإجراءات وتسريع عملية المعالجة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/type" className="btn btn-primary btn-lg">
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              تقديم طلب جديد
            </Link>
            <Link href="/track" className="btn btn-outline btn-lg">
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
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">إحصائيات المنصة</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="card text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-content pt-6">
                  <div className="text-3xl font-bold text-blue-900 mb-2">{stat.value}</div>
                  <div className="text-slate-600">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">الأسئلة الشائعة</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card-header">
                  <h4 className="text-lg font-semibold">{faq.question}</h4>
                </div>
                <div className="card-content">
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-4 bg-blue-900 text-white">
        <div className="container mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">معلومات الاتصال</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <h4 className="font-semibold mb-2">الهاتف</h4>
              <p>021 XX XX XX</p>
            </div>
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <h4 className="font-semibold mb-2">البريد الإلكتروني</h4>
              <p>info@equivalence.gov.dz</p>
            </div>
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <h4 className="font-semibold mb-2">العنوان</h4>
              <p>الجزائر العاصمة، الجزائر</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="mb-4">© 2024 مفتشية الوظيفة العمومية - جميع الحقوق محفوظة</p>
          <div className="flex justify-center gap-6 text-sm">
            <Link href="#" className="hover:text-blue-300 transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="#" className="hover:text-blue-300 transition-colors">
              شروط الاستخدام
            </Link>
            <Link href="#" className="hover:text-blue-300 transition-colors">
              المساعدة
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
