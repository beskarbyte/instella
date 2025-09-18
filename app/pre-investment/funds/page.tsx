import type { Metadata } from "next"
import { FundSelectionOverview } from "@/components/fund-selection/fund-selection-overview"
import { FundPipeline } from "@/components/fund-selection/fund-pipeline"
import { DueDiligenceRepository } from "@/components/fund-selection/due-diligence-repository"

export const metadata: Metadata = {
  title: "Fund Selection - InStella",
  description: "Pre-investment fund selection and due diligence workflow",
}

export default function FundSelectionPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <h1 className="text-3xl font-bold brand-text font-serif">Fund Selection</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          Comprehensive due diligence workflows and fund evaluation frameworks
        </p>
      </div>

      <div className="p-4 border-2 border-transparent bg-gradient-to-r from-amber-100/20 via-transparent to-amber-100/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-100/30 hover:via-gray-50/20 hover:to-amber-100/30">
        <FundSelectionOverview />
      </div>

      <div className="p-5 border border-dotted border-gray-300/50 rounded-2xl bg-white/40 shadow-md hover:border-amber-200/70 hover:shadow-lg transition-all duration-400">
        <FundPipeline />
      </div>

      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <DueDiligenceRepository />
      </div>
    </div>
  )
}
