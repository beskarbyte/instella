"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const sectorData = {
  Technology: {
    metrics: [
      { name: "SaaS", value: "ARR Growth: 85% YoY", companies: 8, benchmark: 65 },
      { name: "Fintech", value: "AUM Growth: 45% YoY", companies: 4, benchmark: 35 },
      { name: "Hardware", value: "Gross Margin: 42%", companies: 3, benchmark: 38 },
    ],
    performance: [
      { quarter: "Q1", portfolio: 78, benchmark: 65 },
      { quarter: "Q2", portfolio: 82, benchmark: 68 },
      { quarter: "Q3", portfolio: 85, benchmark: 70 },
      { quarter: "Q4", portfolio: 88, benchmark: 72 },
    ],
  },
  Healthcare: {
    metrics: [
      { name: "Biotech", value: "Pipeline Value: $1.2B", companies: 3, benchmark: 850 },
      { name: "Medtech", value: "FDA Approvals: 4", companies: 3, benchmark: 2 },
      { name: "Digital Health", value: "Patient Engagement: 78%", companies: 2, benchmark: 65 },
    ],
    performance: [
      { quarter: "Q1", portfolio: 65, benchmark: 58 },
      { quarter: "Q2", portfolio: 68, benchmark: 60 },
      { quarter: "Q3", portfolio: 72, benchmark: 62 },
      { quarter: "Q4", portfolio: 75, benchmark: 64 },
    ],
  },
}

export function SectorDeepDive() {
  const [selectedSector, setSelectedSector] = useState<keyof typeof sectorData>("Technology")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold brand-text mb-4">Sector Deep Dive</h2>
        <div className="flex space-x-2 mb-6">
          {Object.keys(sectorData).map((sector) => (
            <Button
              key={sector}
              variant={selectedSector === sector ? "default" : "outline"}
              onClick={() => setSelectedSector(sector as keyof typeof sectorData)}
              className={selectedSector === sector ? "brand-primary text-white" : ""}
            >
              {sector}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sector Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sector Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sectorData[selectedSector].metrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg surface-bg">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{metric.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {metric.companies} companies
                      </Badge>
                    </div>
                    <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{metric.value}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[rgb(var(--text-secondary))]">vs Benchmark</p>
                    <p className="text-sm font-medium text-green-600">+{metric.benchmark}%</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Performance Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance vs Benchmark</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={sectorData[selectedSector].performance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
                  <XAxis dataKey="quarter" stroke="rgb(var(--text-secondary))" />
                  <YAxis stroke="rgb(var(--text-secondary))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid rgb(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="portfolio"
                    stroke="rgb(var(--primary))"
                    strokeWidth={2}
                    name="Portfolio"
                  />
                  <Line
                    type="monotone"
                    dataKey="benchmark"
                    stroke="rgb(var(--text-secondary))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Benchmark"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
