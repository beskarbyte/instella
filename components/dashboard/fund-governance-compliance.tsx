import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Shield, FileCheck } from "lucide-react"

export function FundGovernanceCompliance() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl font-serif">Fund Governance & Compliance Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <h3 className="font-mono text-sm font-medium text-gray-700 border-b border-gray-200 pb-2">
            Governance & Compliance Status
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">FUND GOVERNANCE ACTIVITY:</h4>
                <div className="space-y-1 text-sm">
                  <div>• LPAC Meetings: 12 scheduled</div>
                  <div>• GP Communications: 96% on-time</div>
                  <div>• Side Letter Reviews: 3 pending</div>
                  <div>• Conflicts Disclosed: 4 items</div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">COMPLIANCE & REPORTING:</h4>
                <div className="space-y-1 text-sm">
                  <div>• Fund Reports: 22/24 received Q4</div>
                  <div>• Audit Status: 20/24 funds complete</div>
                  <div>• ESG Reporting: 18/24 funds current</div>
                  <div>• Tax Reporting: K-1s pending</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Calendar className="w-4 h-4" />
              LPAC Calendar
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Shield className="w-4 h-4" />
              Compliance Dashboard
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <FileCheck className="w-4 h-4" />
              Fund Documents
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
