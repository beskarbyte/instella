"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, TrendingDown, Users } from "lucide-react"

const riskSignals = [
  {
    company: "FinTech Gamma",
    type: "Financial",
    severity: "High",
    signal: "Cash burn rate increased 40% QoQ",
    detected: "3 days ago",
    source: "Monthly Financial Report",
    icon: TrendingDown,
    color: "text-red-600 bg-red-50",
  },
  {
    company: "ConsumerCo Delta",
    type: "Operational",
    severity: "Medium",
    signal: "Key executive departure mentioned",
    detected: "1 week ago",
    source: "Board Update",
    icon: Users,
    color: "text-yellow-600 bg-yellow-50",
  },
  {
    company: "PropTech Epsilon",
    type: "Market",
    severity: "Medium",
    signal: "Competitive pressure increasing",
    detected: "2 weeks ago",
    source: "Quarterly Review",
    icon: AlertTriangle,
    color: "text-yellow-600 bg-yellow-50",
  },
  {
    company: "TechCorp Alpha",
    type: "Regulatory",
    severity: "Low",
    signal: "Compliance review required",
    detected: "3 weeks ago",
    source: "Legal Update",
    icon: Clock,
    color: "text-blue-600 bg-blue-50",
  },
]

const riskCategories = [
  { name: "Financial", count: 2, trend: "up" },
  { name: "Operational", count: 3, trend: "stable" },
  { name: "Market", count: 1, trend: "down" },
  { name: "Regulatory", count: 1, trend: "stable" },
]

export function RiskSignals() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span>Risk Signals</span>
          </CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Categories */}
        <div>
          <h3 className="font-medium mb-3">Risk Categories</h3>
          <div className="grid grid-cols-2 gap-2">
            {riskCategories.map((category, index) => (
              <div key={index} className="p-2 rounded surface-bg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{category.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Risk Signals */}
        <div>
          <h3 className="font-medium mb-3">Recent Signals</h3>
          <div className="space-y-3">
            {riskSignals.map((risk, index) => (
              <div key={index} className="p-3 rounded-lg surface-bg">
                <div className="flex items-start space-x-3">
                  <div className={`p-1 rounded ${risk.color}`}>
                    <risk.icon className="h-3 w-3" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{risk.company}</span>
                      <Badge className={`text-xs ${getSeverityColor(risk.severity)}`}>{risk.severity}</Badge>
                    </div>
                    <p className="text-sm text-[rgb(var(--text-secondary))] mb-1">{risk.signal}</p>
                    <div className="flex items-center justify-between text-xs text-[rgb(var(--text-secondary))]">
                      <span>{risk.source}</span>
                      <span>{risk.detected}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
