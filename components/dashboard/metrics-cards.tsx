import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, PieChart, BarChart3, Target } from "lucide-react"

const metrics = [
  {
    title: "Total Committed",
    value: "$2.4B",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
    description: "Total capital committed across all funds",
  },
  {
    title: "Current NAV",
    value: "$3.1B",
    change: "+8%",
    trend: "up",
    icon: PieChart,
    description: "Net Asset Value of portfolio",
  },
  {
    title: "Portfolio IRR",
    value: "18.5%",
    change: "+2.1%",
    trend: "up",
    icon: BarChart3,
    description: "Internal Rate of Return",
  },
  {
    title: "Distributions",
    value: "$890M",
    change: "+15%",
    trend: "up",
    icon: Target,
    description: "Total distributions received",
  },
]

export function MetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="card-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))]">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold brand-text">{metric.value}</div>
            <div className="flex items-center text-sm text-green-600 mt-1">
              <TrendingUp className="h-4 w-4 mr-1" />
              {metric.change}
            </div>
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-2">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
