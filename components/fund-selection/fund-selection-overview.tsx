"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building, Users, FileCheck, Calendar } from "lucide-react"

const selectionMetrics = [
  {
    title: "Funds in Pipeline",
    value: "12",
    change: "+2",
    icon: Building,
    color: "text-blue-600",
    progress: 60,
  },
  {
    title: "Due Diligence Active",
    value: "5",
    change: "+1",
    icon: FileCheck,
    color: "text-green-600",
    progress: 42,
  },
  {
    title: "IC Reviews Pending",
    value: "3",
    change: "0",
    icon: Users,
    color: "text-yellow-600",
    progress: 25,
  },
  {
    title: "Commitments YTD",
    value: "8",
    change: "+3",
    icon: Calendar,
    color: "text-purple-600",
    progress: 67,
  },
]

export function FundSelectionOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {selectionMetrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <metric.icon className={`h-5 w-5 ${metric.color}`} />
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
              <p className="text-xs text-[rgb(var(--text-secondary))]">This quarter</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
