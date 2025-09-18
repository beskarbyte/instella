"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const companyData = [
  {
    name: "TechCorp Alpha",
    sector: "SaaS",
    metric: "ARR Growth",
    value: 120,
    benchmark: 85,
    percentile: 90,
    trend: "up",
    status: "outperforming",
  },
  {
    name: "HealthTech Beta",
    sector: "Digital Health",
    metric: "Patient Engagement",
    value: 78,
    benchmark: 65,
    percentile: 75,
    trend: "up",
    status: "outperforming",
  },
  {
    name: "FinTech Gamma",
    sector: "Fintech",
    metric: "AUM Growth",
    value: 60,
    benchmark: 85,
    percentile: 25,
    trend: "down",
    status: "underperforming",
  },
  {
    name: "ConsumerCo Delta",
    sector: "E-commerce",
    metric: "GMV Growth",
    value: 45,
    benchmark: 45,
    percentile: 50,
    trend: "flat",
    status: "at-benchmark",
  },
  {
    name: "PropTech Epsilon",
    sector: "Real Estate",
    metric: "Occupancy Rate",
    value: 94,
    benchmark: 88,
    percentile: 80,
    trend: "up",
    status: "outperforming",
  },
]

export function PerformanceComparison() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "outperforming":
        return "text-green-600 bg-green-50"
      case "underperforming":
        return "text-red-600 bg-red-50"
      default:
        return "text-yellow-600 bg-yellow-50"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold brand-text mb-4">Portfolio Company Performance vs Benchmark</h2>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Company Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {companyData.map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg surface-bg hover:bg-[rgb(var(--surface-secondary))] transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium brand-text">{company.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {company.sector}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(company.status)}`}>
                        {company.status.replace("-", " ")}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-[rgb(var(--text-secondary))]">
                      <span>{company.metric}</span>
                      <span>•</span>
                      <span>{company.percentile}th percentile</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold brand-text">{company.value}%</span>
                        {getTrendIcon(company.trend)}
                      </div>
                      <p className="text-xs text-[rgb(var(--text-secondary))]">vs {company.benchmark}% benchmark</p>
                    </div>

                    <div className="w-24">
                      <Progress value={Math.min((company.value / company.benchmark) * 50, 100)} className="h-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
