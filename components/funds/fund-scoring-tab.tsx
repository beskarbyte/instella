"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Paperclip, Save, FileText } from "lucide-react"

interface FundScoringTabProps {
  fundId: string
}

interface ScoringCategory {
  name: string
  weight: number
  score: number
  description: string
  maxScore: number
}

export function FundScoringTab({ fundId }: FundScoringTabProps) {
  const [categories, setCategories] = useState<ScoringCategory[]>([
    {
      name: "Strategy",
      weight: 30,
      score: 88,
      description: "Market opportunity • Differentiation • Thesis clarity",
      maxScore: 100,
    },
    {
      name: "Team",
      weight: 25,
      score: 92,
      description: "Track record • Experience • Team stability",
      maxScore: 100,
    },
    {
      name: "Track Record",
      weight: 25,
      score: 85,
      description: "Historical returns • Portfolio outcomes • Consistency",
      maxScore: 100,
    },
    {
      name: "Terms",
      weight: 20,
      score: 78,
      description: "Management fees • Carry structure • LP terms",
      maxScore: 100,
    },
  ])

  const calculateWeightedScore = () => {
    return Math.round(
      categories.reduce((total, category) => {
        return total + (category.score * category.weight) / 100
      }, 0),
    )
  }

  const getRecommendation = (score: number) => {
    if (score >= 85) return { text: "PROCEED", color: "bg-green-100 text-green-800" }
    if (score >= 70) return { text: "CONDITIONAL", color: "bg-orange-100 text-orange-800" }
    return { text: "PASS", color: "bg-red-100 text-red-800" }
  }

  const weightedScore = calculateWeightedScore()
  const recommendation = getRecommendation(weightedScore)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Scoring Framework</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {categories.map((category, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <span className="text-sm text-gray-500">{category.weight}%</span>
                    <div className="flex-1">
                      <Progress value={(category.score / category.maxScore) * 100} className="h-2" />
                    </div>
                    <span className="font-semibold text-gray-900">
                      {category.score}/{category.maxScore}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">Score: {category.score}</span>
                    <span className="text-sm text-gray-500">Weight: {category.weight}%</span>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Comments
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4 mr-1" />
                      Attachments
                    </Button>
                  </div>
                </div>
              </div>
              {index < categories.length - 1 && <hr className="border-gray-200" />}
            </div>
          ))}

          <div className="bg-gray-50 rounded-lg p-4 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Weighted Score Calculation</h3>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-gray-900">Total Weighted Score: {weightedScore}/100</span>
                  <Badge className={recommendation.color}>Recommendation: {recommendation.text}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save Assessment
                </Button>
                <Button>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate IC Memo
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
