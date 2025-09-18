import type { Metadata } from "next"
import { DealPipelineOverview } from "@/components/deals/deal-pipeline-overview"
import { DealKanban } from "@/components/deals/deal-kanban"
import { DealFilters } from "@/components/deals/deal-filters"
import { DocumentAssetsPanel } from "@/components/deals/document-assets-panel"

export const metadata: Metadata = {
  title: "Deal Pipeline - InStella",
  description: "Pre-investment deal pipeline and analysis",
}

export default function DealPipelinePage() {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold brand-text font-serif">Deal Pipeline</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          AI-powered pitch deck analysis and investment opportunity evaluation
        </p>
      </div>

      <DealPipelineOverview />
      <DealFilters />

      <div className="w-full">
        <DealKanban />
      </div>

      <DocumentAssetsPanel />
    </div>
  )
}
