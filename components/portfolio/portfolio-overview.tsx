"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const sectorData = [
  { sector: "Enterprise Software", count: 24, value: 1200 },
  { sector: "Fintech", count: 18, value: 980 },
  { sector: "Healthcare", count: 15, value: 850 },
  { sector: "Consumer", count: 12, value: 620 },
  { sector: "AI/ML", count: 10, value: 580 },
  { sector: "Cybersecurity", count: 8, value: 420 },
]

const stageData = [
  { stage: "Seed", count: 15, color: "rgb(35, 24, 21)" },
  { stage: "Series A", count: 22, color: "rgb(70, 48, 42)" },
  { stage: "Series B", count: 18, color: "rgb(102, 102, 102)" },
  { stage: "Series C+", count: 14, color: "rgb(34, 197, 94)" },
  { stage: "Growth", count: 12, color: "rgb(234, 179, 8)" },
  { stage: "Pre-IPO", count: 6, color: "rgb(239, 68, 68)" },
]

export function PortfolioOverview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">Portfolio by Sector</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">Company count and valuation by industry</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sectorData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sector" angle={-45} textAnchor="end" height={80} fontSize={12} />
              <YAxis />
              <Tooltip
                formatter={(value: any, name: any) => [
                  name === "count" ? `${value} companies` : `$${value}M`,
                  name === "count" ? "Companies" : "Valuation",
                ]}
              />
              <Bar dataKey="count" fill="rgb(35, 24, 21)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">Portfolio by Stage</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">Distribution across investment stages</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stageData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="count"
              >
                {stageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any, name: any) => [`${value} companies`, name]} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
