import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface PortfolioOperationsTabProps {
  fundId: string
}

export function PortfolioOperationsTab({ fundId }: PortfolioOperationsTabProps) {
  return (
    <div className="space-y-6">
      {/* Operations Performance vs Entry Expectations */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Operations Performance vs Entry Expectations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Operational Process Health</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Monthly reporting:</span>
                  <Badge className="bg-[#059669] text-white">✓ 96% on-time</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Quarterly valuations:</span>
                  <Badge className="bg-[#059669] text-white">✓ LPAC approved</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Annual audits:</span>
                  <Badge className="bg-[#059669] text-white">✓ Clean opinions</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Administrator:</span>
                  <Badge className="bg-[#059669] text-white">✓ SS&C (Tier 1)</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Cash Management & Flow</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Total Committed:</span>
                  <span className="font-medium text-[#35344B]">$50M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Capital Called:</span>
                  <span className="font-medium text-[#35344B]">$42M (84%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Distributions:</span>
                  <span className="font-medium text-[#059669]">$28M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Outstanding:</span>
                  <span className="font-medium text-[#35344B]">$14M</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#059669]/10 rounded-lg">
            <p className="text-sm font-medium text-[#059669]">
              vs Entry Benchmark: ✓ EXCEEDING OPERATIONAL EXPECTATIONS
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Operational Risk & Process Monitoring */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Operational Risk & Process Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Process Efficiency Metrics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">LP Inquiries:</span>
                  <Badge className="bg-[#059669] text-white">&lt;18hrs avg</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Document Requests:</span>
                  <Badge className="bg-[#059669] text-white">&lt;24hrs</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Overall Efficiency:</span>
                  <span className="font-medium text-[#059669]">9.1/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">LP Satisfaction:</span>
                  <span className="font-medium text-[#059669]">9.4/10</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">System Reliability</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Platform Uptime:</span>
                  <span className="font-medium text-[#059669]">99.8%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Data Backup:</span>
                  <Badge className="bg-[#059669] text-white">Daily</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Disaster Recovery:</span>
                  <Badge className="bg-[#059669] text-white">Tested</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Cybersecurity:</span>
                  <Badge className="bg-[#059669] text-white">Regular audits</Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-[#35344B] mb-3">Operational Risk Factors</h4>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#059669] rounded-full"></div>
                <span className="text-sm text-[#595757]">Key Person Risk: Mitigated</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#059669] rounded-full"></div>
                <span className="text-sm text-[#595757]">System Risk: Redundant</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#D97706] rounded-full"></div>
                <span className="text-sm text-[#595757]">Cyber Risk: Ongoing vigilance</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#059669] rounded-full"></div>
                <span className="text-sm text-[#595757]">Vendor Risk: Diversified</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Operations Analysis */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Portfolio Operations Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Value Creation Operations</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Revenue Growth:</span>
                  <span className="font-medium text-[#059669]">+45% avg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">EBITDA Margin:</span>
                  <span className="font-medium text-[#059669]">+8pp improvement</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Working Capital:</span>
                  <span className="font-medium text-[#059669]">-$2.1M improvement</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Tech Stack Upgrades:</span>
                  <span className="font-medium text-[#35344B]">15/18 companies</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Exit Preparation Status</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-[#059669]/10 rounded-lg">
                  <p className="font-medium text-[#35344B]">HealthTech Solutions</p>
                  <p className="text-[#595757]">Ready for Exit: Q2 2025</p>
                </div>
                <div className="p-3 bg-[#059669]/10 rounded-lg">
                  <p className="font-medium text-[#35344B]">CloudSoft Systems</p>
                  <p className="text-[#595757]">Ready for Exit: Q4 2024</p>
                </div>
                <div className="p-3 bg-[#D97706]/10 rounded-lg">
                  <p className="font-medium text-[#35344B]">AI Diagnostics</p>
                  <p className="text-[#DC2626]">Restructuring required</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button className="bg-[#35344B] text-white hover:bg-[#35344B]/90">Generate Operations Report</Button>
        <Button variant="outline" className="border-[#B5B5B6] text-[#35344B] bg-transparent">
          Schedule LP Ops Call
        </Button>
        <Button variant="outline" className="border-[#B5B5B6] text-[#35344B] bg-transparent">
          Process Review
        </Button>
      </div>
    </div>
  )
}
