"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Download, Settings, ZoomIn, ZoomOut, RotateCcw, Focus, AlertTriangle } from "lucide-react"

interface NetworkNode {
  id: string
  type: "lp" | "entity" | "fund" | "company" | "direct" | "realestate" | "debt"
  name: string
  value: number
  totalExposure?: number
  riskLevel?: "low" | "medium" | "high"
  concentration?: number
  x?: number
  y?: number
}

interface NetworkEdge {
  source: string
  target: string
  value: number
  type: string
  via?: string
}

export function PortfolioExposureTab() {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null)
  const [viewMode, setViewMode] = useState<"network" | "asset" | "risk">("network")
  const svgRef = useRef<SVGSVGElement>(null)

  // Sample network data
  const networkData = {
    nodes: [
      {
        id: "lp_main",
        type: "lp" as const,
        name: "Pension Fund LP",
        value: 2100000000,
        x: 400,
        y: 100,
      },
      {
        id: "entity_us",
        type: "entity" as const,
        name: "US Holdings LLC",
        value: 750000000,
        x: 200,
        y: 200,
      },
      {
        id: "entity_eu",
        type: "entity" as const,
        name: "EU Holding BV",
        value: 850000000,
        x: 400,
        y: 200,
      },
      {
        id: "entity_asia",
        type: "entity" as const,
        name: "Asia Holdings Ltd",
        value: 500000000,
        x: 600,
        y: 200,
      },
      {
        id: "fund_iv",
        type: "fund" as const,
        name: "TechVentures Fund IV",
        value: 250000000,
        x: 150,
        y: 300,
      },
      {
        id: "fund_vii",
        type: "fund" as const,
        name: "Growth Fund VII",
        value: 300000000,
        x: 350,
        y: 300,
      },
      {
        id: "techcorp",
        type: "company" as const,
        name: "TechCorp Solutions",
        value: 45000000,
        totalExposure: 45000000,
        riskLevel: "high" as const,
        concentration: 8.5,
        x: 250,
        y: 400,
      },
    ],
    edges: [
      {
        source: "lp_main",
        target: "entity_us",
        value: 750000000,
        type: "ownership",
      },
      {
        source: "lp_main",
        target: "entity_eu",
        value: 850000000,
        type: "ownership",
      },
      {
        source: "lp_main",
        target: "entity_asia",
        value: 500000000,
        type: "ownership",
      },
      {
        source: "entity_us",
        target: "fund_iv",
        value: 250000000,
        type: "fund_investment",
      },
      {
        source: "entity_eu",
        target: "fund_vii",
        value: 300000000,
        type: "fund_investment",
      },
      {
        source: "fund_iv",
        target: "techcorp",
        value: 15000000,
        type: "portfolio_investment",
        via: "Series A",
      },
      {
        source: "fund_vii",
        target: "techcorp",
        value: 12000000,
        type: "portfolio_investment",
        via: "Series B",
      },
    ],
  }

  useEffect(() => {
    // Initialize with TechCorp selected
    const techcorp = networkData.nodes.find((n) => n.id === "techcorp")
    if (techcorp) {
      setSelectedNode(techcorp)
    }
  }, [])

  const getNodeColor = (node: NetworkNode) => {
    switch (node.type) {
      case "lp":
        return "#1e293b"
      case "entity":
        return "#64748b"
      case "fund":
        return "#059669"
      case "company":
        if (node.riskLevel === "high") return "#dc2626"
        if (node.riskLevel === "medium") return "#d97706"
        return "#059669"
      case "direct":
        return "#3b82f6"
      case "realestate":
        return "#8b5a3c"
      case "debt":
        return "#d97706"
      default:
        return "#64748b"
    }
  }

  const getNodeSize = (node: NetworkNode) => {
    switch (node.type) {
      case "lp":
        return 50
      case "entity":
        return 35
      case "fund":
        return 25
      case "company":
        return Math.max(15, Math.min(40, (node.totalExposure || 0) / 2000000))
      default:
        return 20
    }
  }

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(1)}B`
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`
    if (amount >= 1000) return `$${(amount / 1000).toFixed(1)}K`
    return `$${amount.toFixed(0)}`
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "network" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("network")}
            >
              Network Graph
            </Button>
            <Button
              variant={viewMode === "asset" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("asset")}
            >
              Asset Map
            </Button>
            <Button variant={viewMode === "risk" ? "default" : "outline"} size="sm" onClick={() => setViewMode("risk")}>
              Risk Analysis
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search companies, funds..."
              className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2 text-gray-600" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Visualization */}
        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-gray-900">Interactive Network Visualization</CardTitle>
            </CardHeader>
            <CardContent className="h-full">
              <div className="relative h-full bg-gray-50 rounded-lg overflow-hidden">
                <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 800 500" className="w-full h-full">
                  {/* Render edges */}
                  {networkData.edges.map((edge, index) => {
                    const sourceNode = networkData.nodes.find((n) => n.id === edge.source)
                    const targetNode = networkData.nodes.find((n) => n.id === edge.target)
                    if (!sourceNode || !targetNode) return null

                    const strokeWidth = Math.max(1, Math.min(8, edge.value / 50000000))
                    const isHighRisk = edge.value > 10000000

                    return (
                      <line
                        key={index}
                        x1={sourceNode.x}
                        y1={sourceNode.y}
                        x2={targetNode.x}
                        y2={targetNode.y}
                        stroke={isHighRisk ? "#dc2626" : "#94a3b8"}
                        strokeWidth={strokeWidth}
                        strokeDasharray={edge.type === "indirect" ? "5,5" : "none"}
                      />
                    )
                  })}

                  {/* Render nodes */}
                  {networkData.nodes.map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={getNodeSize(node)}
                        fill={getNodeColor(node)}
                        stroke="#fff"
                        strokeWidth="2"
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedNode(node)}
                      />
                      <text
                        x={node.x}
                        y={node.y + getNodeSize(node) + 15}
                        textAnchor="middle"
                        className="text-xs font-medium fill-gray-700"
                      >
                        {node.name}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + getNodeSize(node) + 28}
                        textAnchor="middle"
                        className="text-xs fill-gray-500"
                      >
                        {formatCurrency(node.value)}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Zoom Controls */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <ZoomIn className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <ZoomOut className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Focus className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Exposure Details Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-gray-900">
                {selectedNode ? `Selected: ${selectedNode.name}` : "Select a Node"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedNode && selectedNode.type === "company" && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Total Exposure:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(selectedNode.totalExposure || 0)}
                      </span>
                      <Badge variant={selectedNode.riskLevel === "high" ? "destructive" : "secondary"}>
                        {selectedNode.riskLevel?.toUpperCase()} RISK
                      </Badge>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">{selectedNode.concentration}% of portfolio</div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Investment Routes:</h4>
                    <div className="space-y-2">
                      {networkData.edges.map((edge) => {
                        const sourceNode = networkData.nodes.find((n) => n.id === edge.source)
                        const targetNode = networkData.nodes.find((n) => n.id === edge.target)
                        if (!sourceNode || !targetNode || targetNode.id !== selectedNode?.id) return null

                        return (
                          <div key={edge.source} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm">{sourceNode.name}</span>
                            <span className="text-sm font-medium">{formatCurrency(edge.value)}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Risk Metrics:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Concentration:</span>
                        <div className="flex items-center gap-2">
                          <span>{selectedNode.concentration}%</span>
                          <AlertTriangle className="h-4 w-4 text-amber-500" />
                          <span className="text-amber-600">Above 5% threshold</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Correlation:</span>
                        <span>0.78 (High - same sector)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Geographic:</span>
                        <span>0.89 (High - same region)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Liquidity:</span>
                        <span>Medium (multiple exit routes)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button size="sm" className="flex-1">
                      🔍 Analyze Risk
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      📊 Export Report
                    </Button>
                  </div>
                </>
              )}

              {selectedNode && selectedNode.type !== "company" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Total Value:</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(selectedNode.value)}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {selectedNode.type === "lp" && "Limited Partner Entity"}
                    {selectedNode.type === "entity" && "Legal Holding Entity"}
                    {selectedNode.type === "fund" && "Investment Fund"}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Exposure Summary */}
      <Card className="bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 border-2 border-transparent rounded-2xl shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Quick Exposure Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Top Exposures:</span>
                <div className="font-medium text-gray-900">TechCorp (8.5%) • HealthCo (6.2%) • PropTech (5.8%)</div>
              </div>
              <div>
                <span className="text-gray-600">Risk Alerts:</span>
                <div className="font-medium text-gray-900">
                  3 companies &gt;5% • 2 sector concentrations • 1 correlation
                </div>
              </div>
              <div>
                <span className="text-gray-600">Total Assets:</span>
                <div className="font-medium text-gray-900">147 • Direct Deals: 23 • Fund Investments: 124</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                View All Risks
              </Button>
              <Button variant="outline" size="sm">
                Generate Report
              </Button>
              <Button variant="outline" size="sm">
                Schedule Review
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
