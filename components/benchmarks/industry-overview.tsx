"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

const industries = [
  {
    name: "Technology",
    companies: 15,
    avgIRR: 24.2,
    change: 2.1,
    trend: "up",
    topMetric: "ARR Growth: 85% YoY",
    color: "bg-blue-500",
  },
  {
    name: "Healthcare",
    companies: 8,
    avgIRR: 18.5,
    change: -1.2,
    trend: "down",
    topMetric: "Pipeline Value: $2.4B",
    color: "bg-green-500",
  },
  {
    name: "Consumer",
    companies: 12,
    avgIRR: 16.8,
    change: 0.8,
    trend: "up",
    topMetric: "GMV Growth: 45% YoY",
    color: "bg-purple-500",
  },
  {
    name: "Real Estate",
    companies: 5,
    avgIRR: 12.3,
    change: -0.5,
    trend: "down",
    topMetric: "Occupancy: 94%",
    color: "bg-orange-500",
  },
]

export function IndustryOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold brand-text mb-4">Industry Performance Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry) => (
            <Card key={industry.name} className="relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-1 h-full ${industry.color}`} />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">{industry.name}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {industry.companies} companies
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[rgb(var(--text-secondary))]">Avg IRR</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-lg font-bold brand-text">{industry.avgIRR}%</span>
                    {industry.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[rgb(var(--text-secondary))]">QoQ Change</span>
                  <span className={`text-sm font-medium ${industry.change > 0 ? "text-green-600" : "text-red-600"}`}>
                    {industry.change > 0 ? "+" : ""}
                    {industry.change}%
                  </span>
                </div>
                <div className="pt-2 border-t border-[rgb(var(--border))]">
                  <p className="text-xs text-[rgb(var(--text-secondary))]">{industry.topMetric}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
