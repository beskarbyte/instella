"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sectors = ["Healthcare", "Technology", "Consumer", "Real Estate"]

const sectorData = {
  Healthcare: {
    valuationMultiples: [
      { metric: "Revenue Multiple (EV/Revenue)", company: "8.5x", median: "6.2x", performance: "+37%", trend: "up" },
      { metric: "EBITDA Multiple (EV/EBITDA)", company: "18.2x", median: "15.1x", performance: "+21%", trend: "up" },
      { metric: "P/E Ratio", company: "25.4x", median: "22.8x", performance: "+11%", trend: "up" },
      { metric: "Book Value Multiple (P/B)", company: "3.1x", median: "2.4x", performance: "+29%", trend: "up" },
    ],
    operatingPerformance: [
      { metric: "Revenue Growth (LTM)", company: "24.5%", median: "18.2%", performance: "+6.3pp", trend: "up" },
      { metric: "EBITDA Margin", company: "32.1%", median: "28.4%", performance: "+3.7pp", trend: "up" },
      { metric: "Gross Margin", company: "68.2%", median: "61.5%", performance: "+6.7pp", trend: "up" },
      { metric: "Cash Conversion", company: "85%", median: "78%", performance: "+7pp", trend: "up" },
    ],
  },
  Technology: {
    valuationMultiples: [
      { metric: "Revenue Multiple (EV/Revenue)", company: "12.3x", median: "8.7x", performance: "+41%", trend: "up" },
      { metric: "EBITDA Multiple (EV/EBITDA)", company: "28.5x", median: "22.1x", performance: "+29%", trend: "up" },
      { metric: "P/E Ratio", company: "35.2x", median: "28.9x", performance: "+22%", trend: "up" },
      { metric: "Book Value Multiple (P/B)", company: "4.8x", median: "3.2x", performance: "+50%", trend: "up" },
    ],
    operatingPerformance: [
      { metric: "Revenue Growth (LTM)", company: "45.2%", median: "32.1%", performance: "+13.1pp", trend: "up" },
      { metric: "EBITDA Margin", company: "28.7%", median: "22.4%", performance: "+6.3pp", trend: "up" },
      { metric: "Gross Margin", company: "78.9%", median: "71.2%", performance: "+7.7pp", trend: "up" },
      { metric: "Cash Conversion", company: "92%", median: "85%", performance: "+7pp", trend: "up" },
    ],
  },
}

export function ComprehensiveDeepDive() {
  const [activeSector, setActiveSector] = useState("Healthcare")
  const currentData = sectorData[activeSector as keyof typeof sectorData] || sectorData.Healthcare

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Comprehensive Sector Analysis</h2>
      </div>

      {/* Sector Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {sectors.map((sector) => (
          <button
            key={sector}
            onClick={() => setActiveSector(sector)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeSector === sector ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Valuation Multiples */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-slate-800">
              <div className="w-5 h-5 bg-gray-500 rounded"></div>
              <span>Valuation Multiples</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentData.valuationMultiples.map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{item.metric}</h4>
                  <div
                    className={`flex items-center space-x-1 text-sm font-medium ${
                      item.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      {item.trend === "up" ? (
                        <path
                          fillRule="evenodd"
                          d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      ) : (
                        <path
                          fillRule="evenodd"
                          d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      )}
                    </svg>
                    <span>{item.performance}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-gray-600">Portfolio: </span>
                    <span className="font-semibold text-gray-900">{item.company}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Sector Median: </span>
                    <span className="font-semibold text-gray-900">{item.median}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Operating Performance */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-slate-800">
              <div className="w-5 h-5 bg-gray-500 rounded"></div>
              <span>Operating Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentData.operatingPerformance.map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{item.metric}</h4>
                  <div
                    className={`flex items-center space-x-1 text-sm font-medium ${
                      item.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      {item.trend === "up" ? (
                        <path
                          fillRule="evenodd"
                          d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      ) : (
                        <path
                          fillRule="evenodd"
                          d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      )}
                    </svg>
                    <span>{item.performance}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-gray-600">Portfolio: </span>
                    <span className="font-semibold text-gray-900">{item.company}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Sector Median: </span>
                    <span className="font-semibold text-gray-900">{item.median}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
