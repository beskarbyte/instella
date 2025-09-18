"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

const documentTypeData = [
  { type: "Financial Reports", count: 245, size: 1.2, color: "rgb(35, 24, 21)" },
  { type: "Legal Documents", count: 189, size: 0.8, color: "rgb(70, 48, 42)" },
  { type: "Due Diligence", count: 156, size: 2.1, color: "rgb(102, 102, 102)" },
  { type: "Board Materials", count: 134, size: 0.6, color: "rgb(34, 197, 94)" },
  { type: "Investment Memos", count: 98, size: 0.4, color: "rgb(234, 179, 8)" },
]

const processingStatusData = [
  { status: "Completed", count: 456, color: "rgb(34, 197, 94)" },
  { status: "In Progress", count: 89, color: "rgb(234, 179, 8)" },
  { status: "Pending Review", count: 67, color: "rgb(239, 68, 68)" },
  { status: "Failed", count: 12, color: "rgb(102, 102, 102)" },
]

export function DocumentsAnalytics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">Documents by Type</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">Document count and storage size by category</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={documentTypeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" angle={-45} textAnchor="end" height={80} fontSize={12} />
              <YAxis />
              <Tooltip
                formatter={(value: any, name: any) => [
                  name === "count" ? `${value} documents` : `${value} GB`,
                  name === "count" ? "Count" : "Storage Size",
                ]}
              />
              <Bar dataKey="count" fill="rgb(35, 24, 21)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="card-shadow">
        <CardHeader>
          <CardTitle className="brand-text font-serif">AI Processing Status</CardTitle>
          <p className="text-sm text-[rgb(var(--text-secondary))]">Document processing pipeline status</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={processingStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="count"
              >
                {processingStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any, name: any) => [`${value} documents`, name]} />
            </PieChart>
          </ResponsiveContainer>

          {/* Status Summary */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-[rgb(var(--text-secondary))]">Processing Rate</p>
              <p className="font-medium brand-text">94.2%</p>
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--text-secondary))]">Avg Processing Time</p>
              <p className="font-medium brand-text">2.3 min</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
