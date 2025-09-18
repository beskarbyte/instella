import { Suspense } from "react"
import { PortfolioExposureHeader } from "@/components/portfolio/portfolio-exposure-header"
import { NetworkVisualization } from "@/components/portfolio/network-visualization"
import { ExposureMetrics } from "@/components/portfolio/exposure-metrics"
import { RiskAnalysis } from "@/components/portfolio/risk-analysis"

export default function PortfolioExposurePage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <h1 className="text-3xl font-bold brand-text font-serif">Portfolio Exposure Analysis</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Interactive ownership network and risk exposure monitoring across your investment portfolio
        </p>
      </div>

      {/* Portfolio Exposure Header */}
      <Suspense fallback={<div>Loading exposure metrics...</div>}>
        <PortfolioExposureHeader />
      </Suspense>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Visualization - Takes up 2/3 of the space */}
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Loading network visualization...</div>}>
            <NetworkVisualization />
          </Suspense>
        </div>

        {/* Risk Analysis Sidebar - Takes up 1/3 of the space */}
        <div className="space-y-6">
          <Suspense fallback={<div>Loading exposure metrics...</div>}>
            <ExposureMetrics />
          </Suspense>

          <Suspense fallback={<div>Loading risk analysis...</div>}>
            <RiskAnalysis />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
