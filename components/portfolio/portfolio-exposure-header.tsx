import { Card, CardContent } from "@/components/ui/card"

export function PortfolioExposureHeader() {
  return (
    <div className="p-4 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/60 border-gray-200/50">
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Total Exposure</div>
            <div className="text-2xl font-bold text-gray-900">$2.4B</div>
            <div className="text-xs text-green-600">+12% vs target</div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 border-gray-200/50">
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Active Entities</div>
            <div className="text-2xl font-bold text-gray-900">47</div>
            <div className="text-xs text-gray-500">Across 12 funds</div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 border-gray-200/50">
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Risk Score</div>
            <div className="text-2xl font-bold text-amber-600">Medium</div>
            <div className="text-xs text-gray-500">3 alerts pending</div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 border-gray-200/50">
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Concentration</div>
            <div className="text-2xl font-bold text-gray-900">18.5%</div>
            <div className="text-xs text-gray-500">Top 5 holdings</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
