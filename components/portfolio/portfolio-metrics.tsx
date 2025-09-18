import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, TrendingUp, DollarSign, Target } from "lucide-react"

const metrics = [
  {
    title: "Total Companies",
    value: "87",
    change: "+5 this quarter",
    icon: Building2,
    description: "Active portfolio companies",
  },
  {
    title: "Avg Revenue Growth",
    value: "42%",
    change: "+8% vs last year",
    icon: TrendingUp,
    description: "Year-over-year growth rate",
  },
  {
    title: "Total Portfolio Value",
    value: "$4.2B",
    change: "+18% this year",
    icon: DollarSign,
    description: "Current portfolio valuation",
  },
  {
    title: "Unicorns",
    value: "12",
    change: "+3 new this year",
    icon: Target,
    description: "Companies valued >$1B",
  },
]

export function PortfolioMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="card-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))]">{metric.title}</CardTitle>
              <div className="bg-gray-100 p-1.5 rounded-lg">
                <metric.icon className="h-4 w-4 text-gray-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold brand-text">{metric.value}</div>
            <div className="text-sm text-green-600 mt-1">{metric.change}</div>
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-2">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
