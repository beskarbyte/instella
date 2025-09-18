"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, TrendingUp, AlertTriangle, Eye } from "lucide-react"

const overviewMetrics = [
  {
    title: "AI Analysis Complete",
    value: "32",
    total: "40",
    percentage: 80,
    icon: Brain,
    color: "text-blue-600",
  },
  {
    title: "Positive Sentiment",
    value: "24",
    total: "32",
    percentage: 75,
    icon: TrendingUp,
    color: "text-green-600",
  },
  {
    title: "Risk Signals Detected",
    value: "5",
    total: "32",
    percentage: 16,
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    title: "External Data Synced",
    value: "28",
    total: "32",
    percentage: 88,
    icon: Eye,
    color: "text-purple-600",
  },
]

export function CompanyIntelligenceOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {overviewMetrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <metric.icon className={`h-5 w-5 ${metric.color}`} />
              <Badge variant="secondary" className="text-xs">
                {metric.value}/{metric.total}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <h3 className="font-medium text-sm">{metric.title}</h3>
              <Progress value={metric.percentage} className="h-2" />
              <p className="text-xs text-[rgb(var(--text-secondary))]">{metric.percentage}% complete</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
