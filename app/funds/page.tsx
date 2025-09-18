import { Suspense } from "react"
import { FundManagementHeader } from "@/components/funds/fund-management-header"
import { FundKPICards } from "@/components/funds/fund-kpi-cards"
import { PerformanceOverview } from "@/components/funds/performance-overview"
import { RiskComplianceMonitor } from "@/components/funds/risk-compliance-monitor"
import { VintagePerformance } from "@/components/funds/vintage-performance"
import { OperationalHealth } from "@/components/funds/operational-health"
import { ActiveFundPortfolio } from "@/components/funds/active-fund-portfolio"
import { DocumentCenter } from "@/components/funds/document-center"

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-80 bg-gray-100 rounded-lg animate-pulse" />
      ))}
    </div>
  )
}

export default function FundsPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header with Filters */}
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <FundManagementHeader />
      </div>

      {/* Top KPI Cards */}
      <div className="p-4 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <FundKPICards />
        </Suspense>
      </div>

      {/* Main Dashboard Grid (2x2) */}
      <div className="p-5 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Left - Performance Overview */}
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <PerformanceOverview />
          </Suspense>

          {/* Top Right - Risk & Compliance */}
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <RiskComplianceMonitor />
          </Suspense>

          {/* Bottom Left - Vintage Performance */}
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <VintagePerformance />
          </Suspense>

          {/* Bottom Right - Operational Health */}
          <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
            <OperationalHealth />
          </Suspense>
        </div>
      </div>

      {/* Active Fund Portfolio Table */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<div className="h-80 surface-bg rounded-lg animate-pulse" />}>
          <ActiveFundPortfolio />
        </Suspense>
      </div>

      {/* Document Center & Data Management */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
          <DocumentCenter />
        </Suspense>
      </div>
    </div>
  )
}
