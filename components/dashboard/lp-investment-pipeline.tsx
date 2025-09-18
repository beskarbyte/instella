import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Building2, Users } from "lucide-react"

export function LPInvestmentPipeline() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl font-serif">LP Investment Pipeline & Opportunities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <h3 className="font-mono text-sm font-medium text-gray-700 border-b border-gray-200 pb-2">
            Investment Pipeline & Fund Opportunities
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">ACTIVE DUE DILIGENCE:</h4>
                <div className="space-y-1 text-sm">
                  <div>• 8 funds under review</div>
                  <div>• Total potential: $320M</div>
                  <div>• IC decisions pending: 4 funds</div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">SECONDARY MARKET ACTIVITY:</h4>
                <div className="space-y-1 text-sm">
                  <div>• 2 secondary sales considered</div>
                  <div>• Portfolio stakes available</div>
                  <div>• Liquidity timing: Q2-Q3 2025</div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">FUND COMMITMENTS STATUS:</h4>
                <div className="space-y-1 text-sm">
                  <div>• Committed YTD: $285M</div>
                  <div>• Pipeline value: $450M</div>
                  <div>• Avg commitment size: $35M</div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">FUND MANAGER RELATIONS:</h4>
                <div className="space-y-1 text-sm">
                  <div>• 18 established GP relationships</div>
                  <div>• 6 new manager relationships</div>
                  <div>• Re-up decisions: 5 funds (2025)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Search className="w-4 h-4" />
              Pipeline Review
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Building2 className="w-4 h-4" />
              Secondary Opportunities
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Users className="w-4 h-4" />
              GP Relations
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
