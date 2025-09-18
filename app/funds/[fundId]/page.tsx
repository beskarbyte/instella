import { Suspense } from "react"
import { FundDocumentHeader } from "@/components/funds/fund-document-header"
import { FundDocumentContent } from "@/components/funds/fund-document-content"
import { FundScoringSidebar } from "@/components/funds/fund-scoring-sidebar"

interface FundDetailPageProps {
  params: {
    fundId: string
  }
}

export default function FundDetailPage({ params }: FundDetailPageProps) {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <FundDocumentHeader fundId={params.fundId} />
        </Suspense>
      </div>

      <div className="p-5 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <div className="flex gap-6">
          {/* Main Content Area (75%) */}
          <div className="flex-1">
            <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
              <FundDocumentContent fundId={params.fundId} />
            </Suspense>
          </div>

          {/* Scoring Sidebar (25%) */}
          <div className="w-80 flex-shrink-0">
            <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
              <FundScoringSidebar fundId={params.fundId} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
