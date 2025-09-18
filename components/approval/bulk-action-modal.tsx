"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react"

interface BulkActionModalProps {
  isOpen: boolean
  onClose: () => void
  action: "approve" | "reject" | null
  selectedDocuments: Array<{
    id: string
    fileName: string
    extractedFields: number
    avgConfidence: number
  }>
  onConfirm: (action: "approve" | "reject", notes?: string) => void
}

export function BulkActionModal({ isOpen, onClose, action, selectedDocuments, onConfirm }: BulkActionModalProps) {
  const [notes, setNotes] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleConfirm = async () => {
    if (!action) return

    setIsProcessing(true)
    try {
      await onConfirm(action, notes)
      onClose()
      setNotes("")
    } finally {
      setIsProcessing(false)
    }
  }

  const totalFields = selectedDocuments.reduce((acc, doc) => acc + doc.extractedFields, 0)
  const avgConfidence = Math.round(
    selectedDocuments.reduce((acc, doc) => acc + doc.avgConfidence, 0) / selectedDocuments.length,
  )

  const getActionIcon = () => {
    if (action === "approve") {
      return <CheckCircle className="h-6 w-6 text-green-500" />
    } else if (action === "reject") {
      return <XCircle className="h-6 w-6 text-red-500" />
    }
    return null
  }

  const getActionColor = () => {
    return action === "approve" ? "text-green-600" : "text-red-600"
  }

  if (!action) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {getActionIcon()}
            <span className={getActionColor()}>Bulk {action === "approve" ? "Approve" : "Reject"} Documents</span>
          </DialogTitle>
          <DialogDescription>
            You are about to {action} {selectedDocuments.length} document
            {selectedDocuments.length > 1 ? "s" : ""} with a total of {totalFields} extracted fields.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Summary Stats */}
          <div className="p-3 bg-[rgb(var(--surface))] rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span>Documents:</span>
              <Badge variant="outline">{selectedDocuments.length}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span>Total Fields:</span>
              <Badge variant="outline">{totalFields}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span>Avg Confidence:</span>
              <Badge variant="outline">{avgConfidence}%</Badge>
            </div>
          </div>

          {/* Warning for low confidence */}
          {action === "approve" && avgConfidence < 80 && (
            <div className="flex items-start space-x-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800">Low Confidence Warning</p>
                <p className="text-yellow-700">
                  Some documents have low confidence scores. Consider reviewing individually.
                </p>
              </div>
            </div>
          )}

          {/* Document List */}
          <div className="max-h-32 overflow-y-auto">
            <div className="text-sm font-medium mb-2">Selected Documents:</div>
            <div className="space-y-1">
              {selectedDocuments.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded">
                  <span className="truncate">{doc.fileName}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[rgb(var(--text-secondary))]">{doc.extractedFields} fields</span>
                    <span className="text-[rgb(var(--text-secondary))]">•</span>
                    <span className="text-[rgb(var(--text-secondary))]">{doc.avgConfidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Review Notes {action === "reject" ? "(Required)" : "(Optional)"}
            </label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={`Add notes for this bulk ${action} action...`}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isProcessing}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={isProcessing || (action === "reject" && !notes.trim())}
            className={action === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}
          >
            {isProcessing ? "Processing..." : `${action === "approve" ? "Approve" : "Reject"} All`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
