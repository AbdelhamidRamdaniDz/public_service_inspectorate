// import type React from "react"
// import { cookies } from "next/headers"
// import { redirect } from "next/navigation"
// import { verifyToken } from "@/lib/auth"
// import AdminLayout from "@/components/admin-layout"

// export default async function AdminLayoutWrapper({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   const cookieStore = await cookies()
//   const token = cookieStore.get("auth-token")?.value

//   if (!token) {
//     redirect("/admin")
//   }

//   const user = verifyToken(token)
//   if (!user) {
//     redirect("/admin")
//   }

//   return <AdminLayout user={user}>{children}</AdminLayout>
// }
// admin-layout-wrapper.tsx
import type React from "react"
import AdminLayout from "@/components/admin-layout"

// ✅ تعريف المستخدم التجريبي
const user = {
  id: "0",
  email: "demo@admin.dz",
  fullName: "مفتش افتراضي",
  role: "admin",
}

export default function AdminLayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminLayout user={user}>{children}</AdminLayout>
}
