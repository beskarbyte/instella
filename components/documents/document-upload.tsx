"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, X, CheckCircle, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"

interface UploadedFile {
  id: string
  name: string
  size: string
  type: string
  status: "uploading" | "uploaded" | "processing" | "complete" | "pending-approval"
  approvalRequired?: boolean
  extractedFields?: number
  confidence?: number
}

export function DocumentUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isButtonActive, setIsButtonActive] = useState(false)

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const newFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: file.type,
        status: "uploading",
      }
      setUploadedFiles((prev) => [...prev, newFile])

      // Simulate upload process
      setTimeout(() => {
        setUploadedFiles((prev) => prev.map((f) => (f.id === newFile.id ? { ...f, status: "uploaded" } : f)))
      }, 1000)

      setTimeout(() => {
        setUploadedFiles((prev) => prev.map((f) => (f.id === newFile.id ? { ...f, status: "processing" } : f)))
      }, 2000)

      setTimeout(() => {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? {
                  ...f,
                  status: "pending-approval",
                  approvalRequired: true,
                  extractedFields: Math.floor(Math.random() * 20) + 5,
                  confidence: Math.floor(Math.random() * 30) + 70,
                }
              : f,
          ),
        )
      }, 4000)
    })
  }

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const getStatusIcon = (file: UploadedFile) => {
    switch (file.status) {
      case "complete":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "pending-approval":
        return <Clock className="h-5 w-5 text-yellow-600" />
      case "processing":
        return <div className="h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      default:
        return null
    }
  }

  const getStatusText = (file: UploadedFile) => {
    switch (file.status) {
      case "pending-approval":
        return `Pending Approval • ${file.extractedFields} fields • ${file.confidence}% confidence`
      case "complete":
        return "Processing Complete"
      case "processing":
        return "AI Processing..."
      case "uploaded":
        return "Uploaded"
      case "uploading":
        return "Uploading..."
      default:
        return ""
    }
  }

  const handleFileInputClick = () => {
    setIsButtonActive(true)
    document.getElementById("file-upload")?.click()
    // Reset button state after a short delay
    setTimeout(() => setIsButtonActive(false), 200)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files)
      // Reset the input value to allow selecting the same file again
      e.target.value = ""
    }
  }

  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Upload Documents</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">
          Upload documents for AI-powered analysis and categorization
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center p-8 border-2 border-dashed border-[rgb(var(--border))] rounded-lg hover:border-[rgb(var(--primary))] hover:bg-[rgb(var(--surface))] transition-all duration-200">
          <Upload className="h-12 w-12 mx-auto mb-4 text-[rgb(var(--text-secondary))]" />
          <h3 className="text-lg font-medium brand-text mb-2">Upload Documents</h3>
          <p className="text-sm text-[rgb(var(--text-secondary))] mb-4">
            Drag and drop anywhere on the screen or click to upload
            <br />
            Supports PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX up to 50MB
          </p>
          <Button
            className={`brand-primary text-white transition-all duration-200 transform ${
              isButtonActive ? "scale-95 shadow-inner" : "hover:scale-105 hover:shadow-lg active:scale-95"
            }`}
            onClick={handleFileInputClick}
            onMouseDown={() => setIsButtonActive(true)}
            onMouseUp={() => setTimeout(() => setIsButtonActive(false), 100)}
            onMouseLeave={() => setIsButtonActive(false)}
          >
            {isButtonActive ? "Opening..." : "Choose Files"}
          </Button>
          <input
            id="file-upload"
            type="file"
            multiple
            className="hidden"
            onChange={handleFileInputChange}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
            aria-label="Upload documents"
          />
        </div>

        {/* Document Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="document-type">Document Type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select document type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quarterly">Quarterly Report</SelectItem>
                <SelectItem value="annual">Annual Report</SelectItem>
                <SelectItem value="capital-call">Capital Call</SelectItem>
                <SelectItem value="valuation">Valuation Report</SelectItem>
                <SelectItem value="board">Board Materials</SelectItem>
                <SelectItem value="legal">Legal Documents</SelectItem>
                <SelectItem value="due-diligence">Due Diligence</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="source">Source</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="techgrowth">TechGrowth Fund III</SelectItem>
                <SelectItem value="healthcare">Healthcare Ventures</SelectItem>
                <SelectItem value="saas">SaaS Growth Fund</SelectItem>
                <SelectItem value="fintech">Fintech Opportunities</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input id="tags" placeholder="quarterly, performance, board..." />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" placeholder="Brief description of the document..." rows={3} />
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium brand-text">Uploaded Files</h4>
            {uploadedFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-3 surface-bg rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-[rgb(var(--text-secondary))]" />
                  <div>
                    <p className="font-medium brand-text">{file.name}</p>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">{file.size}</p>
                    <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">{getStatusText(file)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(file)}
                  {file.status === "pending-approval" && (
                    <Link href="/documents/approval">
                      <Button size="sm" variant="outline" className="text-xs bg-transparent">
                        Review
                      </Button>
                    </Link>
                  )}
                  {file.status !== "pending-approval" && file.status !== "processing" && (
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeFile(file.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Approval Workflow Notice */}
        {uploadedFiles.some((f) => f.status === "pending-approval") && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800">Approval Required</p>
                <p className="text-yellow-700 mt-1">
                  Some documents have completed AI processing and require manual review.
                  <Link href="/documents/approval" className="underline font-medium ml-1">
                    Go to Approval Queue
                  </Link>
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
