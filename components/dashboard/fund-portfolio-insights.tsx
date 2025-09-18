import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Users,
  Globe,
} from "lucide-react"

interface AllocationData {
  assetClass: string
  current: number
  target: number
  variance: number
  status: "over" | "under" | "on-target"
}

interface PerformanceData {
  type: "top" | "under" | "j-curve"
  name: string
  value: number
  metric: string
}

interface CapitalData {
  label: string
  amount: number
  trend?: number
}

export function FundPortfolioInsights() {
  const allocationData: AllocationData[] = [
    { assetClass: "Private Equity", current: 38, target: 35, variance: 3, status: "over" },
    { assetClass: "Venture Capital", current: 12, target: 15, variance: -3, status: "under" },
    { assetClass: "Real Estate", current: 22, target: 20, variance: 2, status: "over" },
    { assetClass: "Infrastructure", current: 13, target: 15, variance: -2, status: "under" },
  ]

  const performanceData: PerformanceData[] = [
    { type: "top", name: "TechVentures Fund IV", value: 21.2, metric: "IRR" },
    { type: "top", name: "HealthGrowth", value: 19.8, metric: "IRR" },
    { type: "under", name: "Global Infrastructure Fund", value: 8.1, metric: "IRR" },
  ]

  const capitalData: CapitalData[] = [
    { label: "Unfunded Commitments", amount: 680, trend: 0 },
    { label: "Expected Capital Calls (6mo)", amount: 180, trend: 5 },
    { label: "Expected Distributions (6mo)", amount: 245, trend: 15 },
    { label: "Available for New Commitments", amount: 450, trend: -8 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "over":
        return "status-warning"
      case "under":
        return "status-error"
      default:
        return "status-success"
    }
  }

  const getVarianceIcon = (variance: number) => {
    if (variance > 0) return <TrendingUp className="w-4 h-4 text-amber-600" />
    if (variance < 0) return <TrendingDown className="w-4 h-4 text-red-600" />
    return <CheckCircle className="w-4 h-4 text-emerald-600" />
  }

  return (
    <Card className="w-full bg-gradient-to-br from-emerald-50/30 to-white shadow-lg border-emerald-200/40">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold text-emerald-900 flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            Fund Portfolio Insights
          </CardTitle>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
            Live Data
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-semibold text-gray-900">Allocation Variances from Policy</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allocationData.map((item, index) => (
              <div key={index} className="metric-card interactive-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{item.assetClass}</span>
                  <div className="flex items-center gap-2">
                    {getVarianceIcon(item.variance)}
                    <Badge className={getStatusColor(item.status)}>
                      {item.variance > 0 ? "+" : ""}
                      {item.variance}pp
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Current: {item.current}%</span>
                    <span>Target: {item.target}%</span>
                  </div>
                  <Progress value={(item.current / Math.max(item.current, item.target)) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-gray-900">Fund Performance & Status</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="metric-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="font-medium text-emerald-800">Top Performers</span>
              </div>
              {performanceData
                .filter((p) => p.type === "top")
                .map((fund, idx) => (
                  <div key={idx} className="data-point flex justify-between items-center">
                    <span className="text-sm font-medium">{fund.name}</span>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                      {fund.value}% {fund.metric}
                    </Badge>
                  </div>
                ))}
            </div>

            <div className="metric-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-medium text-red-800">Underperformers</span>
              </div>
              {performanceData
                .filter((p) => p.type === "under")
                .map((fund, idx) => (
                  <div key={idx} className="data-point flex justify-between items-center">
                    <span className="text-sm font-medium">{fund.name}</span>
                    <Badge variant="destructive">
                      {fund.value}% {fund.metric}
                    </Badge>
                  </div>
                ))}
            </div>

            <div className="metric-card">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800">J-Curve Status</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Funds</span>
                  <Badge className="status-info">6 funds</Badge>
                </div>
                <div className="text-xs text-gray-600">2023-2024 vintage</div>
              </div>
            </div>
          </div>

          <div className="metric-card bg-gradient-to-r from-emerald-50 to-green-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <span className="font-medium">Distribution Activity</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-900">$890M</div>
                <div className="text-sm text-emerald-600">YTD (+15% vs 2023)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Capital Activity & Commitments</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {capitalData.map((item, index) => (
              <div key={index} className="metric-card text-center">
                <div className="text-2xl font-bold text-gray-900 mb-1">${item.amount}M</div>
                <div className="text-sm text-gray-600 mb-2">{item.label}</div>
                {item.trend !== 0 && (
                  <div
                    className={`flex items-center justify-center gap-1 text-xs ${
                      item.trend > 0 ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    {item.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(item.trend)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Portfolio Diversification</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-sm">Vintage Spread</span>
              </div>
              <div className="text-lg font-bold">2018-2024</div>
              <div className="text-xs text-gray-600">Balanced across cycles</div>
            </div>

            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-sm">Manager Concentration</span>
              </div>
              <div className="text-lg font-bold">8.5%</div>
              <div className="text-xs text-gray-600">Largest GP exposure</div>
            </div>

            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-sm">Geographic Focus</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>North America</span>
                  <span className="font-medium">68%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Europe</span>
                  <span className="font-medium">22%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Asia</span>
                  <span className="font-medium">10%</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-sm">Average Fund Size</span>
              </div>
              <div className="text-lg font-bold">$285M</div>
              <div className="text-xs text-gray-600">Portfolio average</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
          <Button
            variant="default"
            size="sm"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
            aria-label="View detailed fund performance analysis"
          >
            <BarChart3 className="w-4 h-4" />
            Performance Analysis
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 border-emerald-200 hover:bg-emerald-50 bg-transparent"
            aria-label="Review allocation strategy"
          >
            <TrendingUp className="w-4 h-4" />
            Allocation Review
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 border-emerald-200 hover:bg-emerald-50 bg-transparent"
            aria-label="Access fund reports and documents"
          >
            <FileText className="w-4 h-4" />
            Fund Reports
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
