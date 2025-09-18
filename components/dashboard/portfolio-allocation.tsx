"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"

const allocationData = [
  { name: "Growth Equity", value: 35, amount: "$840M" },
  { name: "Venture Capital", value: 28, amount: "$672M" },
  { name: "Buyout", value: 25, amount: "$600M" },
  { name: "Real Estate", value: 12, amount: "$288M" },
]

const chartConfig = {
  "Growth Equity": {
    label: "Growth Equity",
    color: "hsl(25, 30%, 15%)", // Using HSL colors that work better with the chart system
  },
  "Venture Capital": {
    label: "Venture Capital",
    color: "hsl(25, 25%, 25%)",
  },
  Buyout: {
    label: "Buyout",
    color: "hsl(0, 0%, 40%)",
  },
  "Real Estate": {
    label: "Real Estate",
    color: "hsl(142, 76%, 36%)",
  },
}

const COLORS = ["hsl(25, 30%, 15%)", "hsl(25, 25%, 25%)", "hsl(0, 0%, 40%)", "hsl(142, 76%, 36%)"]

export function PortfolioAllocation() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Asset Class Allocation</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Distribution across investment strategies</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] aspect-square">
          <PieChart>
            <Pie
              data={allocationData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {allocationData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value: any, name: any, props: any) => [`${value}% (${props.payload.amount})`, name]}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
