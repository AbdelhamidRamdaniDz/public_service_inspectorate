import type React from "react"
interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: "increase" | "decrease" | "neutral"
  icon?: React.ReactNode
  gradient?: boolean
}

export default function StatCard({ title, value, change, changeType, icon, gradient }: StatCardProps) {
  const getChangeColor = () => {
    switch (changeType) {
      case "increase":
        return "text-green-600"
      case "decrease":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getChangeIcon = () => {
    switch (changeType) {
      case "increase":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        )
      case "decrease":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div
      className={`rounded-lg p-6 ${
        gradient ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white" : "bg-white border border-gray-200 shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${gradient ? "text-blue-100" : "text-gray-600"}`}>{title}</p>
          <p className={`text-3xl font-bold mt-2 ${gradient ? "text-white" : "text-gray-900"}`}>{value}</p>
          {change && (
            <div className={`flex items-center gap-1 mt-2 ${gradient ? "text-blue-100" : getChangeColor()}`}>
              {getChangeIcon()}
              <span className="text-sm font-medium">{change}</span>
            </div>
          )}
        </div>
        {icon && <div className={gradient ? "text-blue-200" : "text-gray-400"}>{icon}</div>}
      </div>
    </div>
  )
}
