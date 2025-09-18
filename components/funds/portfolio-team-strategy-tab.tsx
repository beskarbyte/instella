import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface PortfolioTeamStrategyTabProps {
  fundId: string
}

export function PortfolioTeamStrategyTab({ fundId }: PortfolioTeamStrategyTabProps) {
  return (
    <div className="space-y-6">
      {/* Team Strategy & Manager Performance Monitoring */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Team Strategy & Manager Performance Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Management Team Continuity</h4>
              <div className="space-y-3">
                <div className="p-3 bg-[#F9FAFB] rounded-lg">
                  <p className="text-sm font-medium text-[#35344B]">@ Entry (2020):</p>
                  <ul className="text-sm text-[#595757] mt-1 space-y-1">
                    <li>• 4 Key Persons identified</li>
                    <li>• Team tenure: 6.5 years avg</li>
                    <li>• Investment strategy: B2B SaaS</li>
                  </ul>
                </div>
                <div className="p-3 bg-[#059669]/10 rounded-lg">
                  <p className="text-sm font-medium text-[#35344B]">Current Status (2024):</p>
                  <ul className="text-sm text-[#595757] mt-1 space-y-1">
                    <li className="flex items-center">
                      <Badge className="bg-[#059669] text-white mr-2">✓</Badge> All 4 Key Persons active
                    </li>
                    <li className="flex items-center">
                      <Badge className="bg-[#059669] text-white mr-2">✓</Badge> No departures in key roles
                    </li>
                    <li className="flex items-center">
                      <Badge className="bg-[#059669] text-white mr-2">✓</Badge> Team tenure: 10.5 years avg
                    </li>
                    <li className="flex items-center">
                      <Badge className="bg-[#D97706] text-white mr-2">⚠</Badge> Strategy expansion to EU
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Style Drift Monitoring</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Investment Philosophy:</span>
                  <Badge className="bg-[#059669] text-white">✓ Unchanged</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Target Market:</span>
                  <Badge className="bg-[#059669] text-white">✓ Consistent</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Geographic Expansion:</span>
                  <Badge className="bg-[#D97706] text-white">⚠ Beyond scope</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Sector Focus:</span>
                  <Badge className="bg-[#059669] text-white">✓ 89% within mandate</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Deal Size:</span>
                  <Badge className="bg-[#059669] text-white">✓ Within parameters</Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Critical Alert */}
          <div className="mt-6 p-4 bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-[#D97706]" />
              <p className="font-medium text-[#D97706]">
                ALERT: Geographic expansion requires LPAC review and LP consent
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Communication & Value Creation Assessment */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Communication & Value Creation Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Communication Quality</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Frequency:</span>
                  <Badge className="bg-[#059669] text-white">Monthly ✓</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Response Time:</span>
                  <Badge className="bg-[#059669] text-white">&lt;18hrs ✓</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Quality Score:</span>
                  <span className="font-medium text-[#059669]">9.2/10 ✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Transparency:</span>
                  <Badge className="bg-[#059669] text-white">High ✓</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Value Creation Assessment</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Portfolio EBITDA Growth:</span>
                  <span className="font-medium text-[#059669]">+156%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Operational Improvements:</span>
                  <span className="font-medium text-[#059669]">78% companies</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Multiple Expansion:</span>
                  <span className="font-medium text-[#35344B]">35% of returns</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Competitive Advantages:</span>
                  <Badge className="bg-[#059669] text-white">Maintained</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* GP Commitment & Succession Planning */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">GP Commitment & Succession Planning</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">GP Commitment Monitoring</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Original Commitment:</span>
                  <span className="font-medium text-[#35344B]">$25M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Current Commitment:</span>
                  <Badge className="bg-[#059669] text-white">$25M ✓</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Financing Method:</span>
                  <Badge className="bg-[#059669] text-white">Personal funds ✓</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Alignment Score:</span>
                  <span className="font-medium text-[#059669]">Strong</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-[#35344B]">Succession Planning</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#595757]">Next generation:</span>
                  <Badge className="bg-[#059669] text-white">✓ Identified</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Knowledge transfer:</span>
                  <Badge className="bg-[#059669] text-white">✓ Active</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#595757]">Leadership development:</span>
                  <Badge className="bg-[#059669] text-white">✓ Ongoing</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors Monitoring */}
      <Card className="border-[#B5B5B6]">
        <CardHeader>
          <CardTitle className="text-[#35344B]">Risk Factors Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">Health</p>
              <p className="text-xs text-[#595757]">No issues disclosed</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">Financial</p>
              <p className="text-xs text-[#595757]">Stable</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">Litigation</p>
              <p className="text-xs text-[#595757]">None active</p>
            </div>
            <div className="text-center p-3 bg-[#059669]/10 rounded-lg">
              <div className="w-3 h-3 bg-[#059669] rounded-full mx-auto mb-2"></div>
              <p className="text-sm font-medium text-[#35344B]">Non-competes</p>
              <p className="text-xs text-[#595757]">Current</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
