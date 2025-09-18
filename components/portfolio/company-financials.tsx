"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CompanyFinancialsProps {
  companyId: string
}

const financialData = [
  { metric: "Revenue", current: 85, previous: 52, growth: 63 },
  { metric: "Gross Profit", current: 68, previous: 41, growth: 66 },
  { metric: "EBITDA", current: 12, previous: -2, growth: 700 },
  { metric: "Cash", current: 45, previous: 28, growth: 61 },
]

export function CompanyFinancials({ companyId }: CompanyFinancialsProps) {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Financial Metrics</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Current vs previous year (in millions)</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={financialData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="metric" />
            <YAxis />
            <Tooltip
              formatter={(value: any, name: any) => [
                `$${value}M`,
                name === "current" ? "Current Year" : "Previous Year",
              ]}
            />
            <Bar dataKey="previous" fill="rgb(102, 102, 102)" name="Previous Year" />
            <Bar dataKey="current" fill="rgb(35, 24, 21)" name="Current Year" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
