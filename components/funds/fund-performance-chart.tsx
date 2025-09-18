import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

interface FundPerformanceChartProps {
  fundId: string
}

export function FundPerformanceChart({ fundId }: FundPerformanceChartProps) {
  // Mock data - in real app, fetch based on fundId
  const performanceData = [
    { quarter: "Q1 2021", nav: 150, irr: 0, multiple: 1.0 },
    { quarter: "Q2 2021", nav: 155, irr: 8.2, multiple: 1.03 },
    { quarter: "Q3 2021", nav: 162, irr: 12.5, multiple: 1.08 },
    { quarter: "Q4 2021", nav: 168, irr: 15.8, multiple: 1.12 },
    { quarter: "Q1 2022", nav: 172, irr: 18.1, multiple: 1.15 },
    { quarter: "Q2 2022", nav: 165, irr: 16.3, multiple: 1.1 },
    { quarter: "Q3 2022", nav: 158, irr: 14.2, multiple: 1.05 },
    { quarter: "Q4 2022", nav: 162, irr: 15.8, multiple: 1.08 },
    { quarter: "Q1 2023", nav: 170, irr: 18.5, multiple: 1.13 },
    { quarter: "Q2 2023", nav: 175, irr: 20.2, multiple: 1.17 },
    { quarter: "Q3 2023", nav: 178, irr: 21.8, multiple: 1.19 },
    { quarter: "Q4 2023", nav: 180, irr: 22.4, multiple: 1.2 },
  ]

  const cashFlowData = [
    { year: "2021", called: 45, distributed: 0 },
    { year: "2022", called: 35, distributed: 5 },
    { year: "2023", called: 30, distributed: 15 },
    { year: "2024", called: 17.5, distributed: 25 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* NAV Performance */}
      <Card className="bg-white border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">NAV Performance</CardTitle>
          <p className="text-sm text-gray-600">Quarterly net asset value progression</p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={{ stroke: "#e5e7eb" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={{ stroke: "#e5e7eb" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="nav"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Cash Flow */}
      <Card className="bg-white border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">Cash Flow</CardTitle>
          <p className="text-sm text-gray-600">Capital calls vs distributions by year</p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={{ stroke: "#e5e7eb" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={{ stroke: "#e5e7eb" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="called" fill="#ef4444" name="Capital Called ($M)" />
                <Bar dataKey="distributed" fill="#22c55e" name="Distributions ($M)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
