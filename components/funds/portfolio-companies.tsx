import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, TrendingDown } from "lucide-react"

interface PortfolioCompaniesProps {
  fundId: string
}

export function PortfolioCompanies({ fundId }: PortfolioCompaniesProps) {
  // Mock data - in real app, fetch based on fundId
  const companies = [
    {
      name: "CloudTech Solutions",
      sector: "SaaS",
      stage: "Series C",
      investment: "$15M",
      ownership: "12%",
      valuation: "$450M",
      multiple: "3.2x",
      status: "active",
      trend: "up",
      lastRound: "2023",
    },
    {
      name: "DataFlow Analytics",
      sector: "AI/ML",
      stage: "Series B",
      investment: "$12M",
      ownership: "18%",
      valuation: "$280M",
      multiple: "2.8x",
      status: "active",
      trend: "up",
      lastRound: "2023",
    },
    {
      name: "FinTech Innovations",
      sector: "FinTech",
      stage: "Series C",
      investment: "$20M",
      ownership: "15%",
      valuation: "$380M",
      multiple: "2.1x",
      status: "active",
      trend: "down",
      lastRound: "2022",
    },
    {
      name: "MedDevice Corp",
      sector: "HealthTech",
      stage: "Series B",
      investment: "$8M",
      ownership: "22%",
      valuation: "$150M",
      multiple: "1.9x",
      status: "active",
      trend: "up",
      lastRound: "2023",
    },
    {
      name: "EcoTech Systems",
      sector: "CleanTech",
      stage: "Series A",
      investment: "$5M",
      ownership: "25%",
      valuation: "$80M",
      multiple: "1.6x",
      status: "active",
      trend: "up",
      lastRound: "2024",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-50 text-green-700 border-green-200"
      case "exited":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "written-off":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Portfolio Companies</CardTitle>
            <p className="text-sm text-gray-600">{companies.length} active investments</p>
          </div>
          <Button variant="outline" size="sm" className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:border-gray-200 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium text-gray-900">{company.name}</h3>
                  <Badge className={`text-xs ${getStatusColor(company.status)}`}>{company.status}</Badge>
                  <Badge variant="outline" className="text-xs text-gray-600 border-gray-200">
                    {company.sector}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Investment</p>
                    <p className="font-medium text-gray-900">{company.investment}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Ownership</p>
                    <p className="font-medium text-gray-900">{company.ownership}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Valuation</p>
                    <p className="font-medium text-gray-900">{company.valuation}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Multiple</p>
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-gray-900">{company.multiple}</span>
                      {company.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="ml-4">
                <ExternalLink className="h-4 w-4 text-gray-400" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
