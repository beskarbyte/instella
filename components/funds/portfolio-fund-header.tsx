import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Share2 } from "lucide-react"
import Link from "next/link"

interface PortfolioFundHeaderProps {
  fundId: string
}

export function PortfolioFundHeader({ fundId }: PortfolioFundHeaderProps) {
  // Mock data - in real app, fetch based on fundId
  const fundData = {
    "techgrowth-iii": {
      name: "TechGrowth Fund III",
      vintage: "2021",
      strategy: "Growth Equity",
      status: "Active",
      gp: "TechGrowth Partners",
      commitment: "$150M",
      called: "85%",
      nav: "$180M",
      description:
        "Focused on high-growth technology companies in Series B and C stages across North America and Europe.",
    },
  }

  const fund = fundData[fundId as keyof typeof fundData] || fundData["techgrowth-iii"]

  return (
    <Card className="bg-white border-gray-200">
      <div className="p-6">
        {/* Navigation */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/funds">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Fund Management
            </Button>
          </Link>
        </div>

        {/* Fund Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{fund.name}</h1>
              <Badge className="bg-green-50 text-green-700 border-green-200">{fund.status}</Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-600">Vintage</p>
                <p className="text-sm font-medium text-gray-900">{fund.vintage}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Strategy</p>
                <p className="text-sm font-medium text-gray-900">{fund.strategy}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">General Partner</p>
                <p className="text-sm font-medium text-gray-900">{fund.gp}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Commitment</p>
                <p className="text-sm font-medium text-gray-900">{fund.commitment}</p>
              </div>
            </div>

            <p className="text-sm text-gray-600 max-w-2xl">{fund.description}</p>
          </div>

          <div className="flex items-center gap-2 ml-6">
            <Button variant="outline" size="sm" className="text-gray-600 border-gray-200 bg-transparent">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="text-gray-600 border-gray-200 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
