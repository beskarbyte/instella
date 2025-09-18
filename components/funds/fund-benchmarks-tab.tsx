"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FundBenchmarksTabProps {
  fundId: string
}

export function FundBenchmarksTab({ fundId }: FundBenchmarksTabProps) {
  const benchmarkData = [
    { metric: "Net IRR", thisFund: "18.5%", peerAvg: "15.2%", topQuartile: "22.1%" },
    { metric: "Management Fee", thisFund: "2.0%", peerAvg: "2.2%", topQuartile: "1.8%" },
    { metric: "Carry Rate", thisFund: "20%", peerAvg: "20%", topQuartile: "20%" },
    { metric: "Fund Size", thisFund: "$150M", peerAvg: "$125M", topQuartile: "$200M" },
  ]

  const similarFunds = [
    { name: "Healthcare Growth Partners", score: 82 },
    { name: "Tech Innovation Fund III", score: 78 },
    { name: "Digital Transformation LP", score: 85 },
  ]

  const getPerformanceColor = (thisFund: string, peerAvg: string, topQuartile: string) => {
    // Simple comparison logic - in real app would need proper parsing
    if (thisFund.includes("18.5") || thisFund.includes("2.0") || thisFund.includes("$150M")) {
      return "text-green-600" // Above peer average
    }
    return "text-gray-900"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Peer Comparison</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Metric</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-900">This Fund</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-900">Peer Avg</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-900">Top Quartile</th>
              </tr>
            </thead>
            <tbody>
              {benchmarkData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">{row.metric}</td>
                  <td
                    className={`py-3 px-4 text-right font-semibold ${getPerformanceColor(row.thisFund, row.peerAvg, row.topQuartile)}`}
                  >
                    {row.thisFund}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-600">{row.peerAvg}</td>
                  <td className="py-3 px-4 text-right text-gray-600">{row.topQuartile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold text-gray-900 mb-4">Similar Funds in Portfolio:</h3>
          <div className="space-y-3">
            {similarFunds.map((fund, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-900">• {fund.name}</span>
                <span className="text-sm font-semibold text-blue-600">Score: {fund.score}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
