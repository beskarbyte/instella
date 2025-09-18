"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle, Calendar, Clock, FileText, ChevronLeft, ChevronRight } from "lucide-react"

interface DocumentItem {
  id: string
  name: string
  type: string
  fund: string
  status: "completed" | "late" | "due" | "processing" | "tbd"
  dueDate: string
  daysLate?: number
}

interface TimelinePeriod {
  title: string
  subtitle: string
  documents: DocumentItem[]
}

function DocumentStatusIcon({ status }: { status: DocumentItem["status"] }) {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "late":
      return <AlertTriangle className="h-4 w-4 text-red-600" />
    case "due":
      return <Calendar className="h-4 w-4 text-blue-600" />
    case "processing":
      return <Clock className="h-4 w-4 text-amber-600" />
    case "tbd":
      return <FileText className="h-4 w-4 text-gray-400" />
    default:
      return <FileText className="h-4 w-4 text-gray-400" />
  }
}

function DocumentStatusBadge({ status, daysLate }: { status: DocumentItem["status"]; daysLate?: number }) {
  const statusConfig = {
    completed: {
      label: "Done",
      variant: "default" as const,
      className: "bg-green-100 text-green-800 border-green-200",
    },
    late: {
      label: daysLate ? `${daysLate}d Late` : "Late",
      variant: "destructive" as const,
      className: "bg-red-100 text-red-800 border-red-200",
    },
    due: { label: "Due", variant: "outline" as const, className: "bg-blue-100 text-blue-800 border-blue-200" },
    processing: {
      label: "Processing",
      variant: "secondary" as const,
      className: "bg-amber-100 text-amber-800 border-amber-200",
    },
    tbd: { label: "TBD", variant: "outline" as const, className: "bg-gray-100 text-gray-600 border-gray-200" },
  }

  const config = statusConfig[status]
  return (
    <Badge variant={config.variant} className={`text-xs ${config.className}`}>
      {config.label}
    </Badge>
  )
}

function TimelinePeriodCard({ period }: { period: TimelinePeriod }) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium brand-text">{period.title}</CardTitle>
        <p className="text-xs text-[rgb(var(--text-secondary))]">{period.subtitle}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {period.documents.length > 0 ? (
          period.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-[rgb(var(--surface-secondary))] transition-colors"
            >
              <DocumentStatusIcon status={doc.status} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium brand-text truncate">{doc.name}</p>
                  <DocumentStatusBadge status={doc.status} daysLate={doc.daysLate} />
                </div>
                <p className="text-xs text-[rgb(var(--text-secondary))]">{doc.fund}</p>
                <p className="text-xs text-[rgb(var(--text-secondary))]">
                  {doc.type} • {doc.dueDate}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <FileText className="h-8 w-8 text-gray-300 mx-auto mb-2" />
            <p className="text-xs text-[rgb(var(--text-secondary))]">No documents scheduled</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DocumentTimeline() {
  const timelinePeriods: TimelinePeriod[] = [
    {
      title: "Today",
      subtitle: "Aug 14, 2025",
      documents: [
        {
          id: "1",
          name: "Q3 Financial Report",
          type: "Financial Statement",
          fund: "TechCorp Ventures III",
          status: "completed",
          dueDate: "Today",
        },
        {
          id: "2",
          name: "Portfolio Update",
          type: "Monthly Report",
          fund: "Growth Fund IV",
          status: "processing",
          dueDate: "Today",
        },
      ],
    },
    {
      title: "This Week",
      subtitle: "Aug 15-21",
      documents: [
        {
          id: "3",
          name: "Q3 Fund A Report",
          type: "Quarterly Report",
          fund: "Alpha Fund II",
          status: "late",
          dueDate: "Aug 16",
          daysLate: 2,
        },
        {
          id: "4",
          name: "Q3 Fund B Report",
          type: "Quarterly Report",
          fund: "Beta Ventures",
          status: "completed",
          dueDate: "Aug 18",
        },
      ],
    },
    {
      title: "Next Week",
      subtitle: "Aug 22-28",
      documents: [
        {
          id: "5",
          name: "Annual Valuation",
          type: "Valuation Report",
          fund: "Strategic Fund I",
          status: "due",
          dueDate: "Aug 25",
        },
        {
          id: "6",
          name: "Capital Call Notice",
          type: "Capital Call",
          fund: "Growth Fund IV",
          status: "due",
          dueDate: "Aug 27",
        },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold brand-text">Document Delivery Timeline</h2>
          <p className="text-sm text-[rgb(var(--text-secondary))]">
            Expected vs actual document arrivals - Next 14 days
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timelinePeriods.map((period, index) => (
          <TimelinePeriodCard key={index} period={period} />
        ))}
      </div>

      <div className="flex items-center justify-between p-4 bg-[rgb(var(--surface-secondary))] rounded-lg">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-sm">2 Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <span className="text-sm">1 Overdue</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <span className="text-sm">2 Due Soon</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-amber-600" />
            <span className="text-sm">1 Processing</span>
          </div>
        </div>
        <Button variant="outline" size="sm">
          View Full Calendar
        </Button>
      </div>
    </div>
  )
}
