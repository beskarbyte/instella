"use client"

import { ArrowLeft, Download, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

interface FundEvaluationHeaderProps {
  fundId: string
}

export function FundEvaluationHeader({ fundId }: FundEvaluationHeaderProps) {
  const router = useRouter()

  const getFundData = (id: string) => {
    const funds: Record<string, any> = {
      "1": {
        name: "Silverstone Capital V",
        strategy: "Early Stage Tech",
        targetSize: "$150M",
        vintage: "2024",
        status: "Pipeline - Initial Review",
        score: 86,
        lastUpdated: "2 days ago",
      },
      "2": {
        name: "Climate Innovation Fund",
        strategy: "Climate Tech",
        targetSize: "$100M",
        vintage: "2024",
        status: "Pipeline - Due Diligence",
        score: 88,
        lastUpdated: "1 week ago",
      },
      "3": {
        name: "AI Frontier Ventures",
        strategy: "AI/ML Focus",
        targetSize: "$250M",
        vintage: "2024",
        status: "Pipeline - IC Review",
        score: 92,
        lastUpdated: "3 days ago",
      },
      "4": {
        name: "Global Growth Partners",
        strategy: "Growth Equity",
        targetSize: "$300M",
        vintage: "2024",
        status: "Pipeline - Final Decision",
        score: 90,
        lastUpdated: "1 day ago",
      },
      "5": {
        name: "HealthCare Growth Partners",
        strategy: "Healthcare Growth",
        targetSize: "$200M",
        vintage: "2024",
        status: "Pipeline - Initial Review",
        score: 84,
        lastUpdated: "5 days ago",
      },
    }
    return funds[id] || funds["1"]
  }

  const fund = getFundData(fundId)

  const getStatusColor = (status: string) => {
    if (status.includes("Initial Review")) return "bg-blue-100 text-blue-800"
    if (status.includes("Due Diligence")) return "bg-orange-100 text-orange-800"
    if (status.includes("IC Review")) return "bg-purple-100 text-purple-800"
    if (status.includes("Final Decision")) return "bg-green-100 text-green-800"
    return "bg-gray-100 text-gray-800"
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-orange-600"
    return "text-red-600"
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Pipeline
        </Button>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
        </div>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{fund.name}</h1>
            <div className={`text-2xl font-bold ${getScoreColor(fund.score)}`}>Score: {fund.score}</div>
          </div>

          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <span>{fund.strategy}</span>
            <span>•</span>
            <span>{fund.targetSize} Target</span>
            <span>•</span>
            <span>Vintage {fund.vintage}</span>
          </div>

          <div className="flex items-center gap-4">
            <Badge className={getStatusColor(fund.status)}>{fund.status}</Badge>
            <span className="text-sm text-gray-500">Last Updated: {fund.lastUpdated}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
