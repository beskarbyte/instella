import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus, ExternalLink, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PortfolioCompanyTableProps {
  fundId: string
}

export function PortfolioCompanyTable({ fundId }: PortfolioCompanyTableProps) {
  const portfolioCompanies = [
    {
      name: "HealthTech Solutions",
      sector: "Healthcare Technology",
      entry: "2021",
      cost: "$8M",
      current: "$24M",
      multiple: "3.0x",
      status: "Active",
      statusColor: "bg-green-600",
      concerns: "None",
      trend: "up",
      lastValuation: "Q3 2024",
      ownership: "15.2%",
      boardSeat: true,
    },
    {
      name: "DataCorp Analytics",
      sector: "Data & Analytics",
      entry: "2020",
      cost: "$12M",
      current: "$18M",
      multiple: "1.5x",
      status: "Monitor",
      statusColor: "bg-amber-600",
      concerns: "Revenue Growth",
      trend: "flat",
      lastValuation: "Q2 2024",
      ownership: "22.8%",
      boardSeat: true,
    },
    {
      name: "CloudSoft Systems",
      sector: "Enterprise Software",
      entry: "2022",
      cost: "$15M",
      current: "$45M",
      multiple: "3.0x",
      status: "Active",
      statusColor: "bg-green-600",
      concerns: "None",
      trend: "up",
      lastValuation: "Q3 2024",
      ownership: "18.5%",
      boardSeat: true,
    },
    {
      name: "AI Diagnostics",
      sector: "Artificial Intelligence",
      entry: "2021",
      cost: "$6M",
      current: "$3M",
      multiple: "0.5x",
      status: "Zombie",
      statusColor: "bg-red-600",
      concerns: "Multiple Issues",
      trend: "down",
      lastValuation: "Q1 2024",
      ownership: "25.0%",
      boardSeat: false,
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 border border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30">
          <p className="text-sm text-gray-600 font-medium">Total Portfolio Value</p>
          <p className="text-2xl font-bold text-gray-900">$90M</p>
          <p className="text-sm text-green-600 font-medium">+12.5% QoQ</p>
        </div>
        <div className="p-4 border border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30">
          <p className="text-sm text-gray-600 font-medium">Active Companies</p>
          <p className="text-2xl font-bold text-gray-900">10</p>
          <p className="text-sm text-gray-500">of 12 total</p>
        </div>
        <div className="p-4 border border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30">
          <p className="text-sm text-gray-600 font-medium">Avg Multiple</p>
          <p className="text-2xl font-bold text-gray-900">2.0x</p>
          <p className="text-sm text-green-600 font-medium">Above target</p>
        </div>
        <div className="p-4 border border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30">
          <p className="text-sm text-gray-600 font-medium">At Risk</p>
          <p className="text-2xl font-bold text-red-600">1</p>
          <p className="text-sm text-gray-500">requires attention</p>
        </div>
      </div>

      <Card className="border-gray-200/60 shadow-sm">
        <CardHeader className="bg-gradient-to-r from-transparent to-gray-50/30 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <CardTitle className="text-gray-900 font-serif">Portfolio Company Performance</CardTitle>
            <Button variant="outline" size="sm" className="text-gray-600 bg-transparent">
              <ExternalLink className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="text-left p-4 text-gray-700 font-semibold">Company</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Entry</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Investment</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Current Value</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Multiple</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Status</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Ownership</th>
                  <th className="text-left p-4 text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {portfolioCompanies.map((company, index) => (
                  <tr key={company.name} className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{company.name}</p>
                          {getTrendIcon(company.trend)}
                        </div>
                        <p className="text-sm text-gray-600">{company.sector}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-gray-900 font-medium">{company.entry}</p>
                        <p className="text-sm text-gray-500">Vintage</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-gray-900 font-semibold">{company.cost}</p>
                        <p className="text-sm text-gray-500">Initial</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-gray-900 font-semibold">{company.current}</p>
                        <p className="text-sm text-gray-500">{company.lastValuation}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-lg font-bold text-gray-900">{company.multiple}</p>
                    </td>
                    <td className="p-4">
                      <div className="space-y-2">
                        <Badge className={`${company.statusColor} text-white`}>{company.status}</Badge>
                        {company.concerns !== "None" && <p className="text-xs text-red-600">{company.concerns}</p>}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-gray-900 font-medium">{company.ownership}</p>
                        <p className="text-xs text-gray-500">{company.boardSeat ? "Board Seat" : "No Board Seat"}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
