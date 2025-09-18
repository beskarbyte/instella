"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, AlertCircle, TrendingUp, CheckCircle } from "lucide-react"

export function ApprovalStats() {
  const stats = {
    pending: 12,
    highPriority: 3,
    avgReviewTime: "2.3 days",
    approvedToday: 8,
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))] flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            Pending Approval
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-[rgb(var(--primary))]">{stats.pending}</div>
          <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Documents awaiting review</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))] flex items-center">
            <AlertCircle className="h-4 w-4 mr-2" />
            High Priority
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{stats.highPriority}</div>
          <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Urgent review required</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))] flex items-center">
            <TrendingUp className="h-4 w-4 mr-2" />
            Avg Review Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-[rgb(var(--primary))]">{stats.avgReviewTime}</div>
          <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Time to complete review</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))] flex items-center">
            <CheckCircle className="h-4 w-4 mr-2" />
            Approved Today
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{stats.approvedToday}</div>
          <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Documents processed today</p>
        </CardContent>
      </Card>
    </div>
  )
}
