import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ValueCreationTracker() {
  return (
    <div className="space-y-6">
      {/* Updated header text color to dark slate */}
      <h2 className="text-2xl font-bold text-slate-800">Value Creation Analysis</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Investment Performance */}
        {/* Updated card styling to white background with gray border */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            {/* Updated title styling to use neutral colors */}
            <CardTitle className="flex items-center space-x-2 text-slate-800">
              <div className="w-5 h-5 bg-gray-500 rounded"></div>
              <span>Investment Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Entry Valuation</div>
                  <div className="text-lg font-bold text-gray-900">$50M</div>
                  <div className="text-xs text-gray-500">(2022)</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Current Valuation</div>
                  <div className="text-lg font-bold text-gray-900">$87M</div>
                  <div className="text-xs text-gray-500">(Latest)</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Multiple</div>
                  <div className="text-lg font-bold text-green-600">1.74x</div>
                  <div className="text-xs text-green-500">+74%</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <h4 className="font-medium text-gray-900 mb-3">Multiple Expansion</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Entry EV/Revenue:</span>
                  <span className="font-medium">4.2x</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current EV/Revenue:</span>
                  <span className="font-medium">8.5x</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-green-600">
                  <span>Expansion:</span>
                  <span>+4.3x</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Value Creation Sources */}
        {/* Updated card styling to white background with gray border */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            {/* Updated title styling to use neutral colors */}
            <CardTitle className="flex items-center space-x-2 text-slate-800">
              <div className="w-5 h-5 bg-gray-500 rounded"></div>
              <span>Value Creation Sources</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-orange-200">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">Multiple Expansion</span>
                    <span className="text-sm font-bold text-gray-900">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">Operational Growth</span>
                    <span className="text-sm font-bold text-gray-900">35%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "35%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-orange-200">
              <h4 className="font-medium text-gray-900 mb-3">Key Drivers</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Market expansion</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Revenue growth</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Margin improvement</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Sector re-rating</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Timeline */}
        {/* Updated card styling to white background with gray border */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            {/* Updated title styling to use neutral colors */}
            <CardTitle className="flex items-center space-x-2 text-slate-800">
              <div className="w-5 h-5 bg-gray-500 rounded"></div>
              <span>Performance Timeline</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-teal-200">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Q1 2022</div>
                    <div className="text-xs text-gray-600">Initial Investment</div>
                  </div>
                  <div className="text-sm font-bold text-gray-900">$50M</div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Q4 2022</div>
                    <div className="text-xs text-gray-600">First Mark-up</div>
                  </div>
                  <div className="text-sm font-bold text-green-600">$62M</div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Q2 2023</div>
                    <div className="text-xs text-gray-600">Series B Round</div>
                  </div>
                  <div className="text-sm font-bold text-green-600">$75M</div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Q4 2023</div>
                    <div className="text-xs text-gray-600">Current Valuation</div>
                  </div>
                  <div className="text-sm font-bold text-green-600">$87M</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
