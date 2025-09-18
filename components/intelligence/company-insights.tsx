"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Brain } from "lucide-react"

const companyInsights = [
  {
    company: "TechCorp Alpha",
    sector: "SaaS",
    aiScore: 92,
    insights: {
      growth: { score: 95, trend: "Strong ARR growth trajectory maintained" },
      execution: { score: 88, trend: "Management executing well against plan" },
      market: { score: 90, trend: "Market position strengthening" },
      risk: { score: 85, trend: "Low risk profile maintained" },
    },
    keyMetrics: ["ARR: $12M (+120% YoY)", "NPS: 72", "Churn: 2.1%"],
    lastUpdate: "2 days ago",
  },
  {
    company: "HealthTech Beta",
    sector: "Digital Health",
    aiScore: 88,
    insights: {
      growth: { score: 85, trend: "Patient engagement metrics improving" },
      execution: { score: 90, trend: "Clinical milestones achieved on time" },
      market: { score: 82, trend: "Regulatory approval progress" },
      risk: { score: 88, trend: "Minimal regulatory risk" },
    },
    keyMetrics: ["Patients: 45K (+78% YoY)", "Engagement: 78%", "Outcomes: +15%"],
    lastUpdate: "5 days ago",
  },
  {
    company: "FinTech Gamma",
    sector: "Fintech",
    aiScore: 72,
    insights: {
      growth: { score: 65, trend: "Growth slowing, customer acquisition challenges" },
      execution: { score: 75, trend: "Product roadmap on track" },
      market: { score: 70, trend: "Competitive pressure increasing" },
      risk: { score: 68, trend: "Cash burn concerns emerging" },
    },
    keyMetrics: ["AUM: $850M (+60% YoY)", "Users: 125K", "Burn: $2.1M/mo"],
    lastUpdate: "1 week ago",
  },
]

export function CompanyInsights() {
  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text">AI-Generated Company Insights</h2>
        <Button variant="outline">
          <Brain className="h-4 w-4 mr-2" />
          Refresh Analysis
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {companyInsights.map((company, index) => (
          <Card key={index} className="relative">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{company.company}</CardTitle>
                  <Badge variant="outline" className="text-xs mt-1">
                    {company.sector}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getScoreColor(company.aiScore)}`}>{company.aiScore}</div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">AI Score</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Insight Categories */}
              <div className="space-y-3">
                {Object.entries(company.insights).map(([category, data]) => (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium capitalize">{category}</span>
                      <span className={`text-sm font-medium ${getScoreColor(data.score)}`}>{data.score}</span>
                    </div>
                    <Progress value={data.score} className="h-1 mb-1" />
                    <p className="text-xs text-[rgb(var(--text-secondary))]">{data.trend}</p>
                  </div>
                ))}
              </div>

              {/* Key Metrics */}
              <div className="pt-3 border-t border-[rgb(var(--border))]">
                <h4 className="text-sm font-medium mb-2">Key Metrics</h4>
                <div className="space-y-1">
                  {company.keyMetrics.map((metric, i) => (
                    <p key={i} className="text-xs text-[rgb(var(--text-secondary))]">
                      {metric}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[rgb(var(--text-secondary))]">
                <span>Last updated: {company.lastUpdate}</span>
                <Button variant="ghost" size="sm" className="h-6 px-2">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
