"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, CheckCircle, AlertCircle, Clock } from "lucide-react"

const pipelineMetrics = [
  {
    title: "Active Deals",
    value: "24",
    change: "+3",
    icon: FileText,
    color: "text-blue-600",
    progress: 75,
  },
  {
    title: "Policy Compliant",
    value: "18",
    change: "+2",
    icon: CheckCircle,
    color: "text-green-600",
    progress: 75,
  },
  {
    title: "Under Review",
    value: "8",
    change: "-1",
    icon: Clock,
    color: "text-yellow-600",
    progress: 33,
  },
  {
    title: "Flagged Issues",
    value: "3",
    change: "0",
    icon: AlertCircle,
    color: "text-red-600",
    progress: 13,
  },
]

export function DealPipelineOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {pipelineMetrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="bg-gray-100 p-1.5 rounded-lg">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
              </div>
              <Badge variant="secondary" className="text-xs">
                {metric.change}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-sm">{metric.title}</h3>
                <span className="text-lg font-bold brand-text">{metric.value}</span>
              </div>
              <Progress value={metric.progress} className="h-2" />
              <p className="text-xs text-[rgb(var(--text-secondary))]">This month</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
