"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MessageSquare, Paperclip, Upload, MessageCircle, Flag, Phone } from "lucide-react"

interface FundScoringSidebarProps {
  fundId: string
}

export function FundScoringSidebar({ fundId }: FundScoringSidebarProps) {
  const [recommendation, setRecommendation] = useState("proceed")

  const scoringData = [
    { category: "Strategy", score: 88, weight: 30, color: "bg-gray-600" },
    { category: "Team", score: 92, weight: 25, color: "bg-gray-600" },
    { category: "Track Record", score: 85, weight: 25, color: "bg-gray-600" },
    { category: "Terms", score: 78, weight: 20, color: "bg-gray-500" },
  ]

  const totalScore = Math.round(scoringData.reduce((acc, item) => acc + (item.score * item.weight) / 100, 0))

  return (
    <div className="space-y-4">
      {/* Scoring Framework */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Scoring Framework</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">Overall Score: {totalScore}</div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 bg-gray-600 rounded-full transition-all duration-300"
                style={{ width: `${totalScore}%` }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {scoringData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{item.category}</span>
                  <span className="text-sm font-semibold">{item.score}/100</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={item.score} className="flex-1" />
                  <span className="text-sm text-gray-500">{item.weight}%</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    Score
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Paperclip className="h-3 w-3 mr-1" />
                    Note
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="mb-3">
              <span className="font-medium text-gray-900">Recommendation:</span>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="recommendation"
                  value="proceed"
                  checked={recommendation === "proceed"}
                  onChange={(e) => setRecommendation(e.target.value)}
                  className="text-gray-600"
                />
                <span className="text-sm">Proceed</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="recommendation"
                  value="conditional"
                  checked={recommendation === "conditional"}
                  onChange={(e) => setRecommendation(e.target.value)}
                  className="text-gray-500"
                />
                <span className="text-sm">Conditional</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="recommendation"
                  value="pass"
                  checked={recommendation === "pass"}
                  onChange={(e) => setRecommendation(e.target.value)}
                  className="text-gray-400"
                />
                <span className="text-sm">Pass</span>
              </label>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t">
            <Button className="w-full" size="sm">
              Save Assessment
            </Button>
            <Button variant="outline" className="w-full bg-transparent" size="sm">
              Generate IC Memo
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <MessageCircle className="h-4 w-4 mr-2" />
            Add Comment
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Flag className="h-4 w-4 mr-2" />
            Flag Issue
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Phone className="h-4 w-4 mr-2" />
            Schedule Call
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
