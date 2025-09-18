import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, ArrowRight, Building2 } from "lucide-react"
import Link from "next/link"

interface FundPortfolioProps {
  fundId: string
}

const portfolioCompanies = [
  {
    id: "techcorp",
    name: "TechCorp Solutions",
    sector: "Enterprise Software",
    stage: "Series C",
    investment: "$25M",
    ownership: "18%",
    valuation: "$45M",
    multiple: 1.8,
    status: "Active",
    logo: "TC",
  },
  {
    id: "dataflow",
    name: "DataFlow Analytics",
    sector: "Data & Analytics",
    stage: "Series B",
    investment: "$15M",
    ownership: "22%",
    valuation: "$38M",
    multiple: 2.5,
    status: "Active",
    logo: "DF",
  },
  {
    id: "cloudtech",
    name: "CloudTech Infrastructure",
    sector: "Cloud Services",
    stage: "Series C",
    investment: "$30M",
    ownership: "15%",
    valuation: "$85M",
    multiple: 2.8,
    status: "Active",
    logo: "CT",
  },
  {
    id: "aiventures",
    name: "AI Ventures",
    sector: "Artificial Intelligence",
    stage: "Series A",
    investment: "$12M",
    ownership: "25%",
    valuation: "$18M",
    multiple: 1.5,
    status: "Active",
    logo: "AI",
  },
]

const sectorColors = {
  "Enterprise Software": "bg-blue-100 text-blue-800",
  "Data & Analytics": "bg-purple-100 text-purple-800",
  "Cloud Services": "bg-green-100 text-green-800",
  "Artificial Intelligence": "bg-orange-100 text-orange-800",
}

export function FundPortfolio({ fundId }: FundPortfolioProps) {
  const totalValue = portfolioCompanies.reduce((sum, company) => {
    return sum + Number.parseFloat(company.valuation.replace("$", "").replace("M", ""))
  }, 0)

  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif text-xl flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Portfolio Companies
            </CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              {portfolioCompanies.length} active investments • ${totalValue}M total value
            </p>
          </div>
          <Link href="/portfolio">
            <Button variant="outline" className="brand-border bg-white/80 backdrop-blur-sm hover:bg-white">
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {portfolioCompanies.map((company) => (
            <div
              key={company.id}
              className="group hover:bg-gray-50/80 transition-colors duration-200 p-4 rounded-xl border border-gray-100/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Company Logo */}
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {company.logo}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-semibold brand-text text-lg group-hover:text-blue-600 transition-colors">
                        {company.name}
                      </h4>
                      <Badge className={sectorColors[company.sector as keyof typeof sectorColors]}>
                        {company.sector}
                      </Badge>
                    </div>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">{company.stage}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-right">
                  <div>
                    <p className="text-xs text-[rgb(var(--text-secondary))] font-medium">Investment</p>
                    <p className="font-semibold brand-text">{company.investment}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--text-secondary))] font-medium">Ownership</p>
                    <p className="font-semibold brand-text">{company.ownership}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--text-secondary))] font-medium">Valuation</p>
                    <p className="font-semibold brand-text">{company.valuation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--text-secondary))] font-medium">Multiple</p>
                    <div className="flex items-center justify-end">
                      <p className="font-semibold brand-text">{company.multiple}x</p>
                      {company.multiple > 2 ? (
                        <TrendingUp className="h-3 w-3 text-green-600 ml-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600 ml-1" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
