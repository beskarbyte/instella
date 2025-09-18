"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Eye, Clock, AlertTriangle } from "lucide-react"
import Link from "next/link"

interface PendingDocument {
  id: string
  fileName: string
  documentType: string
  extractedFields: number
  avgConfidence: number
  priority: "High" | "Medium" | "Low"
  uploadDate: string
  reviewerAssigned?: string
  daysOld: number
}

export function ApprovalQueue() {
  const pendingDocs: PendingDocument[] = [
    {
      id: "1",
      fileName: "Q3_Financial_Report.pdf",
      documentType: "Quarterly Report",
      extractedFields: 24,
      avgConfidence: 86,
      priority: "High",
      uploadDate: "2024-01-15",
      reviewerAssigned: "Sarah Chen",
      daysOld: 3,
    },
    {
      id: "2",
      fileName: "TechCorp_Valuation.xlsx",
      documentType: "Valuation Report",
      extractedFields: 8,
      avgConfidence: 73,
      priority: "Medium",
      uploadDate: "2024-01-14",
      daysOld: 4,
    },
    {
      id: "3",
      fileName: "Fund_IV_Capital_Call.pdf",
      documentType: "Capital Call",
      extractedFields: 12,
      avgConfidence: 92,
      priority: "High",
      uploadDate: "2024-01-13",
      daysOld: 5,
    },
    {
      id: "4",
      fileName: "HealthTech_Annual_2023.pdf",
      documentType: "Annual Report",
      extractedFields: 31,
      avgConfidence: 67,
      priority: "Medium",
      uploadDate: "2024-01-12",
      daysOld: 6,
    },
    {
      id: "5",
      fileName: "Portfolio_Summary_Q4.xlsx",
      documentType: "Portfolio Summary",
      extractedFields: 15,
      avgConfidence: 89,
      priority: "Low",
      uploadDate: "2024-01-11",
      daysOld: 7,
    },
  ]

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "bg-green-500"
    if (confidence >= 70) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[rgb(var(--primary))] flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Pending Approval Documents
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              Bulk Actions
            </Button>
            <Button size="sm" className="bg-[rgb(var(--primary))] hover:bg-[rgb(var(--primary-light))]">
              Approve All High Confidence
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Fields</TableHead>
              <TableHead>Avg Confidence</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Reviewer</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingDocs.map((doc) => (
              <TableRow key={doc.id} className="hover:bg-[rgb(var(--surface))]">
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                    <div>
                      <span className="font-medium">{doc.fileName}</span>
                      {doc.avgConfidence < 70 && <AlertTriangle className="h-3 w-3 text-yellow-500 inline ml-1" />}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{doc.documentType}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{doc.extractedFields} fields</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${getConfidenceColor(doc.avgConfidence)}`} />
                    <span>{doc.avgConfidence}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getPriorityVariant(doc.priority) as any}>{doc.priority}</Badge>
                </TableCell>
                <TableCell className="text-[rgb(var(--text-secondary))]">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{doc.daysOld} days</span>
                  </div>
                </TableCell>
                <TableCell>
                  {doc.reviewerAssigned ? (
                    <span className="text-sm">{doc.reviewerAssigned}</span>
                  ) : (
                    <span className="text-sm text-[rgb(var(--text-secondary))]">Unassigned</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Link href={`/documents/approval/${doc.id}`}>
                      <Button size="sm" className="bg-[rgb(var(--primary))] hover:bg-[rgb(var(--primary-light))]">
                        <Eye className="h-3 w-3 mr-1" />
                        Review
                      </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
