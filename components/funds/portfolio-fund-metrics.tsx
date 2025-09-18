import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Target, PieChart } from "lucide-react"

interface PortfolioFundMetricsProps {
  fundId: string
}

export function PortfolioFundMetrics({ fundId }: PortfolioFundMetricsProps) {
  // Mock data - in real app, fetch based on fundId
  const metrics = {
    commitment: "$150M",
    called: "$127.5M",
    calledPercent: "85%",
    nav: "$180M",
    irr: "22.4%",
    multiple: "1.8x",
    distributions: "$45M",
    unrealized: "$135M",
    portfolioCompanies: 12,
    activeInvestments: 8,
    exits: 4,
    vintage: "2021",
  }

  const metricCards = [
    {
      title: "Total Commitment",
      value: metrics.commitment,
      subtitle: `Called: ${metrics.calledPercent}`,
      icon: DollarSign,
      trend: null,
    },
    {
      title: "Current NAV",
      value: metrics.nav,
      subtitle: `Multiple: ${metrics.multiple}`,
      icon: TrendingUp,
      trend: "up",
    },
    {
      title: "IRR",
      value: metrics.irr,
      subtitle: "Net to LP",
      icon: Target,
      trend: "up",
    },
    {
      title: "Portfolio Companies",
      value: metrics.portfolioCompanies.toString(),
      subtitle: `${metrics.activeInvestments} active`,
      icon: PieChart,
      trend: null,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metricCards.map((metric, index) => (
        <Card key={index} className="bg-white border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <metric.icon className="h-5 w-5 text-gray-600" />
              {metric.trend && (
                <div className={`flex items-center ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {metric.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                </div>
              )}
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              <p className="text-xs text-gray-600">{metric.title}</p>
              <p className="text-xs text-gray-500 mt-1">{metric.subtitle}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
