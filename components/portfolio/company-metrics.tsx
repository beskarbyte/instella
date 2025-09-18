import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Users, Target } from "lucide-react"

interface CompanyMetricsProps {
  companyId: string
}

const metrics = [
  {
    title: "Current Valuation",
    value: "$450M",
    change: "+40% vs last round",
    icon: Target,
    description: "Series C valuation",
  },
  {
    title: "Annual Revenue",
    value: "$85M",
    change: "+65% YoY",
    icon: DollarSign,
    description: "ARR as of Q3 2024",
  },
  {
    title: "Revenue Multiple",
    value: "5.3x",
    change: "Industry: 4.2x",
    icon: TrendingUp,
    description: "Valuation/Revenue ratio",
  },
  {
    title: "Our Ownership",
    value: "18%",
    change: "$25M invested",
    icon: Users,
    description: "Fully diluted basis",
  },
]

export function CompanyMetrics({ companyId }: CompanyMetricsProps) {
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
