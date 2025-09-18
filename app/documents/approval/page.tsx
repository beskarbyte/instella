import { Suspense } from "react"
import { ApprovalStats } from "@/components/approval/approval-stats"
import { ApprovalFilters } from "@/components/approval/approval-filters"
import { ApprovalQueue } from "@/components/approval/approval-queue"
import { Button } from "@/components/ui/button"
import { RefreshCw, Settings } from "lucide-react"

function ApprovalSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 surface-bg rounded-lg animate-pulse" />
      ))}
    </div>
  )
}

export default function ApprovalQueuePage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold brand-text font-serif">Data Approval Queue</h1>
          <p className="text-[rgb(var(--text-secondary))] mt-2">
            Review and approve AI-extracted data from uploaded documents
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="brand-border bg-transparent">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" className="brand-border bg-transparent">
            <Settings className="h-4 w-4 mr-2" />
            Queue Settings
          </Button>
        </div>
      </div>

      {/* Approval Stats */}
      <Suspense
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-24 surface-bg rounded-lg animate-pulse" />
            <div className="h-24 surface-bg rounded-lg animate-pulse" />
            <div className="h-24 surface-bg rounded-lg animate-pulse" />
          </div>
        }
      >
        <ApprovalStats />
      </Suspense>

      {/* Filters */}
      <ApprovalFilters />

      {/* Approval Queue Table */}
      <Suspense fallback={<ApprovalSkeleton />}>
        <ApprovalQueue />
      </Suspense>
    </div>
  )
}
