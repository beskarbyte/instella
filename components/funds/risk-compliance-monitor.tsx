import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react"

export function RiskComplianceMonitor() {
  return (
    <Card className="bg-white border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">Risk & Compliance Dashboard</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Compliance Status */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-900">Compliance Status:</h4>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">18</span>
              </div>
              <div className="flex items-center gap-1">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-medium">4</span>
              </div>
              <div className="flex items-center gap-1">
                <XCircle className="h-4 w-4 text-red-500" />
                <span className="text-sm font-medium">2</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Reporting:</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                On Time
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Valuations:</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                LPAC Approved
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Audits:</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Complete
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Side Letters:</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Disclosed
              </Badge>
            </div>
          </div>
        </div>

        {/* Risk Indicators */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Risk Indicators:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Strategy Drift:</span>
              <span className="text-amber-600 font-medium">2 funds flagged</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Zombie Investments:</span>
              <span className="text-amber-600 font-medium">5 identified</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Concentration Risk:</span>
              <span className="text-amber-600 font-medium">Moderate</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Team Departures:</span>
              <span className="text-red-600 font-medium">1 key person (Fund VII)</span>
            </div>
          </div>
        </div>

        {/* ESG Metrics */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-900">ESG Metrics:</h4>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Score: 7.8/10
            </Badge>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Environmental Standards:</span>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Social Impact:</span>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Governance:</span>
              <div className="flex items-center gap-1">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <span className="text-amber-600 text-xs">Needs Review</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
