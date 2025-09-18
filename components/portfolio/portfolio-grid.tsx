import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, ArrowRight, Building2 } from "lucide-react"

const companies = [
  {
    id: "techcorp-solutions",
    name: "TechCorp Solutions",
    sector: "Enterprise Software",
    stage: "Series C",
    fund: "TechGrowth Fund III",
    investment: "$25M",
    ownership: "18%",
    currentValuation: "$450M",
    lastValuation: "$320M",
    revenue: "$85M",
    revenueGrowth: 65,
    employees: 280,
    founded: "2019",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "dataflow-analytics",
    name: "DataFlow Analytics",
    sector: "Data & Analytics",
    stage: "Series B",
    fund: "TechGrowth Fund III",
    investment: "$15M",
    ownership: "22%",
    currentValuation: "$180M",
    lastValuation: "$120M",
    revenue: "$32M",
    revenueGrowth: 85,
    employees: 150,
    founded: "2020",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "fintech-pay",
    name: "FinTech Pay",
    sector: "Fintech",
    stage: "Series A",
    fund: "Fintech Opportunities",
    investment: "$12M",
    ownership: "25%",
    currentValuation: "$95M",
    lastValuation: "$60M",
    revenue: "$18M",
    revenueGrowth: 120,
    employees: 85,
    founded: "2021",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "health-ai",
    name: "Health AI Systems",
    sector: "Healthcare",
    stage: "Series B",
    fund: "Healthcare Ventures",
    investment: "$20M",
    ownership: "20%",
    currentValuation: "$220M",
    lastValuation: "$150M",
    revenue: "$28M",
    revenueGrowth: 95,
    employees: 120,
    founded: "2019",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "cloud-infrastructure",
    name: "Cloud Infrastructure Co",
    sector: "Enterprise Software",
    stage: "Series C",
    fund: "SaaS Growth Fund",
    investment: "$30M",
    ownership: "15%",
    currentValuation: "$680M",
    lastValuation: "$480M",
    revenue: "$125M",
    revenueGrowth: 45,
    employees: 350,
    founded: "2018",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "consumer-app",
    name: "Consumer App Inc",
    sector: "Consumer",
    stage: "Growth",
    fund: "Consumer Brands Fund",
    investment: "$45M",
    ownership: "12%",
    currentValuation: "$1.2B",
    lastValuation: "$850M",
    revenue: "$180M",
    revenueGrowth: 35,
    employees: 450,
    founded: "2017",
    status: "Active",
    logo: "/placeholder.svg?height=40&width=40",
  },
]

const sectorColors = {
  "Enterprise Software": "bg-blue-100 text-blue-800",
  "Data & Analytics": "bg-purple-100 text-purple-800",
  Fintech: "bg-green-100 text-green-800",
  Healthcare: "bg-red-100 text-red-800",
  Consumer: "bg-orange-100 text-orange-800",
  "AI/ML": "bg-indigo-100 text-indigo-800",
}

const stageColors = {
  Seed: "bg-gray-100 text-gray-800",
  "Series A": "bg-blue-100 text-blue-800",
  "Series B": "bg-purple-100 text-purple-800",
  "Series C": "bg-green-100 text-green-800",
  "Series C+": "bg-green-100 text-green-800",
  Growth: "bg-yellow-100 text-yellow-800",
  "Pre-IPO": "bg-red-100 text-red-800",
}

export function PortfolioGrid() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text font-serif">Portfolio Companies</h2>
        <div className="text-sm text-[rgb(var(--text-secondary))]">{companies.length} companies</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <Card key={company.id} className="card-shadow hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img src={company.logo || "/placeholder.svg"} alt={company.name} className="h-10 w-10 rounded-lg" />
                  <div>
                    <CardTitle className="text-lg brand-text font-serif">{company.name}</CardTitle>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">Founded {company.founded}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 mt-3">
                <Badge className={sectorColors[company.sector as keyof typeof sectorColors]}>{company.sector}</Badge>
                <Badge className={stageColors[company.stage as keyof typeof stageColors]}>{company.stage}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Current Valuation</p>
                  <p className="font-semibold brand-text">{company.currentValuation}</p>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Our Investment</p>
                  <p className="font-semibold brand-text">{company.investment}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Revenue (ARR)</p>
                  <p className="font-semibold brand-text">{company.revenue}</p>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Growth Rate</p>
                  <div className="flex items-center">
                    <p className="font-semibold brand-text">{company.revenueGrowth}%</p>
                    {company.revenueGrowth > 50 ? (
                      <TrendingUp className="h-3 w-3 text-green-600 ml-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600 ml-1" />
                    )}
                  </div>
                </div>
              </div>

              {/* Company Info */}
              <div className="flex items-center justify-between text-sm text-[rgb(var(--text-secondary))]">
                <div className="flex items-center">
                  <Building2 className="h-4 w-4 mr-1 text-gray-600" />
                  {company.employees} employees
                </div>
                <div>{company.ownership} ownership</div>
              </div>

              {/* Fund Info */}
              <div className="text-xs text-[rgb(var(--text-secondary))]">
                <span className="font-medium">Fund:</span> {company.fund}
              </div>

              {/* View Details Button */}
              <Link href={`/portfolio/${company.id}`}>
                <Button
                  variant="outline"
                  className="w-full brand-border hover:brand-primary hover:text-white bg-transparent"
                >
                  View Details
                  <ArrowRight className="h-4 w-4 ml-2 text-gray-600" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
