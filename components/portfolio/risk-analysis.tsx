import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function RiskAnalysis() {
  const riskMetrics = [
    {
      metric: "Concentration Risk",
      level: "Medium",
      value: "18.5%",
      description: "Top 5 holdings concentration",
      status: "warning",
    },
    {
      metric: "Liquidity Risk",
      level: "Low",
      value: "12.3%",
      description: "Illiquid positions ratio",
      status: "success",
    },
    {
      metric: "Currency Risk",
      level: "Low",
      value: "8.2%",
      description: "Non-USD exposure",
      status: "success",
    },
    {
      metric: "Vintage Risk",
      level: "Medium",
      value: "2019-2022",
      description: "Concentration in recent vintages",
      status: "warning",
    },
  ]

  const alerts = [
    {
      type: "Concentration",
      message: "TechGrowth Fund III exceeds 15% portfolio allocation",
      severity: "medium",
    },
    {
      type: "Geographic",
      message: "North America exposure above target range",
      severity: "low",
    },
    {
      type: "Sector",
      message: "Technology sector approaching concentration limit",
      severity: "medium",
    },
  ]

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case "success":
        return "default"
      case "warning":
        return "secondary"
      case "error":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-amber-600 bg-amber-50 border-amber-200"
      case "low":
        return "text-blue-600 bg-blue-50 border-blue-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Risk Metrics */}
      <Card className="bg-white/40 border border-dotted border-gray-300/50 hover:border-amber-200/70 transition-colors duration-300">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Risk Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {riskMetrics.map((risk) => (
            <div key={risk.metric} className="flex items-center justify-between p-3 bg-gray-50/50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900 text-sm">{risk.metric}</div>
                <div className="text-xs text-gray-600">{risk.description}</div>
              </div>
              <div className="text-right">
                <Badge variant={getBadgeVariant(risk.status)} className="mb-1">
                  {risk.level}
                </Badge>
                <div className="text-sm font-medium text-gray-900">{risk.value}</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Risk Alerts */}
      <Card className="bg-white/40 border border-dotted border-gray-300/50 hover:border-amber-200/70 transition-colors duration-300">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">Risk Alerts</CardTitle>
            <Badge variant="secondary">{alerts.length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert, index) => (
            <div key={index} className={`p-3 rounded-lg border ${getAlertColor(alert.severity)}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium text-sm">{alert.type}</div>
                  <div className="text-sm mt-1">{alert.message}</div>
                </div>
                <Button variant="outline" size="sm" className="ml-2 bg-transparent">
                  Review
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
