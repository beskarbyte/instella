import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ExposureMetrics() {
  const exposureData = [
    {
      category: "Geographic",
      breakdown: [
        { region: "North America", percentage: 65, amount: "$1.56B" },
        { region: "Europe", percentage: 25, amount: "$600M" },
        { region: "Asia Pacific", percentage: 10, amount: "$240M" },
      ],
    },
    {
      category: "Sector",
      breakdown: [
        { region: "Technology", percentage: 45, amount: "$1.08B" },
        { region: "Healthcare", percentage: 30, amount: "$720M" },
        { region: "Financial Services", percentage: 15, amount: "$360M" },
        { region: "Consumer", percentage: 10, amount: "$240M" },
      ],
    },
    {
      category: "Stage",
      breakdown: [
        { region: "Growth", percentage: 55, amount: "$1.32B" },
        { region: "Late Stage", percentage: 30, amount: "$720M" },
        { region: "Early Stage", percentage: 15, amount: "$360M" },
      ],
    },
  ]

  return (
    <Card className="bg-white/40 border border-dotted border-gray-300/50 hover:border-amber-200/70 transition-colors duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">Exposure Breakdown</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {exposureData.map((category) => (
          <div key={category.category}>
            <h4 className="font-medium text-gray-900 mb-3">{category.category} Exposure</h4>
            <div className="space-y-2">
              {category.breakdown.map((item) => (
                <div key={item.region} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-gray-700">{item.region}</div>
                    <Badge variant="secondary" className="text-xs">
                      {item.percentage}%
                    </Badge>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{item.amount}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
