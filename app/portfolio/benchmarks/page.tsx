import type { Metadata } from "next"
import { BenchmarkHeader } from "@/components/benchmarks/benchmark-header"
import { BenchmarkFilters } from "@/components/benchmarks/benchmark-filters"
import { SectorOverviewCards } from "@/components/benchmarks/sector-overview-cards"
import { ComprehensiveDeepDive } from "@/components/benchmarks/comprehensive-deep-dive"
import { ValueCreationTracker } from "@/components/benchmarks/value-creation-tracker"
import { AlternativeMetrics } from "@/components/benchmarks/alternative-metrics"

export const metadata: Metadata = {
  title: "Industry Benchmarks - InStella",
  description: "Comprehensive portfolio performance benchmarking and value creation analysis",
}

export default function IndustryBenchmarksPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <BenchmarkHeader />
      </div>

      <div className="p-4 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <BenchmarkFilters />
      </div>

      <div className="p-5 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <SectorOverviewCards />
      </div>

      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <ComprehensiveDeepDive />
      </div>

      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <ValueCreationTracker />
      </div>

      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <AlternativeMetrics />
      </div>
    </div>
  )
}
