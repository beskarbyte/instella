import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PerformanceOverview() {
  return (
    <Card className="bg-white border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">Portfolio Performance Tracking</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Performance Metrics */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Performance Metrics:</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">TVPI (Total Value/Paid-In):</span>
              <span className="font-medium text-gray-900">2.4x</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">DPI (Distributions/Paid-In):</span>
              <span className="font-medium text-gray-900">1.2x</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">RVPI (Residual Value/Paid-In):</span>
              <span className="font-medium text-gray-900">1.2x</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cash-on-Cash Return:</span>
              <span className="font-medium text-gray-900">15.8%</span>
            </div>
            <div className="flex justify-between col-span-2">
              <span className="text-gray-600">Public Market Equivalent:</span>
              <span className="font-medium text-gray-900">1.4x</span>
            </div>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200">
          <span className="text-gray-500 text-sm">IRR & NAV Multiple Trend (5 years)</span>
        </div>

        {/* Fee & Carry Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Fee & Carry Breakdown:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Fees Collected:</span>
              <span className="font-medium text-gray-900">$45M</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Realized Carry:</span>
              <span className="font-medium text-gray-900">$12M</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Unrealized Carry:</span>
              <span className="font-medium text-gray-900">$28M</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
