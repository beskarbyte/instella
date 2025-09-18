import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Eye, Download, Brain, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"

const uploadHistory = [
  {
    id: 1,
    name: "Q3 Portfolio Review.pdf",
    type: "Quarterly Report",
    uploadDate: "2024-10-15 14:30",
    size: "4.2 MB",
    status: "Approved",
    aiInsights: 12,
    user: "John Doe",
    extractedFields: 24,
    confidence: 89,
  },
  {
    id: 2,
    name: "Board Meeting Minutes.docx",
    type: "Board Materials",
    uploadDate: "2024-10-14 09:15",
    size: "1.8 MB",
    status: "Pending Approval",
    aiInsights: 8,
    user: "Sarah Johnson",
    extractedFields: 15,
    confidence: 76,
  },
  {
    id: 3,
    name: "Due Diligence Checklist.xlsx",
    type: "Due Diligence",
    uploadDate: "2024-10-13 16:45",
    size: "2.1 MB",
    status: "Processing",
    aiInsights: 0,
    user: "Mike Chen",
  },
  {
    id: 4,
    name: "Compliance Report Q3.pdf",
    type: "Compliance",
    uploadDate: "2024-10-12 11:20",
    size: "3.4 MB",
    status: "Approved",
    aiInsights: 15,
    user: "Emily Davis",
    extractedFields: 31,
    confidence: 92,
  },
]

const statusColors = {
  Approved: "bg-green-100 text-green-800",
  "Pending Approval": "bg-yellow-100 text-yellow-800",
  Processing: "bg-blue-100 text-blue-800",
  Rejected: "bg-red-100 text-red-800",
}

const statusIcons = {
  Approved: CheckCircle,
  "Pending Approval": Clock,
  Processing: Brain,
  Rejected: FileText,
}

export function UploadHistory() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Recent Uploads</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Recently uploaded and processed documents</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {uploadHistory.map((item) => {
            const StatusIcon = statusIcons[item.status as keyof typeof statusIcons]
            return (
              <div key={item.id} className="flex items-center justify-between p-4 surface-bg rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="brand-primary p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium brand-text">{item.name}</h4>
                    <div className="flex items-center space-x-4 text-sm text-[rgb(var(--text-secondary))] mt-1">
                      <span>{item.type}</span>
                      <span>{item.size}</span>
                      <span>by {item.user}</span>
                      <span>{item.uploadDate}</span>
                    </div>
                    {(item.status === "Approved" || item.status === "Pending Approval") && item.extractedFields && (
                      <div className="flex items-center space-x-2 text-xs text-[rgb(var(--text-secondary))] mt-1">
                        <span>{item.extractedFields} fields extracted</span>
                        <span>•</span>
                        <span>{item.confidence}% confidence</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {item.aiInsights > 0 && (
                    <div className="flex items-center space-x-1">
                      <Brain className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">{item.aiInsights}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <StatusIcon className="h-4 w-4" />
                    <Badge className={statusColors[item.status as keyof typeof statusColors]}>{item.status}</Badge>
                  </div>
                  <div className="flex space-x-1">
                    {item.status === "Pending Approval" && (
                      <Link href={`/documents/approval/${item.id}`}>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          Review
                        </Button>
                      </Link>
                    )}
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
