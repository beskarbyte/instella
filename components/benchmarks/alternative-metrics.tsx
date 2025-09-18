"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const assetTypes = ["Growth Companies", "Traditional Industries", "Real Estate/Infrastructure"]

const metricsData = {
  "Growth Companies": [
    {
      metric: "ARR Multiple",
      value: "12.5x",
      benchmark: "8.2x",
      description: "Annual Recurring Revenue multiple for SaaS companies",
    },
    {
      metric: "Price/Sales",
      value: "15.3x",
      benchmark: "11.7x",
      description: "Revenue multiple vs comparable public companies",
    },
    { metric: "$/User Valuation", value: "$245", benchmark: "$180", description: "User-based valuation vs peer group" },
    {
      metric: "GMV Multiple",
      value: "3.2x",
      benchmark: "2.8x",
      description: "Gross Merchandise Value multiple for marketplaces",
    },
  ],
  "Traditional Industries": [
    {
      metric: "EV/EBITDA",
      value: "18.2x",
      benchmark: "15.1x",
      description: "Most reliable multiple for mature businesses",
    },
    { metric: "Price/Book", value: "2.4x", benchmark: "1.8x", description: "Asset-based valuation multiple" },
    { metric: "EV/FCF", value: "22.1x", benchmark: "18.5x", description: "Free cash flow multiple" },
    { metric: "EV/Tangible Assets", value: "1.9x", benchmark: "1.5x", description: "Tangible asset multiple" },
  ],
  "Real Estate/Infrastructure": [
    { metric: "Cap Rate", value: "6.8%", benchmark: "7.3%", description: "Capitalization rate vs market average" },
    { metric: "NOI/Sq Ft", value: "$42", benchmark: "$38", description: "Net Operating Income per square foot" },
    { metric: "Occupancy Rate", value: "94%", benchmark: "89%", description: "Occupancy rate vs market average" },
    { metric: "Replacement Cost", value: "0.85x", benchmark: "1.0x", description: "Current value vs replacement cost" },
  ],
}

export function AlternativeMetrics() {
  const [activeType, setActiveType] = useState("Growth Companies")
  const currentMetrics = metricsData[activeType as keyof typeof metricsData]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Alternative Metrics by Asset Type</h2>
        <div className="text-sm text-gray-600">Specialized metrics for different investment categories</div>
      </div>

      {/* Asset Type Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {assetTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeType === type ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentMetrics.map((metric, index) => (
          <Card key={index} className="bg-white border-2 border-gray-200 hover:border-blue-300 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-800">{metric.metric}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-800">{metric.value}</div>
                  <div className="text-sm text-gray-600">Portfolio Average</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-700">{metric.benchmark}</div>
                  <div className="text-sm text-gray-600">Market Benchmark</div>
                </div>
              </div>

              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (Number.parseFloat(metric.value.replace(/[^\d.]/g, "")) / Number.parseFloat(metric.benchmark.replace(/[^\d.]/g, ""))) * 50)}%`,
                    }}
                  ></div>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
