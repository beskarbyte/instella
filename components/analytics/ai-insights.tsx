import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, TrendingUp, AlertCircle, Lightbulb, ArrowRight } from "lucide-react"

const insights = [
  {
    id: 1,
    type: "Opportunity",
    title: "Sector Rotation Signal",
    description: "AI models predict 15% outperformance in cybersecurity sector over next 12 months",
    confidence: 87,
    impact: "High",
    action: "Consider increasing cybersecurity allocation",
    icon: TrendingUp,
  },
  {
    id: 2,
    type: "Risk",
    title: "Concentration Alert",
    description: "Portfolio concentration in top 3 investments has increased to 38%",
    confidence: 95,
    impact: "Medium",
    action: "Evaluate diversification opportunities",
    icon: AlertCircle,
  },
  {
    id: 3,
    type: "Performance",
    title: "Outperformance Driver",
    description: "Early-stage AI investments driving 12% portfolio alpha generation",
    confidence: 92,
    impact: "High",
    action: "Maintain AI investment thesis",
    icon: Lightbulb,
  },
]

const typeColors = {
  Opportunity: "bg-green-100 text-green-800",
  Risk: "bg-red-100 text-red-800",
  Performance: "bg-blue-100 text-blue-800",
}

const impactColors = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-green-100 text-green-800",
}

export function AIInsights() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-gray-600" />
          <CardTitle className="brand-text font-serif">AI-Powered Insights</CardTitle>
        </div>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Machine learning insights and recommendations</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div key={insight.id} className="p-4 surface-bg rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <insight.icon className="h-4 w-4 text-gray-600" />
                <h4 className="font-medium brand-text">{insight.title}</h4>
              </div>
              <div className="flex space-x-2">
                <Badge className={typeColors[insight.type as keyof typeof typeColors]}>{insight.type}</Badge>
                <Badge className={impactColors[insight.impact as keyof typeof impactColors]}>{insight.impact}</Badge>
              </div>
            </div>

            <p className="text-sm text-[rgb(var(--text-secondary))] mb-3">{insight.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Confidence</p>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="brand-primary h-2 rounded-full" style={{ width: `${insight.confidence}%` }}></div>
                    </div>
                    <span className="text-xs font-medium brand-text">{insight.confidence}%</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="brand-border bg-transparent">
                {insight.action}
                <ArrowRight className="h-3 w-3 ml-1 text-gray-600" />
              </Button>
            </div>
          </div>
        ))}

        {/* AI Model Performance */}
        <div className="mt-6 p-4 border border-[rgb(var(--border))] rounded-lg">
          <h4 className="font-medium brand-text mb-2">AI Model Performance</h4>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-[rgb(var(--text-secondary))]">Prediction Accuracy</p>
              <p className="font-medium brand-text">89.2%</p>
            </div>
            <div>
              <p className="text-[rgb(var(--text-secondary))]">Alpha Generation</p>
              <p className="font-medium brand-text">+3.4%</p>
            </div>
            <div>
              <p className="text-[rgb(var(--text-secondary))]">Risk Reduction</p>
              <p className="font-medium brand-text">-12%</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
