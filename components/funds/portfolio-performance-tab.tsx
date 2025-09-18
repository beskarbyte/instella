import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface PortfolioPerformanceTabProps {
  fundId: string
}

export function PortfolioPerformanceTab({ fundId }: PortfolioPerformanceTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Key Performance Metrics */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Key Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#35344B] font-semibold mb-3">Current Performance:</h4>
              <div className="space-y-2 text-[#595757]">
                <div className="flex justify-between">
                  <span>Net IRR:</span>
                  <span className="font-medium text-[#059669]">21.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>TVPI:</span>
                  <span className="font-medium">2.8x</span>
                </div>
                <div className="flex justify-between">
                  <span>DPI:</span>
                  <span className="font-medium">1.4x</span>
                </div>
                <div className="flex justify-between">
                  <span>RVPI:</span>
                  <span className="font-medium">1.4x</span>
                </div>
                <div className="flex justify-between">
                  <span>Cash-on-Cash:</span>
                  <span className="font-medium">18.5%</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[#35344B] font-semibold mb-3">Portfolio Status:</h4>
              <div className="space-y-2 text-[#595757]">
                <div className="flex justify-between">
                  <span>Total Investments:</span>
                  <span className="font-medium">18</span>
                </div>
                <div className="flex justify-between">
                  <span>Remaining:</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span>Average Age:</span>
                  <span className="font-medium">3.2 years</span>
                </div>
                <div className="flex justify-between">
                  <span>Exits Completed:</span>
                  <span className="font-medium text-[#059669]">6</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#DCDDD]">
            <div>
              <h4 className="text-[#35344B] font-semibold mb-3">Value Creation Bridge:</h4>
              <div className="space-y-2 text-[#595757]">
                <div className="flex justify-between">
                  <span>Operational:</span>
                  <span className="font-medium">65%</span>
                </div>
                <div className="flex justify-between">
                  <span>Multiple Expansion:</span>
                  <span className="font-medium">35%</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[#35344B] font-semibold mb-3">Risk Metrics:</h4>
              <div className="space-y-2 text-[#595757]">
                <div className="flex justify-between">
                  <span>Sharpe Ratio:</span>
                  <span className="font-medium">1.8</span>
                </div>
                <div className="flex justify-between">
                  <span>Volatility:</span>
                  <span className="font-medium">12.3%</span>
                </div>
                <div className="flex justify-between">
                  <span>Beta:</span>
                  <span className="font-medium">0.85</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Chart Placeholder */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Performance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-[#f8fafc] border border-[#DCDDD] rounded-lg flex items-center justify-center">
            <span className="text-[#898989]">Performance Chart (NAV Growth)</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
