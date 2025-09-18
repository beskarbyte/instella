"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MoreHorizontal, DollarSign, Calendar } from "lucide-react"
import { useRouter } from "next/navigation"

const fundStages = [
  {
    name: "Initial Review",
    count: 4,
    funds: [
      {
        id: 1,
        name: "Silverstone Capital V",
        strategy: "Early Stage Tech",
        vintage: "2024",
        targetSize: "$150M",
        score: 82,
        stage: "Pitch Review",
        submitted: "1 week ago",
        highlights: ["Strong track record", "Experienced team", "Focus alignment"],
      },
      {
        id: 2,
        name: "HealthCare Growth Partners",
        strategy: "Healthcare Growth",
        vintage: "2024",
        targetSize: "$200M",
        score: 78,
        stage: "Initial Screening",
        submitted: "3 days ago",
        highlights: ["Sector expertise", "Portfolio synergies"],
      },
    ],
  },
  {
    name: "Due Diligence",
    count: 3,
    funds: [
      {
        id: 3,
        name: "Climate Innovation Fund",
        strategy: "Climate Tech",
        vintage: "2024",
        targetSize: "$100M",
        score: 88,
        stage: "DD In Progress",
        submitted: "2 weeks ago",
        highlights: ["ESG alignment", "Government backing", "Strong pipeline"],
      },
    ],
  },
  {
    name: "Investment Committee",
    count: 2,
    funds: [
      {
        id: 4,
        name: "AI Frontier Ventures",
        strategy: "AI/ML Focus",
        vintage: "2024",
        targetSize: "$250M",
        score: 92,
        stage: "IC Review",
        submitted: "1 month ago",
        highlights: ["Top quartile returns", "AI expertise", "Strong deal flow"],
      },
    ],
  },
  {
    name: "Final Decision",
    count: 2,
    funds: [
      {
        id: 5,
        name: "Global Growth Partners",
        strategy: "Growth Equity",
        vintage: "2024",
        targetSize: "$300M",
        score: 90,
        stage: "Terms Negotiation",
        submitted: "6 weeks ago",
        highlights: ["Proven strategy", "Strong terms", "Portfolio fit"],
      },
    ],
  },
]

export function FundPipeline() {
  const router = useRouter()

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const handleFundClick = (fundId: number) => {
    router.push(`/funds/${fundId}`)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold brand-text">Fund Selection Pipeline</h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {fundStages.map((stage, stageIndex) => (
          <div key={stageIndex} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm">{stage.name}</h3>
              <Badge variant="secondary" className="text-xs">
                {stage.count}
              </Badge>
            </div>
            <div className="space-y-3">
              {stage.funds.map((fund) => (
                <Card
                  key={fund.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleFundClick(fund.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">{fund.name}</CardTitle>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {fund.strategy}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {fund.vintage}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                        <span className="text-sm font-medium">{fund.targetSize}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-[rgb(var(--text-secondary))]">Score:</span>
                        <span className={`text-sm font-bold ${getScoreColor(fund.score)}`}>{fund.score}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {fund.stage}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                        <span className="text-xs text-[rgb(var(--text-secondary))]">{fund.submitted}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      {fund.highlights.slice(0, 2).map((highlight, i) => (
                        <p key={i} className="text-xs text-[rgb(var(--text-secondary))]">
                          • {highlight}
                        </p>
                      ))}
                    </div>

                    <Progress value={fund.score} className="h-1" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
