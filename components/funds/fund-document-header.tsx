import { ArrowLeft, Download, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface FundDocumentHeaderProps {
  fundId: string
}

export function FundDocumentHeader({ fundId }: FundDocumentHeaderProps) {
  const getFundData = (id: string) => {
    const funds = {
      "1": {
        name: "Silverstone Capital V",
        strategy: "North America Buyout",
        target: "$1.5B Target",
        focus: "Tech & Healthcare",
        status: "Due Diligence",
        lastUpdated: "2 days ago",
        score: 86,
      },
    }
    return funds[id as keyof typeof funds] || funds["1"]
  }

  const fund = getFundData(fundId)

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <Link href="/pre-investment/funds" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <ArrowLeft className="h-4 w-4" />
          Back to Pipeline
        </Link>
        <div className="flex gap-2">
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

      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{fund.name}</h1>
            <Badge variant="secondary" className="text-lg font-semibold bg-gray-100 text-gray-700">
              Score: {fund.score}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <span>{fund.strategy}</span>
            <span>•</span>
            <span>{fund.target}</span>
            <span>•</span>
            <span>{fund.focus}</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <Badge variant="outline" className="text-gray-600 border-gray-300">
              Status: {fund.status}
            </Badge>
            <span>Last Updated: {fund.lastUpdated}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
