import { Suspense } from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { CollectionStats } from "@/components/collection/collection-stats"
import { DocumentTimeline } from "@/components/collection/document-timeline"
import { SourcePerformance } from "@/components/collection/source-performance"
import { ProcessingPipeline } from "@/components/collection/processing-pipeline"

export default function DocumentMonitoringPage() {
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
        <h1 className="text-3xl font-bold brand-text font-serif">Document Monitoring</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Monitor document collection, processing status, and delivery timelines across all sources
        </p>
      </div>

      {/* Collection Dashboard */}
      <div className="space-y-6">
        {/* Collection Stats Overview */}
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <CollectionStats />
        </Suspense>

        {/* Document Timeline */}
        <Suspense fallback={<div className="h-64 surface-bg rounded-lg animate-pulse" />}>
          <DocumentTimeline />
        </Suspense>

        {/* Source Performance and Processing Pipeline */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <SourcePerformance />
          </Suspense>
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <ProcessingPipeline />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
