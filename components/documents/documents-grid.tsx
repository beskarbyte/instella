"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/ui/icons"

const documents = [
  {
    id: 1,
    name: "Q3 2024 Portfolio Review",
    type: "Financial Reports",
    source: "TechGrowth Fund III",
    size: "4.2 MB",
    pages: 45,
    uploadDate: "2024-10-15",
    status: "Processed",
    aiInsights: 12,
    tags: ["quarterly", "performance", "portfolio"],
    confidentiality: "Confidential",
  },
  {
    id: 2,
    name: "Series C Term Sheet - TechCorp",
    type: "Legal Documents",
    source: "TechCorp Solutions",
    size: "1.8 MB",
    pages: 28,
    uploadDate: "2024-10-12",
    status: "Processing",
    aiInsights: 8,
    tags: ["term-sheet", "series-c", "legal"],
    confidentiality: "Highly Confidential",
  },
  {
    id: 3,
    name: "Board Meeting Minutes Oct 2024",
    type: "Board Materials",
    source: "Healthcare Ventures",
    size: "2.1 MB",
    pages: 18,
    uploadDate: "2024-10-10",
    status: "Processed",
    aiInsights: 15,
    tags: ["board", "minutes", "governance"],
    confidentiality: "Confidential",
  },
  {
    id: 4,
    name: "Due Diligence Report - AI Startup",
    type: "Due Diligence",
    source: "SaaS Growth Fund",
    size: "6.8 MB",
    pages: 78,
    uploadDate: "2024-10-08",
    status: "Processed",
    aiInsights: 23,
    tags: ["due-diligence", "ai", "startup"],
    confidentiality: "Highly Confidential",
  },
  {
    id: 5,
    name: "Compliance Audit Report Q3",
    type: "Compliance",
    source: "Fintech Opportunities",
    size: "3.4 MB",
    pages: 52,
    uploadDate: "2024-10-05",
    status: "Pending Review",
    aiInsights: 7,
    tags: ["compliance", "audit", "regulatory"],
    confidentiality: "Internal",
  },
  {
    id: 6,
    name: "Annual LP Report 2024",
    type: "Financial Reports",
    source: "TechGrowth Fund III",
    size: "8.9 MB",
    pages: 124,
    uploadDate: "2024-10-01",
    status: "Processed",
    aiInsights: 31,
    tags: ["annual", "lp-report", "performance"],
    confidentiality: "Confidential",
  },
]

const statusColors = {
  Processed: "bg-green-100 text-green-800",
  Processing: "bg-yellow-100 text-yellow-800",
  "Pending Review": "bg-red-100 text-red-800",
  Approved: "bg-blue-100 text-blue-800",
}

const confidentialityColors = {
  "Highly Confidential": "bg-red-100 text-red-800",
  Confidential: "bg-orange-100 text-orange-800",
  Internal: "bg-blue-100 text-blue-800",
  Public: "bg-gray-100 text-gray-800",
}

const typeColors = {
  "Financial Reports": "bg-green-100 text-green-800",
  "Board Materials": "bg-blue-100 text-blue-800",
  "Legal Documents": "bg-purple-100 text-purple-800",
  "Due Diligence": "bg-orange-100 text-orange-800",
  Compliance: "bg-red-100 text-red-800",
}

