"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function NetworkVisualization() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [selectedNode, setSelectedNode] = useState<any>(null)
  const [zoomLevel, setZoomLevel] = useState(1)

  // Sample network data
  const networkData = {
    nodes: [
      { id: "lp1", type: "lp", name: "InStella Capital", x: 100, y: 100, size: 20 },
      { id: "fund1", type: "fund", name: "TechGrowth Fund III", x: 300, y: 100, size: 15 },
      { id: "fund2", type: "fund", name: "Healthcare Fund II", x: 300, y: 200, size: 15 },
      { id: "company1", type: "company", name: "HealthTech Solutions", x: 500, y: 80, size: 12 },
      { id: "company2", type: "company", name: "CloudSoft Systems", x: 500, y: 120, size: 12 },
      { id: "company3", type: "company", name: "MedDevice Corp", x: 500, y: 180, size: 12 },
      { id: "company4", type: "company", name: "BioAnalytics", x: 500, y: 220, size: 12 },
    ],
    links: [
      { source: "lp1", target: "fund1", value: 150, type: "investment" },
      { source: "lp1", target: "fund2", value: 100, type: "investment" },
      { source: "fund1", target: "company1", value: 24, type: "ownership" },
      { source: "fund1", target: "company2", value: 45, type: "ownership" },
      { source: "fund2", target: "company3", value: 18, type: "ownership" },
      { source: "fund2", target: "company4", value: 12, type: "ownership" },
    ],
  }

  const getNodeColor = (type: string) => {
    switch (type) {
      case "lp":
        return "#3B82F6" // Blue
      case "fund":
        return "#10B981" // Green
      case "company":
        return "#F59E0B" // Amber
      default:
        return "#6B7280" // Gray
    }
  }

  const handleNodeClick = (node: any) => {
    setSelectedNode(node)
  }

  return (
    <Card className="bg-white/40 border border-dotted border-gray-300/50 hover:border-amber-200/70 transition-colors duration-300">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">Ownership Network</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setZoomLevel((prev) => Math.min(prev + 0.2, 2))}>
              Zoom In
            </Button>
            <Button variant="outline" size="sm" onClick={() => setZoomLevel((prev) => Math.max(prev - 0.2, 0.5))}>
              Zoom Out
            </Button>
            <Button variant="outline" size="sm" onClick={() => setZoomLevel(1)}>
              Reset
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <svg
            ref={svgRef}
            width="100%"
            height="400"
            viewBox="0 0 600 300"
            className="border border-gray-200 rounded-lg bg-gray-50/30"
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center" }}
          >
            {/* Links */}
            {networkData.links.map((link, index) => {
              const sourceNode = networkData.nodes.find((n) => n.id === link.source)
              const targetNode = networkData.nodes.find((n) => n.id === link.target)
              if (!sourceNode || !targetNode) return null

              return (
                <line
                  key={index}
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke="#9CA3AF"
                  strokeWidth={Math.max(link.value / 20, 1)}
                  strokeOpacity={0.6}
                />
              )
            })}

            {/* Nodes */}
            {networkData.nodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size}
                  fill={getNodeColor(node.type)}
                  stroke="#fff"
                  strokeWidth="2"
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => handleNodeClick(node)}
                />
                <text
                  x={node.x}
                  y={node.y + node.size + 15}
                  textAnchor="middle"
                  className="text-xs fill-gray-700 font-medium"
                >
                  {node.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute top-4 right-4 bg-white/90 p-3 rounded-lg border border-gray-200 text-xs">
            <div className="font-medium text-gray-900 mb-2">Legend</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>LP Entity</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Fund</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span>Portfolio Company</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Node Details */}
        {selectedNode && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="font-medium text-gray-900">{selectedNode.name}</div>
            <div className="text-sm text-gray-600 capitalize">{selectedNode.type}</div>
            {selectedNode.type === "company" && (
              <div className="text-xs text-gray-500 mt-1">Click for detailed company profile</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
