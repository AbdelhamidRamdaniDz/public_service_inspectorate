import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "منصة معادلة الشهادات – مفتشية الوظيفة العمومية",
  description: "منصة إلكترونية لطلب معادلة الشهادات الجامعية والمهنية في الجزائر",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-cairo antialiased">{children}</body>
    </html>
  )
}
