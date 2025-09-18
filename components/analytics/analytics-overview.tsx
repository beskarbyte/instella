"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target } from "lucide-react"

const keyMetrics = [
  {
    title: "Portfolio IRR",
    value: "19.2%",
    change: "+2.1%",
    trend: "up",
    benchmark: "Industry: 16.8%",
    status: "outperforming",
  },
  {
    title: "Total Value Multiple",
    value: "2.4x",
    change: "+0.3x",
    trend: "up",
    benchmark: "Target: 2.2x",
    status: "exceeding",
  },
  {
    title: "Portfolio Beta",
    value: "1.15",
    change: "-0.05",
    trend: "down",
    benchmark: "Market: 1.0",
    status: "moderate",
  },
  {
    title: "Concentration Risk",
    value: "Medium",
    change: "Stable",
    trend: "neutral",
    benchmark: "Top 5: 42%",
    status: "acceptable",
  },
]

const statusColors = {
  outperforming: "bg-green-100 text-green-800",
  exceeding: "bg-blue-100 text-blue-800",
  moderate: "bg-yellow-100 text-yellow-800",
  acceptable: "bg-gray-100 text-gray-800",
}

export function AnalyticsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {keyMetrics.map((metric) => (
        <Card key={metric.title} className="card-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))]">{metric.title}</CardTitle>
              {metric.trend === "up" ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : metric.trend === "down" ? (
                <TrendingDown className="h-4 w-4 text-red-600" />
              ) : (
                <Target className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold brand-text">{metric.value}</div>
            <div
              className={`text-sm mt-1 ${metric.trend === "up" ? "text-green-600" : metric.trend === "down" ? "text-red-600" : "text-[rgb(var(--text-secondary))]"}`}
            >
              {metric.change}
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-[rgb(var(--text-secondary))]">{metric.benchmark}</p>
              <Badge className={statusColors[metric.status as keyof typeof statusColors]}>{metric.status}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
