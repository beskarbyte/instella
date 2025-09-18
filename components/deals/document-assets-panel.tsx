"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Upload,
  Search,
  Eye,
  Download,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react"
import { Input } from "@/components/ui/input"

interface Document {
  id: string
  name: string
  type: string
  dealName: string
  uploadedAt: string
  status: "processed" | "processing" | "needs-review" | "error"
  stage: "initial-brief" | "due-diligence" | "legal-review"
}

const sampleDocuments: Document[] = [
  {
    id: "1",
    name: "TechCorp_PitchDeck_2024.pdf",
    type: "Pitch Deck",
    dealName: "TechCorp Series A",
    uploadedAt: "2 hours ago",
    status: "processed",
    stage: "initial-brief",
  },
  {
    id: "2",
    name: "HealthStartup_DDQ_Response.pdf",
    type: "DDQ Response",
    dealName: "HealthStartup Seed",
    uploadedAt: "1 day ago",
    status: "needs-review",
    stage: "due-diligence",
  },
  {
    id: "3",
    name: "FinTech_Financial_Model.xlsx",
    type: "Financial Model",
    dealName: "FinTech Series B",
    uploadedAt: "30 min ago",
    status: "processing",
    stage: "due-diligence",
  },
  {
    id: "4",
    name: "CleanTech_LPA_Draft.pdf",
    type: "LPA Draft",
    dealName: "CleanTech Series A",
    uploadedAt: "3 days ago",
    status: "processed",
    stage: "legal-review",
  },
  {
    id: "5",
    name: "EdTech_OnePager.pdf",
    type: "One Pager",
    dealName: "EdTech Seed",
    uploadedAt: "5 hours ago",
    status: "error",
    stage: "initial-brief",
  },
  {
    id: "6",
    name: "BioTech_Reference_Letters.pdf",
    type: "Reference Letters",
    dealName: "BioTech Series A",
    uploadedAt: "1 day ago",
    status: "processed",
    stage: "due-diligence",
  },
]

const getStatusIcon = (status: Document["status"]) => {
  switch (status) {
    case "processed":
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case "processing":
      return <Clock className="h-4 w-4 text-yellow-500" />
    case "needs-review":
      return <AlertTriangle className="h-4 w-4 text-orange-500" />
    case "error":
      return <XCircle className="h-4 w-4 text-red-500" />
  }
}

const getStatusText = (status: Document["status"]) => {
  switch (status) {
    case "processed":
      return "Processed"
    case "processing":
      return "Processing"
    case "needs-review":
      return "Needs Review"
    case "error":
      return "Error"
  }
}

const getStageText = (stage: Document["stage"]) => {
  switch (stage) {
    case "initial-brief":
      return "Initial Brief"
    case "due-diligence":
      return "Due Diligence"
    case "legal-review":
      return "Legal Review"
  }
}

export function DocumentAssetsPanel() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStage, setSelectedStage] = useState<string>("all")

  const filteredDocuments = sampleDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.dealName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStage = selectedStage === "all" || doc.stage === selectedStage
    return matchesSearch && matchesStage
  })

  const documentsByStage = {
    "initial-brief": filteredDocuments.filter((doc) => doc.stage === "initial-brief"),
    "due-diligence": filteredDocuments.filter((doc) => doc.stage === "due-diligence"),
    "legal-review": filteredDocuments.filter((doc) => doc.stage === "legal-review"),
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-brand-primary" />
            <CardTitle className="text-lg font-semibold">Documents</CardTitle>
            <Badge variant="secondary" className="ml-2">
              {filteredDocuments.length} documents
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center space-x-1"
            >
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span>{isExpanded ? "Collapse" : "Expand"}</span>
            </Button>
            <Button size="sm" className="flex items-center space-x-1">
              <Upload className="h-4 w-4" />
              <span>Upload</span>
            </Button>
          </div>
        </div>

        {isExpanded && (
          <div className="flex items-center space-x-4 mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search documents, deals, or types..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="all">All Stages</option>
              <option value="initial-brief">Initial Brief</option>
              <option value="due-diligence">Due Diligence</option>
              <option value="legal-review">Legal Review</option>
            </select>
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        {!isExpanded ? (
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {filteredDocuments.slice(0, 4).map((doc) => (
              <div
                key={doc.id}
                className="flex-shrink-0 w-64 p-3 border border-gray-200 rounded-lg hover:border-brand-primary transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(doc.status)}
                    <span className="text-xs text-gray-500">{getStatusText(doc.status)}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {getStageText(doc.stage)}
                  </Badge>
                </div>
                <h4 className="font-medium text-sm truncate mb-1">{doc.name}</h4>
                <p className="text-xs text-gray-500 mb-2">{doc.dealName}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{doc.uploadedAt}</span>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {filteredDocuments.length > 4 && (
              <div className="flex-shrink-0 w-32 flex items-center justify-center border border-dashed border-gray-300 rounded-lg">
                <Button variant="ghost" size="sm" onClick={() => setIsExpanded(true)} className="text-sm text-gray-500">
                  +{filteredDocuments.length - 4} more
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(documentsByStage).map(([stage, docs]) => (
              <div key={stage} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-sm text-gray-700">{getStageText(stage as Document["stage"])}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {docs.length}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {docs.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-brand-primary transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(doc.status)}
                          <span className="text-xs text-gray-500">{getStatusText(doc.status)}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {doc.type}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm mb-1 truncate">{doc.name}</h4>
                      <p className="text-xs text-gray-500 mb-2">{doc.dealName}</p>
                      <p className="text-xs text-gray-400 mb-3">{doc.uploadedAt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                            <Download className="h-3 w-3 mr-1" />
                            Extract
                          </Button>
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <MessageSquare className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
