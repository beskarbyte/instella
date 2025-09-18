"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Check, X, Edit3, FileText, AlertTriangle, Clock, User, Calendar, Target, AlertCircle } from "lucide-react"

interface ExtractedField {
  id: string
  fieldName: string
  extractedValue: string
  confidence: number
  sourceLocation: {
    page: number
    coordinates: { x: number; y: number; width: number; height: number }
  }
  status: "pending" | "approved" | "rejected" | "edited"
  reviewerNotes?: string
  dataType: "currency" | "percentage" | "number" | "date" | "text"
}

interface DocumentApprovalDetailProps {
  documentId: string
}

export function DocumentApprovalDetail({ documentId }: DocumentApprovalDetailProps) {
  const [selectedField, setSelectedField] = useState<string | null>(null)
  const [editingField, setEditingField] = useState<string | null>(null)
  const [extractedFields, setExtractedFields] = useState<ExtractedField[]>([
    {
      id: "1",
      fieldName: "Fair Value",
      extractedValue: "$145,678,900",
      confidence: 92,
      sourceLocation: { page: 5, coordinates: { x: 100, y: 200, width: 150, height: 20 } },
      status: "pending",
      dataType: "currency",
    },
    {
      id: "2",
      fieldName: "Total Committed Capital",
      extractedValue: "$89,234,567",
      confidence: 81,
      sourceLocation: { page: 3, coordinates: { x: 200, y: 150, width: 120, height: 20 } },
      status: "pending",
      dataType: "currency",
    },
    {
      id: "3",
      fieldName: "Portfolio Company Count",
      extractedValue: "23",
      confidence: 67,
      sourceLocation: { page: 2, coordinates: { x: 150, y: 300, width: 30, height: 20 } },
      status: "pending",
      dataType: "number",
    },
    {
      id: "4",
      fieldName: "Management Fee Rate",
      extractedValue: "2.5%",
      confidence: 88,
      sourceLocation: { page: 4, coordinates: { x: 180, y: 250, width: 40, height: 20 } },
      status: "pending",
      dataType: "percentage",
    },
  ])

  // Mock document data
  const documentData = {
    fileName: "Q3_Financial_Report.pdf",
    documentType: "Quarterly Report",
    uploadDate: "2024-01-15",
    totalFields: extractedFields.length,
    avgConfidence: Math.round(
      extractedFields.reduce((acc, field) => acc + field.confidence, 0) / extractedFields.length,
    ),
  }

  const handleFieldAction = (
    fieldId: string,
    action: "approve" | "reject" | "edit",
    newValue?: string,
    notes?: string,
  ) => {
    setExtractedFields((prev) =>
      prev.map((field) =>
        field.id === fieldId
          ? {
              ...field,
              status: action === "edit" ? "edited" : action === "approve" ? "approved" : "rejected",
              extractedValue: newValue || field.extractedValue,
              reviewerNotes: notes,
            }
          : field,
      ),
    )
    setEditingField(null)
  }

  const handleBulkAction = (action: "approve" | "reject") => {
    setExtractedFields((prev) =>
      prev.map((field) =>
        field.status === "pending" ? { ...field, status: action === "approve" ? "approved" : "rejected" } : field,
      ),
    )
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "bg-green-500"
    if (confidence >= 70) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      case "edited":
        return <Badge className="bg-blue-100 text-blue-800">Edited</Badge>
      default:
        return <Badge variant="outline">Pending</Badge>
    }
  }

  const getConfidenceAlert = (confidence: number) => {
    if (confidence < 50) {
      return {
        level: "critical",
        message: "Very low confidence - Manual verification required",
        bgColor: "bg-red-50 border-red-200",
        textColor: "text-red-800",
        icon: AlertCircle,
      }
    } else if (confidence < 70) {
      return {
        level: "warning",
        message: "Low confidence - Please review carefully",
        bgColor: "bg-yellow-50 border-yellow-200",
        textColor: "text-yellow-800",
        icon: AlertTriangle,
      }
    }
    return null
  }

  const approvedCount = extractedFields.filter((f) => f.status === "approved").length
  const pendingCount = extractedFields.filter((f) => f.status === "pending").length

  return (
    <div className="h-full flex">
      {/* Document Viewer */}
      <div className="w-2/5 border-r border-[rgb(var(--border))] p-4">
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                {documentData.fileName}
              </CardTitle>
              <div className="flex items-center space-x-2 text-xs text-[rgb(var(--text-secondary))]">
                <Calendar className="h-3 w-3" />
                <span>{documentData.uploadDate}</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-[rgb(var(--text-secondary))]">
              <span>{documentData.documentType}</span>
              <span>•</span>
              <span>{documentData.totalFields} fields</span>
              <span>•</span>
              <span>Avg. confidence: {documentData.avgConfidence}%</span>
            </div>
          </CardHeader>
          <CardContent className="h-full pb-4">
            {/* PDF Viewer Placeholder */}
            <div className="w-full h-full bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">PDF Viewer</p>
                <p className="text-sm text-gray-400 mt-2">
                  {selectedField
                    ? `Highlighting field: ${extractedFields.find((f) => f.id === selectedField)?.fieldName}`
                    : "Select a field to highlight source location"}
                </p>
                {selectedField && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800">
                      Source: Page {extractedFields.find((f) => f.id === selectedField)?.sourceLocation.page}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Extracted Data Panel */}
      <div className="w-3/5 p-4 flex flex-col">
        {/* Summary Header */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-sm">
                  <span className="font-medium">{approvedCount}</span>
                  <span className="text-[rgb(var(--text-secondary))]"> approved</span>
                </div>
                <div className="text-sm">
                  <span className="font-medium">{pendingCount}</span>
                  <span className="text-[rgb(var(--text-secondary))]"> pending</span>
                </div>
                <div className="text-sm">
                  <span className="font-medium text-red-600">
                    {extractedFields.filter((f) => f.confidence < 70).length}
                  </span>
                  <span className="text-[rgb(var(--text-secondary))]"> need review</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("reject")}
                  disabled={pendingCount === 0}
                >
                  Reject All
                </Button>
                <Button
                  size="sm"
                  className="bg-[rgb(var(--primary))] hover:bg-[rgb(var(--primary-light))]"
                  onClick={() => handleBulkAction("approve")}
                  disabled={pendingCount === 0}
                >
                  Approve All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Different Data Types */}
        <Card className="flex-1 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-sm font-medium">AI-Extracted Data Fields</CardTitle>
          </CardHeader>
          <CardContent className="h-full overflow-hidden">
            <Tabs defaultValue="fund-level" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="fund-level">Fund-Level Info</TabsTrigger>
                <TabsTrigger value="underlying">Underlying Investments</TabsTrigger>
                <TabsTrigger value="audit">Audit Trail</TabsTrigger>
              </TabsList>

              <TabsContent value="fund-level" className="flex-1 overflow-y-auto space-y-4 mt-4">
                {extractedFields.map((field) => {
                  const confidenceAlert = getConfidenceAlert(field.confidence)

                  return (
                    <Card
                      key={field.id}
                      className={`cursor-pointer transition-all ${
                        selectedField === field.id ? "ring-2 ring-[rgb(var(--primary))]" : "hover:shadow-md"
                      } ${confidenceAlert ? "border-l-4 border-l-red-400" : ""}`}
                      onClick={() => setSelectedField(field.id)}
                    >
                      <CardContent className="p-4">
                        {confidenceAlert && (
                          <Alert className={`mb-4 ${confidenceAlert.bgColor} border ${confidenceAlert.textColor}`}>
                            <confidenceAlert.icon className="h-4 w-4" />
                            <AlertDescription className="font-medium">
                              {confidenceAlert.message}
                              <span className="block text-xs mt-1 opacity-80">
                                Confidence: {field.confidence}% • Recommended action: Manual review
                              </span>
                            </AlertDescription>
                          </Alert>
                        )}

                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-medium text-[rgb(var(--primary))]">{field.fieldName}</h4>
                              {getStatusBadge(field.status)}
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  field.confidence >= 90
                                    ? "border-green-500 text-green-700"
                                    : field.confidence >= 70
                                      ? "border-yellow-500 text-yellow-700"
                                      : "border-red-500 text-red-700"
                                }`}
                              >
                                {field.confidence}%
                              </Badge>
                            </div>

                            {editingField === field.id ? (
                              <div className="space-y-3">
                                <Input
                                  defaultValue={field.extractedValue}
                                  placeholder="Enter corrected value"
                                  className="font-semibold"
                                />
                                <Textarea placeholder="Add review notes (optional)..." rows={2} />
                                <div className="flex space-x-2">
                                  <Button
                                    size="sm"
                                    className="bg-[rgb(var(--primary))]"
                                    onClick={() =>
                                      handleFieldAction(field.id, "edit", field.extractedValue, "Corrected by reviewer")
                                    }
                                  >
                                    Save Changes
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingField(null)}>
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="text-lg font-semibold mb-2">{field.extractedValue}</div>
                                <div className="flex items-center space-x-2 text-sm text-[rgb(var(--text-secondary))]">
                                  <div className={`w-2 h-2 rounded-full ${getConfidenceColor(field.confidence)}`} />
                                  <span>Page {field.sourceLocation.page}</span>
                                  <span>•</span>
                                  <span className="capitalize">{field.dataType}</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {field.status === "pending" && editingField !== field.id && (
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 text-white"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleFieldAction(field.id, "approve")
                              }}
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleFieldAction(field.id, "reject")
                              }}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation()
                                setEditingField(field.id)
                              }}
                            >
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          </div>
                        )}

                        {field.reviewerNotes && (
                          <div className="mt-3 p-2 bg-blue-50 rounded text-sm">
                            <div className="flex items-center space-x-1 mb-1">
                              <User className="h-3 w-3" />
                              <span className="font-medium">Review Notes:</span>
                            </div>
                            <p className="text-[rgb(var(--text-secondary))]">{field.reviewerNotes}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>

              <TabsContent value="underlying" className="flex-1 flex items-center justify-center">
                <div className="text-center py-8 text-[rgb(var(--text-secondary))]">
                  <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No underlying investment data detected in this document</p>
                  <p className="text-sm mt-2">This appears to be a fund-level report</p>
                </div>
              </TabsContent>

              <TabsContent value="audit" className="flex-1 overflow-y-auto">
                <div className="space-y-4">
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between items-center p-3 bg-[rgb(var(--surface))] rounded">
                      <span className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Document uploaded</span>
                      </span>
                      <span>Jan 15, 2024 2:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[rgb(var(--surface))] rounded">
                      <span className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <span>AI processing completed</span>
                      </span>
                      <span>Jan 15, 2024 2:35 PM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[rgb(var(--surface))] rounded">
                      <span className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Assigned to reviewer</span>
                      </span>
                      <span>Sarah Chen</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Review started</span>
                      </span>
                      <span>Now</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
