import { Suspense } from "react"
import { DocumentsOverview } from "@/components/documents/documents-overview"
import { DocumentsFilters } from "@/components/documents/documents-filters"
import { DocumentsGrid } from "@/components/documents/documents-grid"
import { DocumentsMetrics } from "@/components/documents/documents-metrics"
import { Button } from "@/components/ui/button"
import { Upload, Plus } from "lucide-react"
import Link from "next/link"

function DocumentsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(9)].map((_, i) => (
        <div key={i} className="h-64 surface-bg rounded-lg animate-pulse" />
      ))}
    </div>
  )
}

export default function DocumentsPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <div>
          <h1 className="text-3xl font-bold brand-text font-serif">Document Management</h1>
          <p className="text-[rgb(var(--text-secondary))] mt-2">
            AI-powered document processing and analysis across your portfolio
          </p>
        </div>
        <div className="flex space-x-3">
          <Link href="/documents/upload">
            <Button className="brand-primary text-white">
              <Upload className="h-4 w-4 mr-2" />
              Upload Documents
            </Button>
          </Link>
          <Button variant="outline" className="brand-border bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            New Folder
          </Button>
        </div>
      </div>

      {/* Document Metrics */}
      <div className="p-4 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <DocumentsMetrics />
        </Suspense>
      </div>

      {/* Documents Overview Charts */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<div className="h-80 surface-bg rounded-lg animate-pulse" />}>
          <DocumentsOverview />
        </Suspense>
      </div>

      {/* Filters */}
      <div className="p-4 border border-dashed border-gray-200/50 rounded-xl bg-gradient-to-r from-gray-50/20 to-transparent shadow-sm hover:border-gray-300/60 hover:shadow-md transition-all duration-300">
        <DocumentsFilters />
      </div>

      {/* Documents Grid */}
      <div className="p-5 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <Suspense fallback={<DocumentsSkeleton />}>
          <DocumentsGrid />
        </Suspense>
      </div>
    </div>
  )
}
