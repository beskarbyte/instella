import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle, Users, FileText, Calendar } from "lucide-react"

export function OperationalHealth() {
  const healthMetrics = [
    {
      category: "Team Stability",
      status: "healthy",
      score: 92,
      icon: Users,
      details: "Low turnover, experienced team",
    },
    {
      category: "Reporting Quality",
      status: "warning",
      score: 78,
      icon: FileText,
      details: "Some delays in quarterly reports",
    },
    {
      category: "Communication",
      status: "healthy",
      score: 95,
      icon: Calendar,
      details: "Regular updates, responsive",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-amber-600" />
      case "critical":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <CheckCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "border-green-200 text-green-700 bg-green-50"
      case "warning":
        return "border-amber-200 text-amber-700 bg-amber-50"
      case "critical":
        return "border-red-200 text-red-700 bg-red-50"
      default:
        return "border-gray-200 text-gray-700 bg-gray-50"
    }
  }

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">Operational Health</CardTitle>
        <p className="text-sm text-gray-600">Fund management quality indicators</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {healthMetrics.map((metric) => {
            const Icon = metric.icon
            return (
              <div key={metric.category} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">{metric.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(metric.status)}
                    <Badge className={`text-xs ${getStatusColor(metric.status)}`}>{metric.score}/100</Badge>
                  </div>
                </div>
                <p className="text-xs text-gray-600">{metric.details}</p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
