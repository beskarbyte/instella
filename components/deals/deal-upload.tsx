"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Brain, CheckCircle, AlertCircle } from "lucide-react"

const recentUploads = [
  {
    name: "TechCorp_Pitch.pdf",
    status: "analyzed",
    score: 85,
    compliance: "compliant",
    uploaded: "2 hours ago",
  },
  {
    name: "HealthStartup_Deck.pdf",
    status: "processing",
    progress: 65,
    uploaded: "1 hour ago",
  },
  {
    name: "FinTech_Series_A.pdf",
    status: "analyzed",
    score: 92,
    compliance: "compliant",
    uploaded: "30 min ago",
  },
]

export function DealUpload() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "analyzed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "processing":
        return <Brain className="h-4 w-4 text-blue-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Uploads</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentUploads.map((upload, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg surface-bg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(upload.status)}
                  <div>
                    <p className="text-sm font-medium truncate max-w-32">{upload.name}</p>
                    <p className="text-xs text-[rgb(var(--text-secondary))]">{upload.uploaded}</p>
                  </div>
                </div>
                <div className="text-right">
                  {upload.status === "analyzed" && (
                    <div className="space-y-1">
                      <Badge variant="secondary" className="text-xs">
                        Score: {upload.score}
                      </Badge>
                      <Badge
                        className={`text-xs ${
                          upload.compliance === "compliant" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {upload.compliance}
                      </Badge>
                    </div>
                  )}
                  {upload.status === "processing" && (
                    <div className="w-16">
                      <Progress value={upload.progress} className="h-1" />
                      <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">{upload.progress}%</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
