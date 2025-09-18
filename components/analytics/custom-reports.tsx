import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Calendar, Clock } from "lucide-react"

const reports = [
  {
    id: 1,
    name: "Quarterly Performance Report",
    description: "Comprehensive Q3 2024 portfolio performance analysis",
    type: "Performance",
    schedule: "Quarterly",
    lastGenerated: "2024-10-15",
    status: "Ready",
  },
  {
    id: 2,
    name: "Risk Assessment Report",
    description: "Portfolio risk analysis and stress testing results",
    type: "Risk",
    schedule: "Monthly",
    lastGenerated: "2024-10-01",
    status: "Ready",
  },
  {
    id: 3,
    name: "ESG Impact Report",
    description: "Environmental, social, and governance impact metrics",
    type: "ESG",
    schedule: "Semi-Annual",
    lastGenerated: "2024-09-30",
    status: "Generating",
  },
  {
    id: 4,
    name: "LP Communication Pack",
    description: "Limited partner update with key metrics and insights",
    type: "Communication",
    schedule: "Quarterly",
    lastGenerated: "2024-10-10",
    status: "Ready",
  },
]

const statusColors = {
  Ready: "bg-green-100 text-green-800",
  Generating: "bg-yellow-100 text-yellow-800",
  Scheduled: "bg-blue-100 text-blue-800",
}

const typeColors = {
  Performance: "bg-blue-100 text-blue-800",
  Risk: "bg-red-100 text-red-800",
  ESG: "bg-green-100 text-green-800",
  Communication: "bg-purple-100 text-purple-800",
}

export function CustomReports() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif">Custom Reports</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))]">Automated report generation and scheduling</p>
          </div>
          <Button className="brand-primary text-white">
            <FileText className="h-4 w-4 mr-2" />
            New Report
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {reports.map((report) => (
          <div key={report.id} className="flex items-center justify-between p-3 surface-bg rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="brand-primary p-2 rounded-lg">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <div>
                <h4 className="font-medium brand-text">{report.name}</h4>
                <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{report.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge className={typeColors[report.type as keyof typeof typeColors]}>{report.type}</Badge>
                  <div className="flex items-center space-x-1 text-xs text-[rgb(var(--text-secondary))]">
                    <Calendar className="h-3 w-3" />
                    <span>{report.schedule}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-[rgb(var(--text-secondary))]">
                    <Clock className="h-3 w-3" />
                    <span>Last: {report.lastGenerated}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Badge className={statusColors[report.status as keyof typeof statusColors]}>{report.status}</Badge>
              {report.status === "Ready" && (
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        ))}

        {/* Report Templates */}
        <div className="mt-6 p-4 border border-[rgb(var(--border))] rounded-lg">
          <h4 className="font-medium brand-text mb-2">Available Templates</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center space-x-2">
              <FileText className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
              <span>Due Diligence Summary</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
              <span>Investment Committee Memo</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
              <span>Portfolio Company Update</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
              <span>Market Analysis Report</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
