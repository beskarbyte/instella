"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, CheckCircle, Clock, AlertCircle, Send } from "lucide-react"

interface FundDocumentsTabProps {
  fundId: string
}

export function FundDocumentsTab({ fundId }: FundDocumentsTabProps) {
  const documentStages = [
    {
      title: "Initial Brief",
      icon: FileText,
      documents: [
        { name: "Pitch Deck", status: "processed", icon: CheckCircle },
        { name: "Fund Overview", status: "processed", icon: CheckCircle },
      ],
    },
    {
      title: "Due Diligence",
      icon: FileText,
      documents: [
        { name: "DDQ Response", status: "processed", icon: CheckCircle },
        { name: "Financial Model", status: "processing", icon: Clock },
        { name: "Reference Letters", status: "processed", icon: CheckCircle },
        { name: "Track Record Analysis", status: "missing", icon: AlertCircle },
      ],
    },
    {
      title: "Legal Review",
      icon: FileText,
      documents: [
        { name: "LPA Draft", status: "processing", icon: Clock },
        { name: "Side Letters", status: "uploaded", icon: Send },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processed":
        return "text-green-600"
      case "processing":
        return "text-orange-600"
      case "uploaded":
        return "text-blue-600"
      case "missing":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "processed":
        return <Badge className="bg-green-100 text-green-800">✅ Processed</Badge>
      case "processing":
        return <Badge className="bg-orange-100 text-orange-800">⏳ Processing</Badge>
      case "uploaded":
        return <Badge className="bg-blue-100 text-blue-800">📤 Uploaded</Badge>
      case "missing":
        return <Badge className="bg-red-100 text-red-800">❌ Missing</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const completionPercentage = 70

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Document Organization by Stage</CardTitle>
          <Button>
            <Upload className="h-4 w-4 mr-2" />
            Upload New Document
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {documentStages.map((stage, stageIndex) => (
          <div key={stageIndex} className="space-y-3">
            <div className="flex items-center gap-2">
              <stage.icon className="h-5 w-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">{stage.title}</h3>
            </div>
            <div className="ml-7 space-y-2">
              {stage.documents.map((doc, docIndex) => (
                <div key={docIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                  </div>
                  {getStatusBadge(doc.status)}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-blue-50 rounded-lg p-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <span className="font-semibold text-gray-900">Document Completeness: {completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-2" />
            </div>
            <Button variant="outline" className="ml-4 bg-transparent">
              Generate Missing Doc List
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
