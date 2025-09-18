"use client"

import { CardContent } from "@/components/ui/card"

import { Card } from "@/components/ui/card"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, X } from "lucide-react"

const sectors = ["Enterprise Software", "Fintech", "Healthcare", "Consumer", "AI/ML", "Cybersecurity"]
const stages = ["Seed", "Series A", "Series B", "Series C+", "Growth", "Pre-IPO"]
const funds = ["TechGrowth Fund III", "Healthcare Ventures", "SaaS Growth Fund", "Fintech Opportunities"]

export function PortfolioFilters() {
  const [selectedSectors, setSelectedSectors] = useState<string[]>([])
  const [selectedStages, setSelectedStages] = useState<string[]>([])
  const [selectedFunds, setSelectedFunds] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const toggleFilter = (item: string, selected: string[], setSelected: (items: string[]) => void) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item))
    } else {
      setSelected([...selected, item])
    }
  }

  const clearAllFilters = () => {
    setSelectedSectors([])
    setSelectedStages([])
    setSelectedFunds([])
    setSearchQuery("")
  }

  const hasActiveFilters =
    selectedSectors.length > 0 || selectedStages.length > 0 || selectedFunds.length > 0 || searchQuery

  return (
    <Card className="card-shadow">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[rgb(var(--text-secondary))]" />
            <Input
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[rgb(var(--surface))] border-[rgb(var(--border))]"
            />
          </div>

          {/* Filter Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sectors */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Sectors</h4>
              <div className="flex flex-wrap gap-2">
                {sectors.map((sector) => (
                  <Button
                    key={sector}
                    variant={selectedSectors.includes(sector) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(sector, selectedSectors, setSelectedSectors)}
                    className={selectedSectors.includes(sector) ? "brand-primary text-white" : "bg-transparent"}
                  >
                    {sector}
                  </Button>
                ))}
              </div>
            </div>

            {/* Stages */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Stages</h4>
              <div className="flex flex-wrap gap-2">
                {stages.map((stage) => (
                  <Button
                    key={stage}
                    variant={selectedStages.includes(stage) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(stage, selectedStages, setSelectedStages)}
                    className={selectedStages.includes(stage) ? "brand-primary text-white" : "bg-transparent"}
                  >
                    {stage}
                  </Button>
                ))}
              </div>
            </div>

            {/* Funds */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Funds</h4>
              <div className="flex flex-wrap gap-2">
                {funds.map((fund) => (
                  <Button
                    key={fund}
                    variant={selectedFunds.includes(fund) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(fund, selectedFunds, setSelectedFunds)}
                    className={selectedFunds.includes(fund) ? "brand-primary text-white" : "bg-transparent"}
                  >
                    {fund.split(" ")[0]}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters & Clear */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--border))]">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
                <span className="text-sm text-[rgb(var(--text-secondary))]">Active filters:</span>
                <div className="flex flex-wrap gap-1">
                  {[...selectedSectors, ...selectedStages, ...selectedFunds].map((filter) => (
                    <Badge key={filter} variant="secondary" className="text-xs">
                      {filter}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <X className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
