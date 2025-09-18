"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CompanyPerformanceProps {
  companyId: string
}

const performanceData = [
  { quarter: "Q1 2022", revenue: 35, valuation: 180 },
  { quarter: "Q2 2022", revenue: 42, valuation: 220 },
  { quarter: "Q3 2022", revenue: 48, valuation: 250 },
  { quarter: "Q4 2022", revenue: 55, valuation: 280 },
  { quarter: "Q1 2023", revenue: 62, valuation: 320 },
  { quarter: "Q2 2023", revenue: 71, valuation: 380 },
  { quarter: "Q3 2023", revenue: 78, valuation: 420 },
  { quarter: "Q4 2023", revenue: 85, valuation: 450 },
]

export function CompanyPerformance({ companyId }: CompanyPerformanceProps) {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Performance Trajectory</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Revenue and valuation growth over time</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="quarter" />
            <YAxis />
            <Tooltip
              formatter={(value: any, name: any) => [`$${value}M`, name === "revenue" ? "Revenue" : "Valuation"]}
            />
            <Line type="monotone" dataKey="revenue" stroke="rgb(35, 24, 21)" name="Revenue" strokeWidth={2} />
            <Line type="monotone" dataKey="valuation" stroke="rgb(70, 48, 42)" name="Valuation" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
