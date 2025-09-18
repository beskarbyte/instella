"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MoreHorizontal, DollarSign, Grid3X3, List, Building2, Calendar, TrendingUp } from "lucide-react"

const dealStages = [
  {
    name: "New Submissions",
    count: 12,
    deals: [
      {
        id: 1,
        company: "AI Startup Alpha",
        sector: "AI/ML",
        stage: "Series A",
        amount: "$5M",
        score: 85,
        compliance: "compliant",
        submitted: "2 days ago",
        highlights: ["Strong team", "Large market", "Proven traction"],
      },
      {
        id: 2,
        company: "HealthTech Beta",
        sector: "Healthcare",
        stage: "Seed",
        amount: "$2M",
        score: 78,
        compliance: "review",
        submitted: "5 days ago",
        highlights: ["FDA pathway clear", "Clinical data strong"],
      },
      {
        id: 7,
        company: "EdTech Innovations",
        sector: "Education",
        stage: "Series A",
        amount: "$7M",
        score: 82,
        compliance: "compliant",
        submitted: "3 days ago",
        highlights: ["Growing user base", "Strong retention", "B2B partnerships"],
      },
      {
        id: 8,
        company: "Mobility Solutions",
        sector: "Transportation",
        stage: "Seed",
        amount: "$3M",
        score: 75,
        compliance: "review",
        submitted: "1 week ago",
        highlights: ["Urban focus", "Sustainability angle"],
      },
    ],
  },
  {
    name: "Under Review",
    count: 8,
    deals: [
      {
        id: 3,
        company: "FinTech Gamma",
        sector: "Fintech",
        stage: "Series B",
        amount: "$15M",
        score: 92,
        compliance: "compliant",
        submitted: "1 week ago",
        highlights: ["Regulatory approval", "Strong metrics", "Experienced team"],
      },
      {
        id: 9,
        company: "CyberSec Pro",
        sector: "Security",
        stage: "Series A",
        amount: "$6M",
        score: 88,
        compliance: "compliant",
        submitted: "10 days ago",
        highlights: ["Enterprise clients", "Strong IP", "Recurring revenue"],
      },
      {
        id: 10,
        company: "AgriTech Future",
        sector: "Agriculture",
        stage: "Seed",
        amount: "$4M",
        score: 79,
        compliance: "review",
        submitted: "2 weeks ago",
        highlights: ["Sustainable farming", "IoT integration"],
      },
    ],
  },
  {
    name: "Due Diligence",
    count: 6,
    deals: [
      {
        id: 4,
        company: "PropTech Delta",
        sector: "Real Estate",
        stage: "Series A",
        amount: "$8M",
        score: 88,
        compliance: "compliant",
        submitted: "2 weeks ago",
        highlights: ["Market leader", "Strong unit economics"],
      },
      {
        id: 11,
        company: "BioTech Advance",
        sector: "Biotechnology",
        stage: "Series B",
        amount: "$20M",
        score: 91,
        compliance: "compliant",
        submitted: "3 weeks ago",
        highlights: ["Clinical trials", "Patent portfolio", "Strategic partnerships"],
      },
      {
        id: 12,
        company: "RetailTech Hub",
        sector: "Retail",
        stage: "Series A",
        amount: "$9M",
        score: 84,
        compliance: "compliant",
        submitted: "1 month ago",
        highlights: ["Omnichannel platform", "AI-powered analytics"],
      },
    ],
  },
  {
    name: "Investment Committee",
    count: 4,
    deals: [
      {
        id: 5,
        company: "CleanTech Epsilon",
        sector: "Climate",
        stage: "Series A",
        amount: "$12M",
        score: 90,
        compliance: "compliant",
        submitted: "3 weeks ago",
        highlights: ["ESG aligned", "Government contracts", "IP portfolio"],
      },
      {
        id: 13,
        company: "SpaceTech Ventures",
        sector: "Aerospace",
        stage: "Series B",
        amount: "$25M",
        score: 93,
        compliance: "compliant",
        submitted: "1 month ago",
        highlights: ["NASA contracts", "Breakthrough technology", "Experienced founders"],
      },
    ],
  },
]

export function DealKanban() {
  const [viewMode, setViewMode] = useState<"card" | "list">("card")

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case "compliant":
        return "bg-green-100 text-green-800"
      case "review":
        return "bg-yellow-100 text-yellow-800"
      case "non-compliant":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const renderCardView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      {dealStages.map((stage, stageIndex) => (
        <div key={stageIndex} className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm">{stage.name}</h3>
            <Badge variant="secondary" className="text-xs">
              {stage.count}
            </Badge>
          </div>
          <div className="space-y-3">
            {stage.deals.map((deal) => (
              <Card key={deal.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">{deal.company}</CardTitle>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {deal.sector}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {deal.stage}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm font-medium">{deal.amount}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-[rgb(var(--text-secondary))]">Score:</span>
                      <span className={`text-sm font-bold ${getScoreColor(deal.score)}`}>{deal.score}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge className={`text-xs ${getComplianceColor(deal.compliance)}`}>
                      {deal.compliance === "compliant" ? "✓ Compliant" : "⚠ Review"}
                    </Badge>
                    <span className="text-xs text-[rgb(var(--text-secondary))]">{deal.submitted}</span>
                  </div>

                  <div className="space-y-1">
                    {deal.highlights.slice(0, 2).map((highlight, i) => (
                      <p key={i} className="text-xs text-[rgb(var(--text-secondary))]">
                        • {highlight}
                      </p>
                    ))}
                  </div>

                  <Progress value={deal.score} className="h-1" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const renderListView = () => (
    <div className="space-y-6">
      {dealStages.map((stage, stageIndex) => (
        <div key={stageIndex} className="space-y-3">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="font-semibold text-base">{stage.name}</h3>
            <Badge variant="secondary" className="text-sm">
              {stage.count} deals
            </Badge>
          </div>
          <div className="space-y-2">
            {stage.deals.map((deal) => (
              <Card key={deal.id} className="cursor-pointer hover:shadow-sm transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                        <span className="font-medium">{deal.company}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {deal.sector}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {deal.stage}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                        <span className="text-sm font-medium">{deal.amount}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                        <span className={`text-sm font-bold ${getScoreColor(deal.score)}`}>{deal.score}</span>
                      </div>
                      <Badge className={`text-xs ${getComplianceColor(deal.compliance)}`}>
                        {deal.compliance === "compliant" ? "✓ Compliant" : "⚠ Review"}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                        <span className="text-xs text-[rgb(var(--text-secondary))]">{deal.submitted}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text">Deal Pipeline</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "card" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("card")}
            className="flex items-center space-x-1"
          >
            <Grid3X3 className="h-4 w-4" />
            <span>Cards</span>
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="flex items-center space-x-1"
          >
            <List className="h-4 w-4" />
            <span>List</span>
          </Button>
        </div>
      </div>
      {viewMode === "card" ? renderCardView() : renderListView()}
    </div>
  )
}
