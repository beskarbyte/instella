"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { MessageSquare, Calendar } from "lucide-react"

const sentimentData = [
  { month: "Jan", positive: 65, neutral: 25, negative: 10 },
  { month: "Feb", positive: 70, neutral: 20, negative: 10 },
  { month: "Mar", positive: 60, neutral: 30, negative: 10 },
  { month: "Apr", positive: 75, neutral: 15, negative: 10 },
  { month: "May", positive: 80, neutral: 15, negative: 5 },
  { month: "Jun", positive: 85, neutral: 10, negative: 5 },
]

const recentAnalysis = [
  {
    company: "TechCorp Alpha",
    update: "Q3 2024 Update",
    sentiment: "Positive",
    confidence: 92,
    keyInsights: ["ARR growth 120% YoY", "New enterprise clients secured", "Team expansion in progress"],
    date: "2 days ago",
  },
  {
    company: "HealthTech Beta",
    update: "Product Launch Update",
    sentiment: "Positive",
    confidence: 88,
    keyInsights: ["FDA approval received", "Clinical trial results positive", "Market expansion planned"],
    date: "5 days ago",
  },
  {
    company: "FinTech Gamma",
    update: "Monthly Report",
    sentiment: "Neutral",
    confidence: 76,
    keyInsights: ["Regulatory challenges", "Customer acquisition slowing", "Product development on track"],
    date: "1 week ago",
  },
]

export function NarrativeAnalysis() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Narrative Analysis</span>
          </CardTitle>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 6M
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sentiment Trend */}
        <div>
          <h3 className="font-medium mb-3">Sentiment Trends</h3>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
              <XAxis dataKey="month" stroke="rgb(var(--text-secondary))" />
              <YAxis stroke="rgb(var(--text-secondary))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid rgb(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} name="Positive" />
              <Line type="monotone" dataKey="neutral" stroke="#6b7280" strokeWidth={2} name="Neutral" />
              <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} name="Negative" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Analysis */}
        <div>
          <h3 className="font-medium mb-3">Recent AI Analysis</h3>
          <div className="space-y-3">
            {recentAnalysis.map((analysis, index) => (
              <div key={index} className="p-3 rounded-lg surface-bg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm">{analysis.company}</span>
                    <Badge
                      variant="secondary"
                      className={
                        analysis.sentiment === "Positive"
                          ? "bg-green-100 text-green-800"
                          : analysis.sentiment === "Negative"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      {analysis.sentiment}
                    </Badge>
                  </div>
                  <span className="text-xs text-[rgb(var(--text-secondary))]">{analysis.date}</span>
                </div>
                <p className="text-xs text-[rgb(var(--text-secondary))] mb-2">{analysis.update}</p>
                <div className="flex flex-wrap gap-1">
                  {analysis.keyInsights.map((insight, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {insight}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
