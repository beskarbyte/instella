"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const performanceData = [
  { quarter: "Q1 2023", irr: 16.2, nav: 2.8 },
  { quarter: "Q2 2023", irr: 17.1, nav: 2.9 },
  { quarter: "Q3 2023", irr: 18.3, nav: 3.0 },
  { quarter: "Q4 2023", irr: 18.9, nav: 3.1 },
  { quarter: "Q1 2024", irr: 19.2, nav: 3.1 },
]

const vintageData = [
  { vintage: "2019", count: 3, irr: 22.1 },
  { vintage: "2020", count: 4, irr: 19.8 },
  { vintage: "2021", count: 6, irr: 18.5 },
  { vintage: "2022", count: 5, irr: 17.2 },
  { vintage: "2023", count: 4, irr: 16.9 },
  { vintage: "2024", count: 2, irr: 15.1 },
]

export function FundsOverview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">Portfolio Performance Trend</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">IRR and NAV multiple over time</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="irr" stroke="rgb(35, 24, 21)" name="IRR %" strokeWidth={2} />
              <Line type="monotone" dataKey="nav" stroke="rgb(70, 48, 42)" name="NAV Multiple" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">Performance by Vintage</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">IRR performance by fund vintage year</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vintageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="vintage" />
              <YAxis />
              <Tooltip formatter={(value: any, name: any) => [`${value}%`, "IRR"]} />
              <Bar dataKey="irr" fill="rgb(35, 24, 21)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
