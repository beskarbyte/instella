"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

interface FundPerformanceProps {
  fundId: string
}

const performanceData = [
  { quarter: "Q1 2021", nav: 1.0, irr: 0, benchmark: 1.0 },
  { quarter: "Q2 2021", nav: 1.1, irr: 8.2, benchmark: 1.05 },
  { quarter: "Q3 2021", nav: 1.3, irr: 12.5, benchmark: 1.12 },
  { quarter: "Q4 2021", nav: 1.5, irr: 16.8, benchmark: 1.18 },
  { quarter: "Q1 2022", nav: 1.8, irr: 19.2, benchmark: 1.22 },
  { quarter: "Q2 2022", nav: 2.0, irr: 21.1, benchmark: 1.28 },
  { quarter: "Q3 2022", nav: 2.2, irr: 22.8, benchmark: 1.35 },
  { quarter: "Q4 2022", nav: 2.4, irr: 23.5, benchmark: 1.42 },
  { quarter: "Q1 2023", nav: 2.6, irr: 24.1, benchmark: 1.48 },
  { quarter: "Q2 2023", nav: 2.7, irr: 24.3, benchmark: 1.52 },
  { quarter: "Q3 2023", nav: 2.8, irr: 24.5, benchmark: 1.58 },
]

export function FundPerformance({ fundId }: FundPerformanceProps) {
  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif text-xl">Performance History</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              NAV multiple and IRR progression vs benchmark
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Outperforming +6.2%
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="navGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(35, 24, 21)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="rgb(35, 24, 21)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="benchmarkGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(156, 163, 175)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="rgb(156, 163, 175)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="quarter" angle={-45} textAnchor="end" height={80} fontSize={12} stroke="#64748b" />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="benchmark"
              stroke="rgb(156, 163, 175)"
              fill="url(#benchmarkGradient)"
              strokeWidth={2}
              name="Benchmark Multiple"
            />
            <Area
              type="monotone"
              dataKey="nav"
              stroke="rgb(35, 24, 21)"
              fill="url(#navGradient)"
              strokeWidth={3}
              name="NAV Multiple"
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Performance Summary */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">24.5%</p>
            <p className="text-sm text-gray-600">Current IRR</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold brand-text">2.8x</p>
            <p className="text-sm text-gray-600">NAV Multiple</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">+6.2%</p>
            <p className="text-sm text-gray-600">vs Benchmark</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
