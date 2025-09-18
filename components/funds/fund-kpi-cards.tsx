import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, AlertTriangle } from "lucide-react"

export function FundKPICards() {
  const kpis = [
    {
      title: "Active Funds",
      value: "24",
      change: "+2 this quarter",
      description: "Currently active",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "Total AUM",
      value: "$3.1B",
      change: "+12% YoY",
      description: "Assets under management",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "Avg Net IRR",
      value: "19.2%",
      change: "+1.8% vs LQ",
      description: "Weighted average",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "At Risk Funds",
      value: "3",
      change: "⚠️ Requires attention",
      description: "Flags raised",
      trend: "alert",
      icon: AlertTriangle,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, index) => (
        <Card key={index} className="bg-white border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                <p
                  className={`text-sm mt-1 ${
                    kpi.trend === "up" ? "text-green-600" : kpi.trend === "alert" ? "text-amber-600" : "text-gray-500"
                  }`}
                >
                  {kpi.change}
                </p>
                <p className="text-xs text-gray-500 mt-1">{kpi.description}</p>
              </div>
              <div className="bg-gray-100 p-2 rounded-lg">
                <kpi.icon
                  className={`h-5 w-5 ${
                    kpi.trend === "up" ? "text-green-600" : kpi.trend === "alert" ? "text-amber-600" : "text-gray-600"
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
