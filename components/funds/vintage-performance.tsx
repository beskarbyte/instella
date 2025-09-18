import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

export function VintagePerformance() {
  const vintageData = [
    { year: "2019", irr: "24.5%", multiple: "2.8x", status: "mature", trend: "up" },
    { year: "2020", irr: "18.2%", multiple: "2.1x", status: "developing", trend: "up" },
    { year: "2021", irr: "15.8%", multiple: "1.6x", status: "early", trend: "down" },
    { year: "2022", irr: "12.3%", multiple: "1.2x", status: "early", trend: "up" },
    { year: "2023", irr: "8.9%", multiple: "1.1x", status: "nascent", trend: "up" },
  ]

  return (
    <Card className="bg-white border-gray-200">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">Vintage Performance</CardTitle>
        <p className="text-sm text-gray-600">Performance by fund vintage year</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {vintageData.map((vintage) => (
            <div key={vintage.year} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="text-sm font-medium text-gray-900">{vintage.year}</div>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    vintage.status === "mature"
                      ? "border-green-200 text-green-700"
                      : vintage.status === "developing"
                        ? "border-blue-200 text-blue-700"
                        : "border-gray-200 text-gray-700"
                  }`}
                >
                  {vintage.status}
                </Badge>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{vintage.irr}</div>
                  <div className="text-xs text-gray-600">{vintage.multiple}</div>
                </div>
                {vintage.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
