import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUpIcon, TrendingDownIcon, DollarSignIcon, PercentIcon } from "lucide-react"

interface FundMetricsProps {
  fundId: string
}

const getFundMetrics = (fundId: string) => {
  const fundMetrics: Record<string, any> = {
    "1": {
      // Silverstone Capital V
      metrics: [
        {
          title: "Capital Called",
          value: "$0M",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Expected Distributions",
          value: "TBD",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Target Value",
          value: "$150M",
          percentage: "100%",
          change: "Target",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Pipeline Score",
          value: "82",
          percentage: "82%",
          change: "Strong",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
    "2": {
      // HealthCare Growth Partners
      metrics: [
        {
          title: "Capital Called",
          value: "$0M",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Expected Distributions",
          value: "TBD",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Target Value",
          value: "$200M",
          percentage: "100%",
          change: "Target",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Pipeline Score",
          value: "78",
          percentage: "78%",
          change: "Good",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
    "3": {
      // Climate Innovation Fund
      metrics: [
        {
          title: "Capital Called",
          value: "$0M",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Expected Distributions",
          value: "TBD",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Target Value",
          value: "$100M",
          percentage: "100%",
          change: "Target",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Pipeline Score",
          value: "88",
          percentage: "88%",
          change: "Excellent",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
    "4": {
      // AI Frontier Ventures
      metrics: [
        {
          title: "Capital Called",
          value: "$0M",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Expected Distributions",
          value: "TBD",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Target Value",
          value: "$250M",
          percentage: "100%",
          change: "Target",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Pipeline Score",
          value: "92",
          percentage: "92%",
          change: "Outstanding",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
    "5": {
      // Global Growth Partners
      metrics: [
        {
          title: "Capital Called",
          value: "$0M",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Expected Distributions",
          value: "TBD",
          percentage: "0%",
          change: "Pipeline",
          trend: "neutral",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Target Value",
          value: "$300M",
          percentage: "100%",
          change: "Target",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Pipeline Score",
          value: "90",
          percentage: "90%",
          change: "Excellent",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
    // Default for existing fund
    "techgrowth-iii": {
      metrics: [
        {
          title: "Capital Called",
          value: "$32.5M",
          percentage: "65%",
          change: "+$2.1M",
          trend: "up",
          icon: DollarSignIcon,
          color: "text-blue-600",
        },
        {
          title: "Distributions",
          value: "$8.75M",
          percentage: "17.5%",
          change: "+$1.2M",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-green-600",
        },
        {
          title: "Unrealized Value",
          value: "$28.9M",
          percentage: "58%",
          change: "+$3.4M",
          trend: "up",
          icon: PercentIcon,
          color: "text-purple-600",
        },
        {
          title: "Total Value",
          value: "$37.65M",
          percentage: "75.3%",
          change: "+$4.6M",
          trend: "up",
          icon: TrendingUpIcon,
          color: "text-emerald-600",
        },
      ],
    },
  }
  return fundMetrics[fundId] || fundMetrics["techgrowth-iii"]
}

export function FundMetrics({ fundId }: FundMetricsProps) {
  const { metrics } = getFundMetrics(fundId)

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6 font-serif">Key Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card
              key={index}
              className="border-0 shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-md transition-all duration-200"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${metric.color}`} />
                  <Badge variant="outline" className="text-xs">
                    {metric.percentage}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-600">{metric.title}</h3>
                  <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                  <div className="flex items-center gap-1 text-sm">
                    {metric.trend === "up" ? (
                      <TrendingUpIcon className="h-4 w-4 text-green-500" />
                    ) : metric.trend === "down" ? (
                      <TrendingDownIcon className="h-4 w-4 text-red-500" />
                    ) : (
                      <div className="h-4 w-4" />
                    )}
                    <span
                      className={
                        metric.trend === "up"
                          ? "text-green-600"
                          : metric.trend === "down"
                            ? "text-red-600"
                            : "text-gray-600"
                      }
                    >
                      {metric.change}
                    </span>
                    <span className="text-gray-500">{metric.trend === "neutral" ? "status" : "this quarter"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
