import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface PortfolioComplianceTabProps {
  fundId: string
}

export function PortfolioComplianceTab({ fundId }: PortfolioComplianceTabProps) {
  return (
    <div className="space-y-6">
      {/* LPA Terms Adherence */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">LPA Terms Adherence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Investment Compliance</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Investment Restrictions:</span>
                  <Badge className="bg-[#059669] text-white">✓ Compliant</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Concentration Limits:</span>
                  <Badge className="bg-[#059669] text-white">✓ Within bounds</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Geographic Limits:</span>
                  <Badge className="bg-[#D97706] text-white">⚠ 89% NA (watch)</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Leverage Policy:</span>
                  <Badge className="bg-[#059669] text-white">✓ 2.1x avg</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Diversification:</span>
                  <Badge className="bg-[#059669] text-white">✓ Appropriate</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Side Letter Monitoring</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Total Side Letters:</span>
                  <span className="font-medium text-[#35344B]">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">New Side Letters Q4:</span>
                  <span className="font-medium text-[#35344B]">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Material Terms:</span>
                  <Badge className="bg-[#059669] text-white">None undisclosed</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">MFN Provisions:</span>
                  <Badge className="bg-[#059669] text-white">Standard</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Last Disclosure:</span>
                  <span className="font-medium text-[#35344B]">Q3 2024</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Valuation & Audit Compliance */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Valuation & Audit Compliance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Valuation Process</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Independent Valuations:</span>
                  <Badge className="bg-[#059669] text-white">✓ Annual</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">LPAC Valuation Review:</span>
                  <Badge className="bg-[#059669] text-white">✓ Quarterly</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Carry Audit:</span>
                  <Badge className="bg-[#059669] text-white">✓ Verified</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">External Audit:</span>
                  <Badge className="bg-[#059669] text-white">✓ Clean opinion</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Valuation Policy:</span>
                  <Badge className="bg-[#059669] text-white">✓ Industry standard</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">ESG Integration Monitoring</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">ESG Policy:</span>
                  <Badge className="bg-[#059669] text-white">✓ Implemented 2023</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Material ESG Risks:</span>
                  <Badge className="bg-[#059669] text-white">✓ Identified</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">ESG Integration:</span>
                  <Badge className="bg-[#059669] text-white">Deal docs</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Sustainability Metrics:</span>
                  <Badge className="bg-[#059669] text-white">Tracked</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">ESG Reporting:</span>
                  <Badge className="bg-[#D97706] text-white">⚠ Needs enhancement</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regulatory Compliance */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Regulatory Compliance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">SEC Registration</p>
              <p className="text-xs text-[#595757]">Current</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">State Filings</p>
              <p className="text-xs text-[#595757]">Up to date</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">ERISA Compliance</p>
              <p className="text-xs text-[#595757]">Verified</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">AML Procedures</p>
              <p className="text-xs text-[#595757]">Active</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Items & Alerts */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Action Required & Monitoring Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#DC2626]">IMMEDIATE ACTION REQUIRED</h4>
              <div className="space-y-2">
                <div className="p-3 bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg">
                  <p className="font-medium text-[#DC2626]">🔴 LPAC Vote: Geographic expansion</p>
                  <p className="text-sm text-[#595757]">Deadline: Dec 15, 2024</p>
                </div>
                <div className="p-3 bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg">
                  <p className="font-medium text-[#DC2626]">🔴 Zombie Review: AI Diagnostics</p>
                  <p className="text-sm text-[#595757]">LPAC Discussion: Jan 18, 2025</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#D97706]">WATCH LIST ITEMS</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#D97706] rounded-full"></div>
                  <span className="text-[#595757]">Style drift monitoring: EU expansion</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#D97706] rounded-full"></div>
                  <span className="text-[#595757]">Team departure risk assessment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#D97706] rounded-full"></div>
                  <span className="text-[#595757]">Market cycle positioning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#D97706] rounded-full"></div>
                  <span className="text-[#595757]">Concentration risk management</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button className="bg-[#DC2626] text-white hover:bg-[#DC2626]/90">Schedule Review</Button>
        <Button className="bg-[#D97706] text-white hover:bg-[#D97706]/90">Escalate Issue</Button>
        <Button variant="outline" className="border-[#B5B5B6] text-[#35344B] bg-transparent">
          Generate Report
        </Button>
        <Button variant="outline" className="border-[#B5B5B6] text-[#35344B] bg-transparent">
          Contact GP
        </Button>
      </div>
    </div>
  )
}
