"use client"

import { useState, useCallback } from "react"

export interface ExtractedField {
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

export interface ApprovalDocument {
  id: string
  fileName: string
  documentType: string
  extractedFields: ExtractedField[]
  uploadDate: string
  priority: "High" | "Medium" | "Low"
  avgConfidence: number
  reviewerAssigned?: string
}

export function useApprovalState() {
  const [documents, setDocuments] = useState<ApprovalDocument[]>([])
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const updateFieldStatus = useCallback(
    (documentId: string, fieldId: string, status: ExtractedField["status"], newValue?: string, notes?: string) => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === documentId
            ? {
                ...doc,
                extractedFields: doc.extractedFields.map((field) =>
                  field.id === fieldId
                    ? {
                        ...field,
                        status,
                        extractedValue: newValue || field.extractedValue,
                        reviewerNotes: notes,
                      }
                    : field,
                ),
              }
            : doc,
        ),
      )
    },
    [],
  )

  const bulkUpdateDocument = useCallback((documentId: string, status: "approved" | "rejected", notes?: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === documentId
          ? {
              ...doc,
              extractedFields: doc.extractedFields.map((field) =>
                field.status === "pending" ? { ...field, status, reviewerNotes: notes } : field,
              ),
            }
          : doc,
      ),
    )
  }, [])

  const bulkUpdateDocuments = useCallback((documentIds: string[], status: "approved" | "rejected", notes?: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        documentIds.includes(doc.id)
          ? {
              ...doc,
              extractedFields: doc.extractedFields.map((field) =>
                field.status === "pending" ? { ...field, status, reviewerNotes: notes } : field,
              ),
            }
          : doc,
      ),
    )
  }, [])

  const toggleDocumentSelection = useCallback((documentId: string) => {
    setSelectedDocuments((prev) =>
      prev.includes(documentId) ? prev.filter((id) => id !== documentId) : [...prev, documentId],
    )
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedDocuments([])
  }, [])

  const getDocumentStats = useCallback(
    (documentId: string) => {
      const document = documents.find((doc) => doc.id === documentId)
      if (!document) return null

      const fields = document.extractedFields
      const pending = fields.filter((f) => f.status === "pending").length
      const approved = fields.filter((f) => f.status === "approved").length
      const rejected = fields.filter((f) => f.status === "rejected").length
      const edited = fields.filter((f) => f.status === "edited").length

      return { pending, approved, rejected, edited, total: fields.length }
    },
    [documents],
  )

  const getOverallStats = useCallback(() => {
    const pendingDocs = documents.filter((doc) => doc.extractedFields.some((field) => field.status === "pending"))
    const highPriorityDocs = documents.filter((doc) => doc.priority === "High")
    const totalFields = documents.reduce((acc, doc) => acc + doc.extractedFields.length, 0)
    const approvedFields = documents.reduce(
      (acc, doc) => acc + doc.extractedFields.filter((f) => f.status === "approved").length,
      0,
    )

    return {
      pendingDocuments: pendingDocs.length,
      highPriorityDocuments: highPriorityDocs.length,
      totalFields,
      approvedFields,
      completionRate: totalFields > 0 ? Math.round((approvedFields / totalFields) * 100) : 0,
    }
  }, [documents])

  return {
    documents,
    setDocuments,
    selectedDocuments,
    isLoading,
    setIsLoading,
    updateFieldStatus,
    bulkUpdateDocument,
    bulkUpdateDocuments,
    toggleDocumentSelection,
    clearSelection,
    getDocumentStats,
    getOverallStats,
  }
}
