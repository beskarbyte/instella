import { Suspense } from "react"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { PortfolioAllocation } from "@/components/dashboard/portfolio-allocation"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { TopPerformers } from "@/components/dashboard/top-performers"
import { ChatWidget } from "@/components/chat/chat-widget"
import { DateSelector } from "@/components/dashboard/date-selector"
import { FundPortfolioInsights } from "@/components/dashboard/fund-portfolio-insights"
import { LPInvestmentPipeline } from "@/components/dashboard/lp-investment-pipeline"
import { FundGovernanceCompliance } from "@/components/dashboard/fund-governance-compliance"

function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-24 surface-bg rounded-lg animate-pulse" />
      ))}
    </div>
  )
}

function ChartSkeleton() {
  return <div className="h-80 surface-bg rounded-lg animate-pulse" />
}

function SectionSkeleton() {
  return <div className="h-96 surface-bg rounded-lg animate-pulse" />
}

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Welcome Header */}
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold brand-text font-serif">Portfolio Dashboard</h1>
            <p className="text-[rgb(var(--text-secondary))] mt-2">Welcome back, John.</p>
          </div>
          <div className="flex-shrink-0">
            <DateSelector />
          </div>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="p-4 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <Suspense fallback={<MetricsSkeleton />}>
          <MetricsCards />
        </Suspense>
      </div>

      {/* Portfolio Allocation & Performance */}
      <div className="p-5 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Suspense fallback={<ChartSkeleton />}>
            <PortfolioAllocation />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <TopPerformers />
          </Suspense>
        </div>
      </div>

      <div className="p-4 border border-solid border-emerald-200/40 rounded-xl bg-gradient-to-br from-emerald-50/30 to-white/60 shadow-md hover:border-emerald-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<SectionSkeleton />}>
          <FundPortfolioInsights />
        </Suspense>
      </div>

      <div className="p-4 border border-dashed border-blue-200/50 rounded-xl bg-gradient-to-r from-blue-50/20 to-slate-50/30 shadow-md hover:border-blue-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<SectionSkeleton />}>
          <LPInvestmentPipeline />
        </Suspense>
      </div>

      <div className="p-4 border border-dotted border-purple-200/50 rounded-xl bg-gradient-to-br from-purple-50/20 to-gray-50/30 shadow-md hover:border-purple-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<SectionSkeleton />}>
          <FundGovernanceCompliance />
        </Suspense>
      </div>

      {/* Recent Activity */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
          <RecentActivity />
        </div>
      </div>

      {/* Floating Chat Widget */}
      <ChatWidget />
    </div>
  )
}
