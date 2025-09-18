import { Suspense } from "react"
import { CompanyHeader } from "@/components/portfolio/company-header"
import { CompanyMetrics } from "@/components/portfolio/company-metrics"
import { CompanyPerformance } from "@/components/portfolio/company-performance"
import { CompanyFinancials } from "@/components/portfolio/company-financials"
import { CompanyActivity } from "@/components/portfolio/company-activity"
import { CompanyDocuments } from "@/components/portfolio/company-documents"

interface CompanyDetailPageProps {
  params: {
    companyId: string
  }
}

export default function CompanyDetailPage({ params }: CompanyDetailPageProps) {
  return (
    <div className="space-y-6 p-6">
      {/* Company Header */}
      <Suspense fallback={<div className="h-40 surface-bg rounded-lg animate-pulse" />}>
        <CompanyHeader companyId={params.companyId} />
      </Suspense>

      {/* Key Metrics */}
      <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
        <CompanyMetrics companyId={params.companyId} />
      </Suspense>

      {/* Performance & Financials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense fallback={<div className="h-80 surface-bg rounded-lg animate-pulse" />}>
          <CompanyPerformance companyId={params.companyId} />
        </Suspense>
        <Suspense fallback={<div className="h-80 surface-bg rounded-lg animate-pulse" />}>
          <CompanyFinancials companyId={params.companyId} />
        </Suspense>
      </div>

      {/* Activity & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
          <CompanyActivity companyId={params.companyId} />
        </Suspense>
        <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
          <CompanyDocuments companyId={params.companyId} />
        </Suspense>
      </div>
    </div>
  )
}
