import { Suspense } from "react"
import { DocumentUpload } from "@/components/documents/document-upload"
import { UploadHistory } from "@/components/documents/upload-history"
import { AIProcessingStatus } from "@/components/documents/ai-processing-status"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DocumentUploadPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm">
        <Link href="/documents" className="text-[rgb(var(--text-secondary))] hover:brand-text">
          <ArrowLeft className="h-4 w-4 inline mr-1" />
          Back to Documents
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold brand-text font-serif">Upload Documents</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Upload and process documents with AI-powered analysis and categorization
        </p>
      </div>

      {/* Upload Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DocumentUpload />
        <AIProcessingStatus />
      </div>

      {/* Upload History */}
      <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
        <UploadHistory />
      </Suspense>
    </div>
  )
}
