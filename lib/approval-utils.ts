export interface ApprovalFilters {
  documentType?: string
  confidence?: "high" | "medium" | "low"
  priority?: "High" | "Medium" | "Low"
  dateFrom?: string
  dateTo?: string
  reviewer?: string
  status?: "pending" | "approved" | "rejected" | "all"
}

export function filterDocuments(documents: any[], filters: ApprovalFilters) {
  return documents.filter((doc) => {
    // Document type filter
    if (filters.documentType && doc.documentType !== filters.documentType) {
      return false
    }

    // Confidence filter
    if (filters.confidence) {
      const confidence = doc.avgConfidence
      switch (filters.confidence) {
        case "high":
          if (confidence < 90) return false
          break
        case "medium":
          if (confidence < 70 || confidence >= 90) return false
          break
        case "low":
          if (confidence >= 70) return false
          break
      }
    }

    // Priority filter
    if (filters.priority && doc.priority !== filters.priority) {
      return false
    }

    // Date range filter
    if (filters.dateFrom || filters.dateTo) {
      const docDate = new Date(doc.uploadDate)
      if (filters.dateFrom && docDate < new Date(filters.dateFrom)) {
        return false
      }
      if (filters.dateTo && docDate > new Date(filters.dateTo)) {
        return false
      }
    }

    // Reviewer filter
    if (filters.reviewer && doc.reviewerAssigned !== filters.reviewer) {
      return false
    }

    // Status filter
    if (filters.status && filters.status !== "all") {
      const hasFieldsWithStatus = doc.extractedFields.some((field: any) => field.status === filters.status)
      if (!hasFieldsWithStatus) return false
    }

    return true
  })
}

export function calculatePriority(
  confidence: number,
  documentType: string,
  daysOld: number,
): "High" | "Medium" | "Low" {
  // High priority conditions
  if (confidence < 70) return "High"
  if (documentType === "Capital Call" && daysOld > 2) return "High"
  if (documentType === "Quarterly Report" && daysOld > 5) return "High"

  // Medium priority conditions
  if (confidence < 85) return "Medium"
  if (daysOld > 7) return "Medium"

  return "Low"
}

export function formatConfidence(confidence: number): {
  label: string
  color: string
  bgColor: string
} {
  if (confidence >= 90) {
    return {
      label: "High",
      color: "text-green-700",
      bgColor: "bg-green-100",
    }
  } else if (confidence >= 70) {
    return {
      label: "Medium",
      color: "text-yellow-700",
      bgColor: "bg-yellow-100",
    }
  } else {
    return {
      label: "Low",
      color: "text-red-700",
      bgColor: "bg-red-100",
    }
  }
}

export function generateApprovalReport(documents: any[]) {
  const totalDocuments = documents.length
  const totalFields = documents.reduce((acc, doc) => acc + doc.extractedFields.length, 0)

  const fieldsByStatus = documents.reduce(
    (acc, doc) => {
      doc.extractedFields.forEach((field: any) => {
        acc[field.status] = (acc[field.status] || 0) + 1
      })
      return acc
    },
    {} as Record<string, number>,
  )

  const avgConfidence = Math.round(documents.reduce((acc, doc) => acc + doc.avgConfidence, 0) / totalDocuments)

  const documentsByType = documents.reduce(
    (acc, doc) => {
      acc[doc.documentType] = (acc[doc.documentType] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return {
    totalDocuments,
    totalFields,
    fieldsByStatus,
    avgConfidence,
    documentsByType,
    completionRate: totalFields > 0 ? Math.round(((fieldsByStatus.approved || 0) / totalFields) * 100) : 0,
  }
}
