"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Database, FolderSyncIcon as Sync, Clock } from "lucide-react"

const externalData = [
  {
    company: "TechCorp Alpha",
    sources: [
      {
        name: "PitchBook",
        status: "synced",
        lastSync: "2 hours ago",
        data: ["Latest Valuation: $85M", "Funding History: Series B", "Comparable Multiples: 12x"],
      },
      {
        name: "Crunchbase",
        status: "synced",
        lastSync: "4 hours ago",
        data: ["Employee Count: 145", "Recent Hires: 15", "Glassdoor Rating: 4.2"],
      },
    ],
  },
  {
    company: "HealthTech Beta",
    sources: [
      {
        name: "PitchBook",
        status: "synced",
        lastSync: "1 day ago",
        data: ["Latest Valuation: $42M", "Funding History: Series A", "Comparable Multiples: 8x"],
      },
      {
        name: "FDA Database",
        status: "pending",
        lastSync: "3 days ago",
        data: ["Pipeline Status: Phase II", "Regulatory Milestones: 2 pending"],
      },
    ],
  },
  {
    company: "FinTech Gamma",
    sources: [
      {
        name: "PitchBook",
        status: "error",
        lastSync: "1 week ago",
        data: ["Connection failed - API limit reached"],
      },
      {
        name: "Crunchbase",
        status: "synced",
        lastSync: "6 hours ago",
        data: ["Employee Count: 89", "Recent Hires: 3", "Glassdoor Rating: 3.8"],
      },
    ],
  },
]

export function ExternalDataIntegration() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "synced":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "synced":
        return <Sync className="h-3 w-3" />
      case "pending":
        return <Clock className="h-3 w-3" />
      case "error":
        return <ExternalLink className="h-3 w-3" />
      default:
        return <Database className="h-3 w-3" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text">External Data Integration</h2>
        <Button variant="outline">
          <Database className="h-4 w-4 mr-2" />
          Manage Sources
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {externalData.map((company, index) => (
          <Card key={index}>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{company.company}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {company.sources.map((source, sourceIndex) => (
                <div key={sourceIndex} className="p-3 rounded-lg surface-bg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm">{source.name}</span>
                      <Badge className={`text-xs ${getStatusColor(source.status)}`}>
                        {getStatusIcon(source.status)}
                        <span className="ml-1">{source.status}</span>
                      </Badge>
                    </div>
                    <span className="text-xs text-[rgb(var(--text-secondary))]">{source.lastSync}</span>
                  </div>
                  <div className="space-y-1">
                    {source.data.map((item, i) => (
                      <p key={i} className="text-xs text-[rgb(var(--text-secondary))]">
                        • {item}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
