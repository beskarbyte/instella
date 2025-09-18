"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Treemap, ResponsiveContainer, Tooltip } from "recharts"

const sectorData = [
  { name: "Enterprise Software", size: 1200, performance: 24.5, companies: 24 },
  { name: "Fintech", size: 980, performance: 21.2, companies: 18 },
  { name: "Healthcare", size: 850, performance: 19.8, companies: 15 },
  { name: "Consumer", size: 620, performance: 16.7, companies: 12 },
  { name: "AI/ML", size: 580, performance: 28.3, companies: 10 },
  { name: "Cybersecurity", size: 420, performance: 22.1, companies: 8 },
  { name: "E-commerce", size: 380, performance: 18.9, companies: 6 },
  { name: "Biotech", size: 320, performance: 15.4, companies: 4 },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border border-[rgb(var(--border))] rounded-lg shadow-lg">
        <p className="font-medium brand-text">{data.name}</p>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Value: ${data.size}M</p>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Performance: {data.performance}%</p>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Companies: {data.companies}</p>
      </div>
    )
  }
  return null
}

export function SectorAnalytics() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Sector Analytics</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Portfolio allocation and performance by sector</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <Treemap data={sectorData}>
            <Treemap
              dataKey="size"
              aspectRatio={4 / 3}
              stroke="white"
              strokeWidth={2}
              fill="rgb(35, 24, 21)"
              content={({ root, depth, x, y, width, height, index, payload, colors, name }: any) => {
                return (
                  <g>
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      style={{
                        fill: `hsl(${(index * 60) % 360}, 70%, ${60 + depth * 10}%)`,
                        stroke: "white",
                        strokeWidth: 2,
                      }}
                    />
                    {width > 60 && height > 40 && (
                      <text x={x + width / 2} y={y + height / 2} textAnchor="middle" fill="white" fontSize="12">
                        <tspan x={x + width / 2} dy="0">
                          {name}
                        </tspan>
                        <tspan x={x + width / 2} dy="14" fontSize="10">
                          ${payload.size}M
                        </tspan>
                      </text>
                    )}
                  </g>
                )
              }}
            />
            <Tooltip content={<CustomTooltip />} />
          </Treemap>
        </ResponsiveContainer>

        {/* Sector Performance Summary */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-[rgb(var(--text-secondary))]">Best Performing</p>
            <p className="font-medium brand-text">AI/ML (28.3%)</p>
          </div>
          <div>
            <p className="text-sm text-[rgb(var(--text-secondary))]">Largest Allocation</p>
            <p className="font-medium brand-text">Enterprise Software ($1.2B)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
