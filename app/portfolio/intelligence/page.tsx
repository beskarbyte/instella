import type { Metadata } from "next"
import { CompanyIntelligenceOverview } from "@/components/intelligence/company-intelligence-overview"
import { NarrativeAnalysis } from "@/components/intelligence/narrative-analysis"
import { RiskSignals } from "@/components/intelligence/risk-signals"
import { CompanyInsights } from "@/components/intelligence/company-insights"
import { ExternalDataIntegration } from "@/components/intelligence/external-data-integration"

export const metadata: Metadata = {
  title: "Company Intelligence - InStella",
  description: "AI-powered portfolio company analysis and insights",
}

export default function CompanyIntelligencePage() {
  return (
    <div className="space-y-6 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold brand-text font-serif">Company Intelligence</h1>
        <p className="text-[rgb(var(--text-secondary))] mt-2">
          AI-powered narrative analysis and insights from portfolio company updates
        </p>
      </div>

      <CompanyIntelligenceOverview />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NarrativeAnalysis />
        <RiskSignals />
      </div>
      <CompanyInsights />
      <ExternalDataIntegration />
    </div>
  )
}
