import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Share, ExternalLink } from "lucide-react"
import Link from "next/link"

interface FundHeaderProps {
  fundId: string
}

// Mock fund data - in real app this would come from API
const getFundData = (fundId: string) => {
  const funds: Record<string, any> = {
    "1": {
      name: "Silverstone Capital V",
      vintage: "2024",
      strategy: "Early Stage Tech",
      status: "Pipeline - Initial Review",
      committed: "$150M",
      deployed: "$0M",
      nav: "$150M",
      irr: 0,
      multiple: 1.0,
      companies: 0,
      gp: "Silverstone Capital Partners",
      inception: "Expected Q2 2024",
      term: "10 years",
      description:
        "An early-stage technology fund focused on B2B SaaS companies with strong product-market fit and experienced founding teams.",
    },
    "2": {
      name: "HealthCare Growth Partners",
      vintage: "2024",
      strategy: "Healthcare Growth",
      status: "Pipeline - Initial Review",
      committed: "$200M",
      deployed: "$0M",
      nav: "$200M",
      irr: 0,
      multiple: 1.0,
      companies: 0,
      gp: "HealthCare Growth Partners",
      inception: "Expected Q3 2024",
      term: "10 years",
      description:
        "A healthcare-focused growth equity fund targeting companies with proven business models and strong market positions.",
    },
    "3": {
      name: "Climate Innovation Fund",
      vintage: "2024",
      strategy: "Climate Tech",
      status: "Pipeline - Due Diligence",
      committed: "$100M",
      deployed: "$0M",
      nav: "$100M",
      irr: 0,
      multiple: 1.0,
      companies: 0,
      gp: "Climate Innovation Partners",
      inception: "Expected Q4 2024",
      term: "10 years",
      description:
        "A climate technology fund focused on companies developing solutions for carbon reduction and environmental sustainability.",
    },
    "4": {
      name: "AI Frontier Ventures",
      vintage: "2024",
      strategy: "AI/ML Focus",
      status: "Pipeline - Investment Committee",
      committed: "$250M",
      deployed: "$0M",
      nav: "$250M",
      irr: 0,
      multiple: 1.0,
      companies: 0,
      gp: "AI Frontier Partners",
      inception: "Expected Q1 2024",
      term: "10 years",
      description:
        "An artificial intelligence and machine learning focused fund targeting companies at the forefront of AI innovation.",
    },
    "5": {
      name: "Global Growth Partners",
      vintage: "2024",
      strategy: "Growth Equity",
      status: "Pipeline - Final Decision",
      committed: "$300M",
      deployed: "$0M",
      nav: "$300M",
      irr: 0,
      multiple: 1.0,
      companies: 0,
      gp: "Global Growth Partners",
      inception: "Expected Q1 2024",
      term: "10 years",
      description:
        "A global growth equity fund focused on scaling technology companies with proven business models and strong growth potential.",
    },
    // Keep the original fund for existing links
    "techgrowth-iii": {
      name: "TechGrowth Fund III",
      vintage: "2021",
      strategy: "Growth Equity",
      status: "Active",
      committed: "$250M",
      deployed: "$180M",
      nav: "$312M",
      irr: 24.5,
      multiple: 2.8,
      companies: 12,
      gp: "TechGrowth Partners",
      inception: "March 2021",
      term: "10 years",
      description:
        "A growth equity fund focused on B2B software companies with proven product-market fit and strong unit economics.",
    },
  }
  return funds[fundId] || funds["techgrowth-iii"]
}

export function FundHeader({ fundId }: FundHeaderProps) {
  const fund = getFundData(fundId)

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm">
        <Link
          href="/funds"
          className="text-[rgb(var(--text-secondary))] hover:brand-text transition-colors flex items-center"
        >
          <ArrowLeft className="h-4 w-4 mr-1 text-gray-600" />
          Back to Funds
        </Link>
      </div>

      {/* Enhanced Fund Header */}
      <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-white via-gray-50/50 to-blue-50/30">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-6 flex-1">
              {/* Title and Description */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl lg:text-4xl font-bold brand-text font-serif">{fund.name}</h1>
                  <ExternalLink className="h-5 w-5 text-gray-500" />
                </div>
                <p className="text-[rgb(var(--text-secondary))] text-lg">
                  {fund.gp} • Vintage {fund.vintage} • {fund.term}
                </p>
                <p className="text-gray-600 max-w-2xl leading-relaxed">{fund.description}</p>
              </div>

              {/* Status Badges */}
              <div className="flex items-center gap-3 flex-wrap">
                <Badge className="bg-blue-100 text-blue-800 px-3 py-1">{fund.strategy}</Badge>
                <Badge className="bg-green-100 text-green-800 px-3 py-1">{fund.status}</Badge>
                <Badge variant="outline" className="px-3 py-1">
                  {fund.companies} portfolio companies
                </Badge>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 pt-4 border-t border-gray-200/50">
                <div className="space-y-1">
                  <p className="text-sm text-[rgb(var(--text-secondary))] font-medium">Committed</p>
                  <p className="text-xl lg:text-2xl font-bold brand-text">{fund.committed}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-[rgb(var(--text-secondary))] font-medium">Deployed</p>
                  <p className="text-xl lg:text-2xl font-bold brand-text">{fund.deployed}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-[rgb(var(--text-secondary))] font-medium">Current NAV</p>
                  <p className="text-xl lg:text-2xl font-bold brand-text">{fund.nav}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-[rgb(var(--text-secondary))] font-medium">IRR</p>
                  <p className="text-xl lg:text-2xl font-bold text-green-600">{fund.irr}%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-[rgb(var(--text-secondary))] font-medium">Multiple</p>
                  <p className="text-xl lg:text-2xl font-bold brand-text">{fund.multiple}x</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-row lg:flex-col gap-3 lg:items-end">
              <Button variant="outline" className="flex items-center gap-2 bg-white/80 backdrop-blur-sm">
                <Share className="h-4 w-4 text-gray-600" />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-white/80 backdrop-blur-sm">
                <Download className="h-4 w-4 text-gray-600" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
