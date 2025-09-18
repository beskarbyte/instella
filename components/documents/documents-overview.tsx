"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const documentTypeData = [
  { type: "Financial Reports", count: 485, size: 2.1 },
  { type: "Board Materials", count: 342, size: 1.8 },
  { type: "Legal Documents", count: 298, size: 0.9 },
  { type: "Due Diligence", count: 267, size: 1.5 },
  { type: "Compliance", count: 189, size: 0.7 },
  { type: "Other", count: 156, size: 0.8 },
]

const processingStatusData = [
  { status: "Processed", count: 2654, color: "rgb(34, 197, 94)" },
  { status: "Processing", count: 170, color: "rgb(234, 179, 8)" },
  { status: "Pending", count: 23, color: "rgb(239, 68, 68)" },
]

export function DocumentsOverview() {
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
                  name === "count" ? `${value} docs` : `${value} GB`,
                  name === "count" ? "Documents" : "Storage",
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
        </CardContent>
      </Card>
    </div>
  )
}
