import { Suspense } from "react"
import { PortfolioOverview } from "@/components/portfolio/portfolio-overview"
import { PortfolioFilters } from "@/components/portfolio/portfolio-filters"
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid"
import { PortfolioMetrics } from "@/components/portfolio/portfolio-metrics"

function PortfolioSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(9)].map((_, i) => (
        <div key={i} className="h-80 surface-bg rounded-lg animate-pulse" />
      ))}
    </div>
  )
}

export default function PortfolioPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <h1 className="text-3xl font-bold brand-text font-serif">Portfolio Companies</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Monitor and analyze performance across your entire portfolio
        </p>
      </div>

      {/* Portfolio Metrics */}
      <div className="p-4 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <PortfolioMetrics />
        </Suspense>
      </div>

      {/* Portfolio Overview Charts */}
      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<div className="h-80 surface-bg rounded-lg animate-pulse" />}>
          <PortfolioOverview />
        </Suspense>
      </div>

      {/* Filters */}
      <div className="p-4 border border-dashed border-gray-200/50 rounded-xl bg-gradient-to-r from-gray-50/20 to-transparent shadow-sm hover:border-gray-300/60 hover:shadow-md transition-all duration-300">
        <PortfolioFilters />
      </div>

      {/* Portfolio Grid */}
      <div className="p-5 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <Suspense fallback={<PortfolioSkeleton />}>
          <PortfolioGrid />
        </Suspense>
      </div>
    </div>
  )
}
