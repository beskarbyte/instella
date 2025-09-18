"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, CheckCircle, Clock, AlertCircle, Eye } from "lucide-react"
import Link from "next/link"

const processingQueue = [
  {
    id: 1,
    name: "Q3 Financial Report.pdf",
    status: "pending-approval",
    progress: 100,
    insights: ["Revenue analysis", "Cost breakdown", "Performance metrics"],
    estimatedTime: "Ready for Review",
    extractedFields: 24,
    confidence: 86,
  },
  {
    id: 2,
    name: "Board Deck October.pptx",
    status: "processing",
    progress: 75,
    insights: ["Key decisions", "Action items"],
    estimatedTime: "2 min",
  },
  {
    id: 3,
    name: "Due Diligence Report.docx",
    status: "queued",
    progress: 0,
    insights: [],
    estimatedTime: "5 min",
  },
]

const statusIcons = {
  processing: Clock,
  complete: CheckCircle,
  queued: AlertCircle,
  "pending-approval": Eye,
}

const statusColors = {
  processing: "bg-blue-100 text-blue-800",
  complete: "bg-green-100 text-green-800",
  queued: "bg-gray-100 text-gray-800",
  "pending-approval": "bg-yellow-100 text-yellow-800",
}

export function AIProcessingStatus() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 brand-text" />
          <CardTitle className="brand-text font-serif">AI Processing Status</CardTitle>
        </div>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Real-time document analysis and insights</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {processingQueue.map((item) => {
          const StatusIcon = statusIcons[item.status as keyof typeof statusIcons]
          return (
            <div key={item.id} className="p-4 surface-bg rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <StatusIcon className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                  <h4 className="font-medium brand-text">{item.name}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={statusColors[item.status as keyof typeof statusColors]}>
                    {item.status === "processing"
                      ? "Processing"
                      : item.status === "complete"
                        ? "Complete"
                        : item.status === "pending-approval"
                          ? "Pending Approval"
                          : "Queued"}
                  </Badge>
                  {item.status === "pending-approval" && (
                    <Link href={`/documents/approval/${item.id}`}>
                      <Button size="sm" variant="outline" className="text-xs bg-transparent">
                        Review
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[rgb(var(--text-secondary))]">Progress</span>
                  <span className="text-[rgb(var(--text-secondary))]">{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="brand-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>

              {item.status === "pending-approval" && item.extractedFields && (
                <div className="mb-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-yellow-800">Fields extracted: {item.extractedFields}</span>
                    <span className="text-yellow-800">Confidence: {item.confidence}%</span>
                  </div>
                </div>
              )}

              {/* Insights */}
              {item.insights.length > 0 && (
                <div className="mb-3">
                  <p className="text-sm text-[rgb(var(--text-secondary))] mb-2">AI Insights Detected:</p>
                  <div className="flex flex-wrap gap-1">
                    {item.insights.map((insight, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {insight}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Estimated Time */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-[rgb(var(--text-secondary))]">
                  {item.status === "pending-approval" ? "Status:" : "Estimated time:"}
                </span>
                <span className="font-medium brand-text">{item.estimatedTime}</span>
              </div>
            </div>
          )
        })}

        {/* AI Capabilities */}
        <div className="mt-6 p-4 border border-[rgb(var(--border))] rounded-lg">
          <h4 className="font-medium brand-text mb-2">AI Analysis Capabilities</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Content extraction</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Key metrics identification</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Risk assessment</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Compliance checking</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
