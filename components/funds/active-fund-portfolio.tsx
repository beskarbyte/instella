"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, TrendingDown } from "lucide-react"
import { useRouter } from "next/navigation"

export function ActiveFundPortfolio() {
  const router = useRouter()

  const funds = [
    {
      id: "techgrowth-iii",
      name: "TechGrowth Fund III",
      vintage: "2021",
      commitment: "$150M",
      called: "85%",
      nav: "$180M",
      irr: "22.4%",
      multiple: "1.8x",
      status: "active",
      risk: "low",
      trend: "up",
    },
    {
      name: "Healthcare Innovation II",
      vintage: "2020",
      commitment: "$200M",
      called: "92%",
      nav: "$285M",
      irr: "28.1%",
      multiple: "2.3x",
      status: "active",
      risk: "medium",
      trend: "up",
    },
    {
      name: "Climate Tech Fund I",
      vintage: "2022",
      commitment: "$100M",
      called: "45%",
      nav: "$52M",
      irr: "15.2%",
      multiple: "1.2x",
      status: "investing",
      risk: "medium",
      trend: "down",
    },
    {
      name: "Global Growth Partners",
      vintage: "2019",
      commitment: "$300M",
      called: "98%",
      nav: "$420M",
      irr: "31.5%",
      multiple: "2.8x",
      status: "harvesting",
      risk: "low",
      trend: "up",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "border-blue-200 text-blue-700 bg-blue-50"
      case "investing":
        return "border-green-200 text-green-700 bg-green-50"
      case "harvesting":
        return "border-amber-200 text-amber-700 bg-amber-50"
      default:
        return "border-gray-200 text-gray-700 bg-gray-50"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "border-green-200 text-green-700"
      case "medium":
        return "border-amber-200 text-amber-700"
      case "high":
        return "border-red-200 text-red-700"
      default:
        return "border-gray-200 text-gray-700"
    }
  }

  const handleFundClick = (fundId: string) => {
    router.push(`/funds/portfolio/${fundId}`)
  }

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Active Fund Portfolio</CardTitle>
            <p className="text-sm text-gray-600">Current fund investments and performance</p>
          </div>
          <Button variant="outline" size="sm" className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent">
            View All Funds
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Fund</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Commitment</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Called</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">NAV</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">IRR</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Multiple</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Status</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2">Risk</th>
                <th className="text-left text-xs font-medium text-gray-600 pb-2"></th>
              </tr>
            </thead>
            <tbody>
              {funds.map((fund) => (
                <tr key={fund.name} className="border-b border-gray-100">
                  <td className="py-3">
                    <div>
                      <div
                        className="text-sm font-medium text-gray-900 hover:text-blue-600 cursor-pointer transition-colors"
                        onClick={() => handleFundClick(fund.id)}
                      >
                        {fund.name}
                      </div>
                      <div className="text-xs text-gray-600">Vintage {fund.vintage}</div>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-900">{fund.commitment}</td>
                  <td className="py-3 text-sm text-gray-900">{fund.called}</td>
                  <td className="py-3 text-sm text-gray-900">{fund.nav}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-gray-900">{fund.irr}</span>
                      {fund.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-900">{fund.multiple}</td>
                  <td className="py-3">
                    <Badge className={`text-xs ${getStatusColor(fund.status)}`}>{fund.status}</Badge>
                  </td>
                  <td className="py-3">
                    <Badge variant="outline" className={`text-xs ${getRiskColor(fund.risk)}`}>
                      {fund.risk}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <ExternalLink className="h-3 w-3 text-gray-500" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
