"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { useState } from "react"

const performanceData = [
  { quarter: "Q1 2022", portfolio: 16.2, benchmark: 14.8, sp500: 12.1 },
  { quarter: "Q2 2022", portfolio: 17.1, benchmark: 15.2, sp500: 11.8 },
  { quarter: "Q3 2022", portfolio: 18.3, benchmark: 15.9, sp500: 10.9 },
  { quarter: "Q4 2022", portfolio: 18.9, benchmark: 16.4, sp500: 11.2 },
  { quarter: "Q1 2023", portfolio: 19.2, benchmark: 16.8, sp500: 12.8 },
  { quarter: "Q2 2023", portfolio: 19.8, benchmark: 17.1, sp500: 13.5 },
  { quarter: "Q3 2023", portfolio: 20.1, benchmark: 17.4, sp500: 14.2 },
  { quarter: "Q4 2023", portfolio: 19.9, benchmark: 17.2, sp500: 13.8 },
]

const distributionData = [
  { quarter: "Q1 2023", distributions: 45, capitalCalls: 32 },
  { quarter: "Q2 2023", distributions: 52, capitalCalls: 28 },
  { quarter: "Q3 2023", distributions: 68, capitalCalls: 35 },
  { quarter: "Q4 2023", distributions: 78, capitalCalls: 42 },
  { quarter: "Q1 2024", distributions: 85, capitalCalls: 38 },
  { quarter: "Q2 2024", distributions: 92, capitalCalls: 45 },
]

export function PerformanceAnalytics() {
  const [activeChart, setActiveChart] = useState<"performance" | "distributions">("performance")

  return (
    <Card className="card-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif">Performance Analytics</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))]">
              Portfolio performance vs benchmarks and market indices
            </p>
          </div>
          <div className="flex space-x-2">
            <Button
              variant={activeChart === "performance" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveChart("performance")}
              className={activeChart === "performance" ? "brand-primary text-white" : "bg-transparent"}
            >
              Performance
            </Button>
            <Button
              variant={activeChart === "distributions" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveChart("distributions")}
              className={activeChart === "distributions" ? "brand-primary text-white" : "bg-transparent"}
            >
              Cash Flow
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          {activeChart === "performance" ? (
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip formatter={(value: any, name: any) => [`${value}%`, name]} />
              <Line type="monotone" dataKey="portfolio" stroke="rgb(35, 24, 21)" name="Portfolio IRR" strokeWidth={3} />
              <Line
                type="monotone"
                dataKey="benchmark"
                stroke="rgb(70, 48, 42)"
                name="PE Benchmark"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Line
                type="monotone"
                dataKey="sp500"
                stroke="rgb(102, 102, 102)"
                name="S&P 500"
                strokeWidth={2}
                strokeDasharray="3 3"
              />
            </LineChart>
          ) : (
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip formatter={(value: any, name: any) => [`$${value}M`, name]} />
              <Bar dataKey="distributions" fill="rgb(34, 197, 94)" name="Distributions" />
              <Bar dataKey="capitalCalls" fill="rgb(239, 68, 68)" name="Capital Calls" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
