"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

const performanceData = [
  { name: "TechGrowth Fund III", irr: 24.5, multiple: 2.8 },
  { name: "Healthcare Ventures", irr: 21.2, multiple: 2.4 },
  { name: "SaaS Growth Fund", irr: 19.8, multiple: 2.1 },
  { name: "Fintech Opportunities", irr: 18.9, multiple: 2.0 },
  { name: "Consumer Brands", irr: 16.7, multiple: 1.8 },
]

const chartConfig = {
  irr: {
    label: "IRR",
    color: "rgb(35, 24, 21)",
  },
}

export function TopPerformers() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Top Managers</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Performance by fund manager</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
            <YAxis />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value: any, name: any) => [`${value}%`, name === "irr" ? "IRR" : "Multiple"]}
                />
              }
            />
            <Bar dataKey="irr" fill="var(--color-irr)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
