"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"
import { AlertTriangle, Shield, TrendingDown } from "lucide-react"

const riskData = [
  { subject: "Concentration", A: 65, B: 80, fullMark: 100 },
  { subject: "Liquidity", A: 45, B: 60, fullMark: 100 },
  { subject: "Market", A: 70, B: 75, fullMark: 100 },
  { subject: "Credit", A: 30, B: 40, fullMark: 100 },
  { subject: "Operational", A: 55, B: 65, fullMark: 100 },
  { subject: "ESG", A: 25, B: 35, fullMark: 100 },
]

const riskAlerts = [
  {
    id: 1,
    type: "High",
    title: "Concentration Risk",
    description: "Top 3 investments represent 38% of portfolio",
    recommendation: "Consider diversification opportunities",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    id: 2,
    type: "Medium",
    title: "Liquidity Risk",
    description: "Limited near-term exit opportunities",
    recommendation: "Monitor secondary market conditions",
    icon: TrendingDown,
    color: "text-yellow-600",
  },
  {
    id: 3,
    type: "Low",
    title: "ESG Compliance",
    description: "Strong ESG scores across portfolio",
    recommendation: "Maintain current standards",
    icon: Shield,
    color: "text-green-600",
  },
]

const riskColors = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-green-100 text-green-800",
}

export function RiskAnalytics() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Risk Analytics</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Portfolio risk assessment and monitoring</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Radar Chart */}
        <div>
          <h4 className="font-medium brand-text mb-3">Risk Profile</h4>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={riskData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Current" dataKey="A" stroke="rgb(35, 24, 21)" fill="rgb(35, 24, 21)" fillOpacity={0.3} />
              <Radar
                name="Benchmark"
                dataKey="B"
                stroke="rgb(102, 102, 102)"
                fill="rgb(102, 102, 102)"
                fillOpacity={0.1}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Alerts */}
        <div>
          <h4 className="font-medium brand-text mb-3">Risk Alerts</h4>
          <div className="space-y-3">
            {riskAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 surface-bg rounded-lg">
                <alert.icon className={`h-5 w-5 mt-0.5 ${alert.color}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-medium brand-text">{alert.title}</h5>
                    <Badge className={riskColors[alert.type as keyof typeof riskColors]}>{alert.type}</Badge>
                  </div>
                  <p className="text-sm text-[rgb(var(--text-secondary))] mb-1">{alert.description}</p>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">{alert.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
