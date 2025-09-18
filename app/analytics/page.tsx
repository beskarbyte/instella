import { Suspense } from "react"
import { AnalyticsOverview } from "@/components/analytics/analytics-overview"
import { PerformanceAnalytics } from "@/components/analytics/performance-analytics"
import { RiskAnalytics } from "@/components/analytics/risk-analytics"
import { SectorAnalytics } from "@/components/analytics/sector-analytics"
import { AIInsights } from "@/components/analytics/ai-insights"
import { CustomReports } from "@/components/analytics/custom-reports"

function AnalyticsSkeleton() {
  return <div className="h-80 surface-bg rounded-lg animate-pulse" />
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <h1 className="text-3xl font-bold brand-text font-serif">Advanced Analytics</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Comprehensive portfolio analytics with AI-powered insights and predictive modeling
        </p>
      </div>

      {/* Analytics Overview */}
      <div className="p-4 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <Suspense fallback={<AnalyticsSkeleton />}>
          <AnalyticsOverview />
        </Suspense>
      </div>

      {/* Performance Analytics */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<AnalyticsSkeleton />}>
          <PerformanceAnalytics />
        </Suspense>
      </div>

      {/* Risk & Sector Analytics */}
      <div className="p-5 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Suspense fallback={<AnalyticsSkeleton />}>
            <RiskAnalytics />
          </Suspense>
          <Suspense fallback={<AnalyticsSkeleton />}>
            <SectorAnalytics />
          </Suspense>
        </div>
      </div>

      {/* AI Insights & Custom Reports */}
      <div className="p-4 border border-dashed border-gray-200/50 rounded-xl bg-gradient-to-r from-gray-50/20 to-transparent shadow-sm hover:border-gray-300/60 hover:shadow-md transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Suspense fallback={<AnalyticsSkeleton />}>
            <AIInsights />
          </Suspense>
          <Suspense fallback={<AnalyticsSkeleton />}>
            <CustomReports />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
