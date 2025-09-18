"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, CheckCircle, AlertTriangle, Clock, TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle: string
  icon: React.ElementType
  trend?: {
    value: string
    direction: "up" | "down"
    isPositive: boolean
  }
  status?: "success" | "warning" | "error" | "info"
}

function StatCard({ title, value, subtitle, icon: Icon, trend, status = "info" }: StatCardProps) {
  const statusStyles = {
    success: "border-l-green-500",
    warning: "border-l-amber-500",
    error: "border-l-red-500",
    info: "border-l-blue-500",
  }

  const iconColors = {
    success: "text-green-600",
    warning: "text-amber-600",
    error: "text-red-600",
    info: "text-blue-600",
  }

  return (
    <Card className={`transition-all duration-200 hover:shadow-md border-l-4 ${statusStyles[status]}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColors[status]}`} />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline space-x-2">
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          {trend && (
            <div className={`flex items-center text-xs ${trend.isPositive ? "text-green-600" : "text-red-600"}`}>
              {trend.direction === "up" ? (
                <TrendingUp className="h-3 w-3 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1" />
              )}
              {trend.value}
            </div>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
      </CardContent>
    </Card>
  )
}

export function CollectionStats() {
  const stats = [
    {
      title: "Expected This Week",
      value: 24,
      subtitle: "Financial Reports & Capital Calls",
      icon: Calendar,
      status: "info" as const,
      trend: {
        value: "+12%",
        direction: "up" as const,
        isPositive: true,
      },
    },
    {
      title: "Received On Time",
      value: "89%",
      subtitle: "18 of 20 portals delivering",
      icon: CheckCircle,
      status: "success" as const,
      trend: {
        value: "+5%",
        direction: "up" as const,
        isPositive: true,
      },
    },
    {
      title: "Overdue Documents",
      value: 3,
      subtitle: "Average 2.3 days late",
      icon: AlertTriangle,
      status: "error" as const,
      trend: {
        value: "-2",
        direction: "down" as const,
        isPositive: true,
      },
    },
    {
      title: "Currently Processing",
      value: 7,
      subtitle: "AI extraction in progress",
      icon: Clock,
      status: "warning" as const,
      trend: {
        value: "+3",
        direction: "up" as const,
        isPositive: false,
      },
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Collection Overview</h2>
        <Badge variant="outline" className="text-xs">
          Last updated: 2 minutes ago
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex items-center space-x-2 pt-2">
        <Badge variant="secondary" className="cursor-pointer hover:bg-gray-700 hover:text-white">
          View Overdue Details
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:border-gray-700">
          Processing Queue
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:border-gray-700">
          Source Status
        </Badge>
      </div>
    </div>
  )
}
