"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, FileText, Download, Plus } from "lucide-react"

const ddDocuments = [
  {
    name: "Fund Strategy Assessment Template",
    category: "Strategy",
    type: "Template",
    lastUpdated: "2 weeks ago",
    usage: 12,
  },
  {
    name: "Team Background Check Framework",
    category: "Team",
    type: "Framework",
    lastUpdated: "1 month ago",
    usage: 8,
  },
  {
    name: "Track Record Analysis Guide",
    category: "Performance",
    type: "Guide",
    lastUpdated: "3 weeks ago",
    usage: 15,
  },
  {
    name: "Legal Terms Comparison Matrix",
    category: "Legal",
    type: "Matrix",
    lastUpdated: "1 week ago",
    usage: 6,
  },
  {
    name: "Reference Call Question Bank",
    category: "References",
    type: "Questions",
    lastUpdated: "2 days ago",
    usage: 9,
  },
  {
    name: "ESG Assessment Checklist",
    category: "ESG",
    type: "Checklist",
    lastUpdated: "1 week ago",
    usage: 4,
  },
]

const workflowSteps = [
  { step: "Initial Pitch", status: "completed", documents: 3 },
  { step: "DDQ Response", status: "in-progress", documents: 8 },
  { step: "Management Meetings", status: "pending", documents: 2 },
  { step: "Reference Calls", status: "pending", documents: 5 },
  { step: "Legal Review", status: "pending", documents: 4 },
  { step: "IC Preparation", status: "pending", documents: 2 },
]

export function DueDiligenceRepository() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text">Due Diligence Repository</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Document
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Repository */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Knowledge Base</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[rgb(var(--text-secondary))]" />
                <Input placeholder="Search documents..." className="pl-9 w-48" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {ddDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg surface-bg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {doc.category}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {doc.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Button variant="ghost" size="sm">
                      <Download className="h-3 w-3" />
                    </Button>
                    <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Used {doc.usage}x</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workflow Tracker */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">DD Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {workflowSteps.map((step, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg surface-bg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-[rgb(var(--primary))]" />
                    <div>
                      <p className="text-sm font-medium">{step.step}</p>
                      <p className="text-xs text-[rgb(var(--text-secondary))]">{step.documents} documents</p>
                    </div>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(step.status)}`}>{step.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
