import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Upload, AlertCircle, CheckCircle, Clock } from "lucide-react"

export function DocumentCenter() {
  const documentStats = [
    { label: "Total Documents", value: "1,247", change: "+23 this month" },
    { label: "Pending Review", value: "18", change: "3 overdue" },
    { label: "Data Quality Score", value: "94%", change: "+2% this quarter" },
    { label: "Compliance Rate", value: "98.5%", change: "All current" },
  ]

  const recentActivity = [
    {
      type: "upload",
      document: "Q3 2024 Financial Report - TechGrowth Fund III",
      time: "2 hours ago",
      status: "processing",
    },
    {
      type: "review",
      document: "Annual Audit - Healthcare Innovation II",
      time: "5 hours ago",
      status: "completed",
    },
    {
      type: "alert",
      document: "Missing K-1 - Climate Tech Fund I",
      time: "1 day ago",
      status: "pending",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "upload":
        return <Upload className="h-4 w-4 text-blue-600" />
      case "review":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "alert":
        return <AlertCircle className="h-4 w-4 text-amber-600" />
      default:
        return <FileText className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-200 text-green-700 bg-green-50"
      case "processing":
        return "border-blue-200 text-blue-700 bg-blue-50"
      case "pending":
        return "border-amber-200 text-amber-700 bg-amber-50"
      default:
        return "border-gray-200 text-gray-700 bg-gray-50"
    }
  }

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Document Center & Data Management</CardTitle>
            <p className="text-sm text-gray-600">Document processing and compliance monitoring</p>
          </div>
          <Button variant="outline" size="sm" className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent">
            <Upload className="h-4 w-4 mr-2" />
            Upload Documents
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Document Statistics */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Document Statistics</h3>
            <div className="grid grid-cols-2 gap-3">
              {documentStats.map((stat) => (
                <div key={stat.label} className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.change}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-900 truncate">{activity.document}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-600">{activity.time}</span>
                      <Badge className={`text-xs ${getStatusColor(activity.status)}`}>{activity.status}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