export function DocumentsGrid() {
  const [viewMode, setViewMode] = useState<"card" | "list">("card")
  const [previewDocument, setPreviewDocument] = useState<(typeof documents)[0] | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const openPreview = (doc: (typeof documents)[0]) => {
    setPreviewDocument(doc)
    setIsPreviewOpen(true)
  }

  const closePreview = () => {
    setIsPreviewOpen(false)
    setPreviewDocument(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text font-serif">All Documents</h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-[rgb(var(--text-secondary))]">126 documents</div>
          <div className="flex items-center space-x-1 border border-[rgb(var(--border))] rounded-lg p-1">
            <Button
              variant={viewMode === "card" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("card")}
              className="h-8 w-8 p-0"
            >
              <Icons.Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8 w-8 p-0"
            >
              <Icons.List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {viewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <Card key={doc.id} className="card-shadow hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="bg-[rgb(35,24,21)] p-2 rounded-lg">
                      <Icons.FileText className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base brand-text font-serif line-clamp-2">{doc.name}</CardTitle>
                      <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{doc.source}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-3">
                  <Badge className={`${typeColors[doc.type as keyof typeof typeColors]} min-w-fit`}>{doc.type}</Badge>
                  <Badge className={statusColors[doc.status as keyof typeof statusColors]}>{doc.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[rgb(var(--text-secondary))]">Size</p>
                    <p className="font-medium brand-text">{doc.size}</p>
                  </div>
                  <div>
                    <p className="text-[rgb(var(--text-secondary))]">Pages</p>
                    <p className="font-medium brand-text">{doc.pages}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icons.Brain className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                    <span className="text-sm text-[rgb(var(--text-secondary))]">{doc.aiInsights} AI insights</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icons.Clock className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                    <span className="text-xs text-[rgb(var(--text-secondary))]">{doc.uploadDate}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {doc.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Badge className={confidentialityColors[doc.confidentiality as keyof typeof confidentialityColors]}>
                    {doc.confidentiality}
                  </Badge>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[rgb(var(--border))]">
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openPreview(doc)}>
                      <Icons.Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icons.Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icons.Share className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button variant="outline" size="sm" className="brand-border bg-transparent">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-[rgb(var(--surface-light))] rounded-lg text-sm font-medium text-[rgb(var(--text-secondary))]">
            <div className="col-span-4">Document</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-1">Size</div>
            <div className="col-span-1">Actions</div>
          </div>

          {documents.map((doc) => (
            <div
              key={doc.id}
              className="grid grid-cols-12 gap-4 px-4 py-4 bg-white border border-[rgb(var(--border))] rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="col-span-4 flex items-center space-x-3">
                <div className="bg-[rgb(35,24,21)] p-2 rounded-lg flex-shrink-0">
                  <Icons.FileText className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium brand-text font-serif truncate">{doc.name}</h3>
                  <p className="text-sm text-[rgb(var(--text-secondary))] truncate">{doc.source}</p>
                </div>
              </div>

              <div className="col-span-2 flex items-center">
                <Badge className={`${typeColors[doc.type as keyof typeof typeColors]} text-xs`}>{doc.type}</Badge>
              </div>

              <div className="col-span-2 flex items-center">
                <Badge className={`${statusColors[doc.status as keyof typeof statusColors]} text-xs`}>
                  {doc.status}
                </Badge>
              </div>

              <div className="col-span-2 flex items-center">
                <div className="flex items-center space-x-1">
                  <Icons.Clock className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
                  <span className="text-sm text-[rgb(var(--text-secondary))]">{doc.uploadDate}</span>
                </div>
              </div>

              <div className="col-span-1 flex items-center">
                <span className="text-sm brand-text">{doc.size}</span>
              </div>

              <div className="col-span-1 flex items-center">
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openPreview(doc)}>
                    <Icons.Eye className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Icons.Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isPreviewOpen && previewDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-[rgb(var(--border))]">
              <div className="flex items-center space-x-3">
                <div className="bg-[rgb(35,24,21)] p-2 rounded-lg">
                  <Icons.FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold brand-text font-serif">{previewDocument.name}</h2>
                  <p className="text-sm text-[rgb(var(--text-secondary))]">{previewDocument.source}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={closePreview}>
                <Icons.X className="h-5 w-5" />
              </Button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold brand-text">Document Details</h3>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Icons.Tag className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Type:</span>
                      <Badge className={`${typeColors[previewDocument.type as keyof typeof typeColors]} text-xs`}>
                        {previewDocument.type}
                      </Badge>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Icons.Calendar className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Upload Date:</span>
                      <span className="text-sm brand-text">{previewDocument.uploadDate}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Icons.User className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Source:</span>
                      <span className="text-sm brand-text">{previewDocument.source}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Icons.FileText className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Size:</span>
                      <span className="text-sm brand-text">
                        {previewDocument.size} ({previewDocument.pages} pages)
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Icons.Brain className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                      <span className="text-sm text-[rgb(var(--text-secondary))]">AI Insights:</span>
                      <span className="text-sm brand-text">{previewDocument.aiInsights} insights generated</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold brand-text">Status & Classification</h3>

                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Processing Status:</span>
                      <div className="mt-1">
                        <Badge className={`${statusColors[previewDocument.status as keyof typeof statusColors]}`}>
                          {previewDocument.status}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Confidentiality:</span>
                      <div className="mt-1">
                        <Badge
                          className={`${confidentialityColors[previewDocument.confidentiality as keyof typeof confidentialityColors]}`}
                        >
                          {previewDocument.confidentiality}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <span className="text-sm text-[rgb(var(--text-secondary))]">Tags:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {previewDocument.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[rgb(var(--border))] rounded-lg p-6 bg-[rgb(var(--surface-light))]">
                <h3 className="text-lg font-semibold brand-text mb-4">Document Preview</h3>
                <div className="text-center py-12 text-[rgb(var(--text-secondary))]">
                  <Icons.FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Document preview will be displayed here</p>
                  <p className="text-sm mt-2">Full document viewer integration coming soon</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-[rgb(var(--border))]">
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Icons.Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Icons.Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
                <Button className="bg-[rgb(35,24,21)] hover:bg-[rgb(35,24,21)]/90 text-white">
                  View Full Document
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
