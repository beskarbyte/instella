import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Brain, Clock, CheckCircle } from "lucide-react"

const metrics = [
  {
    title: "Total Documents",
    value: "2,847",
    change: "+127 this month",
    icon: FileText,
    description: "Across all funds and companies",
  },
  {
    title: "AI Processed",
    value: "2,654",
    change: "93% completion rate",
    icon: Brain,
    description: "Documents analyzed by AI",
  },
  {
    title: "Pending Review",
    value: "23",
    change: "Avg 2.3 days",
    icon: Clock,
    description: "Awaiting manual review",
  },
  {
    title: "Compliance Ready",
    value: "2,631",
    change: "99.1% compliant",
    icon: CheckCircle,
    description: "Meeting regulatory standards",
  },
]

export function DocumentsMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="card-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-[rgb(var(--text-secondary))]">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold brand-text">{metric.value}</div>
            <div className="text-sm text-green-600 mt-1">{metric.change}</div>
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-2">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
