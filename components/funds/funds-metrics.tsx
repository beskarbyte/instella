import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Target, DollarSign, BarChart3 } from "lucide-react"

const metrics = [
  {
    title: "Active Funds",
    value: "24",
    change: "+2 this quarter",
    icon: Target,
    description: "Currently active investment funds",
  },
  {
    title: "Average IRR",
    value: "19.2%",
    change: "+1.8% vs last quarter",
    icon: TrendingUp,
    description: "Weighted average across all funds",
  },
  {
    title: "Total AUM",
    value: "$3.1B",
    change: "+12% YoY",
    icon: DollarSign,
    description: "Assets under management",
  },
  {
    title: "Avg Multiple",
    value: "2.4x",
    change: "+0.3x vs target",
    icon: BarChart3,
    description: "Average money multiple",
  },
]

export function FundsMetrics() {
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
            <div className="text-sm text-green-600 mt-1">{metric.change}</div>
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-2">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
