"use client"

import { useState } from "react"
import { PortfolioPerformanceTab } from "./portfolio-performance-tab"
import { PortfolioOperationsTab } from "./portfolio-operations-tab"
import { PortfolioTeamStrategyTab } from "./portfolio-team-strategy-tab"
import { PortfolioComplianceTab } from "./portfolio-compliance-tab"
import { PortfolioCompanyTable } from "./portfolio-company-table"
import { PortfolioDocumentsTab } from "./portfolio-documents-tab"
import { PortfolioExposureTab } from "./portfolio-exposure-tab"

interface PortfolioFundTabsProps {
  fundId: string
}

export function PortfolioFundTabs({ fundId }: PortfolioFundTabsProps) {
  const [activeTab, setActiveTab] = useState("performance")

  const tabs = [
    { id: "performance", label: "Performance" },
    { id: "operations", label: "Operations" },
    { id: "team", label: "Team & Strategy" },
    { id: "compliance", label: "Compliance" },
    { id: "documents", label: "Documents" },
    { id: "portfolio", label: "Portfolio" },
    { id: "exposure", label: "Portfolio Exposure" },
  ]

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white border border-[#B5B5B6] rounded-lg p-1">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id ? "bg-[#35344B] text-white" : "bg-[#DCDDD] text-[#35344B] hover:bg-[#B5B5B6]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "performance" && <PortfolioPerformanceTab fundId={fundId} />}
        {activeTab === "operations" && <PortfolioOperationsTab fundId={fundId} />}
        {activeTab === "team" && <PortfolioTeamStrategyTab fundId={fundId} />}
        {activeTab === "compliance" && <PortfolioComplianceTab fundId={fundId} />}
        {activeTab === "documents" && <PortfolioDocumentsTab fundId={fundId} />}
        {activeTab === "portfolio" && <PortfolioCompanyTable fundId={fundId} />}
        {activeTab === "exposure" && <PortfolioExposureTab />}
      </div>
    </div>
  )
}
