import { Suspense } from "react"
import { EnhancedPortfolioFundHeader } from "@/components/funds/enhanced-portfolio-fund-header"
import { PortfolioFundTabs } from "@/components/funds/portfolio-fund-tabs"

interface PortfolioFundPageProps {
  params: {
    fundId: string
  }
}

export default function PortfolioFundPage({ params }: PortfolioFundPageProps) {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8 p-4 border border-dashed border-gray-200/60 rounded-xl bg-gradient-to-r from-transparent to-gray-50/30 shadow-sm hover:border-gray-300/70 hover:shadow-md transition-all duration-300">
        <Suspense fallback={<div className="h-32 surface-bg rounded-lg animate-pulse" />}>
          <EnhancedPortfolioFundHeader fundId={params.fundId} />
        </Suspense>
      </div>

      <div className="p-4 border border-solid border-gray-200/40 rounded-xl bg-gradient-to-br from-white/60 to-gray-50/30 shadow-inner hover:border-gray-300/60 hover:shadow-lg transition-all duration-350">
        <Suspense fallback={<div className="h-96 surface-bg rounded-lg animate-pulse" />}>
          <PortfolioFundTabs fundId={params.fundId} />
        </Suspense>
      </div>
    </div>
  )
}
