"use client"

import { ArrowLeft, Download, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

interface EnhancedPortfolioFundHeaderProps {
  fundId: string
}

export function EnhancedPortfolioFundHeader({ fundId }: EnhancedPortfolioFundHeaderProps) {
  const router = useRouter()

  const getFundData = (id: string) => {
    const funds = {
      "techgrowth-iii": {
        name: "TechGrowth Fund III",
        status: "Active",
        strategy: "North America Growth Equity",
        size: "$500M Fund",
        vintage: "2020 Vintage",
        gp: "TechGrowth Partners",
        lastReport: "5 days ago",
        nextReport: "Q4 2024",
        totalCommitted: "$500M",
        totalCalled: "$425M",
        totalDistributed: "$180M",
        currentNAV: "$520M",
        grossIRR: "24.5%",
        netIRR: "18.2%",
        tvpi: "1.65x",
        dpi: "0.42x",
        portfolioCompanies: 12,
        activeInvestments: 10,
      },
    }
    return funds[id as keyof typeof funds] || funds["techgrowth-iii"]
  }

  const fund = getFundData(fundId)

  return (
    <div className="bg-white border border-gray-200/60 rounded-xl shadow-sm">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 text-gray-600" />
            Back to Portfolio
          </button>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
            >
              <Download className="w-4 h-4 mr-2 text-gray-600" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
            >
              <Bell className="w-4 h-4 mr-2 text-gray-600" />
              Alerts
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-900 font-serif">{fund.name}</h1>
            <Badge className="bg-green-600 text-white px-3 py-1">{fund.status}</Badge>
          </div>

          <div className="text-gray-600 space-y-1">
            <p className="text-lg font-medium">
              {fund.strategy} • {fund.size} • {fund.vintage}
            </p>
            <p className="text-base">
              GP: {fund.gp} • Last Report: {fund.lastReport} • Next: {fund.nextReport}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Total Committed</p>
            <p className="text-xl font-bold text-gray-900">{fund.totalCommitted}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Current NAV</p>
            <p className="text-xl font-bold text-gray-900">{fund.currentNAV}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Net IRR</p>
            <p className="text-xl font-bold text-green-600">{fund.netIRR}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">TVPI</p>
            <p className="text-xl font-bold text-gray-900">{fund.tvpi}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">DPI</p>
            <p className="text-xl font-bold text-gray-900">{fund.dpi}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Portfolio Cos.</p>
            <p className="text-xl font-bold text-gray-900">{fund.portfolioCompanies}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
