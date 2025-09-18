"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const mainDocumentTypes = ["Financial Statements", "Board Packs", "Due Diligence"]
const additionalDocumentTypes = [
  "Investment Memos",
  "Compliance Reports",
  "Legal Documents",
  "Audit Reports",
  "Tax Documents",
  "Quarterly Reports",
  "Annual Reports",
  "Pitch Decks",
]

const mainSources = ["Email", "Dataroom", "Investor Portal"]
const additionalSources = [
  "User Upload",
  "Document Scanner",
  "Third Party API",
  "Manual Entry",
  "Bulk Import",
  "External Link",
  "Cloud Storage",
  "FTP Transfer",
]

const mainStatuses = ["Processed", "Processing", "Pending Review"]
const additionalStatuses = [
  "Approved",
  "Rejected",
  "Under Review",
  "Archived",
  "Draft",
  "Published",
  "Expired",
  "Flagged",
]

export function DocumentsFilters() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedSources, setSelectedSources] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [dateRange, setDateRange] = useState("")

  const toggleFilter = (item: string, selected: string[], setSelected: (items: string[]) => void) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item))
    } else {
      setSelected([...selected, item])
    }
  }

  const clearAllFilters = () => {
    setSelectedTypes([])
    setSelectedSources([])
    setSelectedStatuses([])
    setSearchQuery("")
    setDateRange("")
  }

  const hasActiveFilters =
    selectedTypes.length > 0 || selectedSources.length > 0 || selectedStatuses.length > 0 || searchQuery || dateRange

  const additionalTypesSelectedCount = selectedTypes.filter((type) => additionalDocumentTypes.includes(type)).length
  const additionalSourcesSelectedCount = selectedSources.filter((source) => additionalSources.includes(source)).length
  const additionalStatusesSelectedCount = selectedStatuses.filter((status) =>
    additionalStatuses.includes(status),
  ).length

  return (
    <Card className="card-shadow">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Search and Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-[rgb(var(--text-secondary))]">
                🔍
              </span>
              <Input
                placeholder="Search documents, content, or metadata..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[rgb(var(--surface))] border-[rgb(var(--border))]"
              />
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-[rgb(var(--text-secondary))]">
                📅
              </span>
              <Input
                type="date"
                placeholder="Filter by date..."
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="pl-10 bg-[rgb(var(--surface))] border-[rgb(var(--border))]"
              />
            </div>
          </div>

          {/* Filter Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Document Types */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Document Types</h4>
              <div className="flex flex-wrap gap-2">
                {mainDocumentTypes.map((type) => (
                  <Button
                    key={type}
                    variant={selectedTypes.includes(type) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                    className={
                      selectedTypes.includes(type)
                        ? "bg-[rgb(35,24,21)] text-white hover:bg-[rgb(35,24,21)]"
                        : "bg-transparent"
                    }
                  >
                    {type}
                  </Button>
                ))}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`bg-transparent ${additionalTypesSelectedCount > 0 ? "border-[rgb(35,24,21)] text-[rgb(35,24,21)]" : ""}`}
                    >
                      +{additionalDocumentTypes.length} More
                      {additionalTypesSelectedCount > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs">
                          {additionalTypesSelectedCount}
                        </Badge>
                      )}
                      <span className="ml-1 text-xs">▼</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {additionalDocumentTypes.map((type) => (
                      <DropdownMenuCheckboxItem
                        key={type}
                        checked={selectedTypes.includes(type)}
                        onCheckedChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                      >
                        {type}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Sources */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Sources</h4>
              <div className="flex flex-wrap gap-2">
                {mainSources.map((source) => (
                  <Button
                    key={source}
                    variant={selectedSources.includes(source) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(source, selectedSources, setSelectedSources)}
                    className={
                      selectedSources.includes(source)
                        ? "bg-[rgb(35,24,21)] text-white hover:bg-[rgb(35,24,21)]"
                        : "bg-transparent"
                    }
                  >
                    {source}
                  </Button>
                ))}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`bg-transparent ${additionalSourcesSelectedCount > 0 ? "border-[rgb(35,24,21)] text-[rgb(35,24,21)]" : ""}`}
                    >
                      +{additionalSources.length} More
                      {additionalSourcesSelectedCount > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs">
                          {additionalSourcesSelectedCount}
                        </Badge>
                      )}
                      <span className="ml-1 text-xs">▼</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {additionalSources.map((source) => (
                      <DropdownMenuCheckboxItem
                        key={source}
                        checked={selectedSources.includes(source)}
                        onCheckedChange={() => toggleFilter(source, selectedSources, setSelectedSources)}
                      >
                        {source}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Status */}
            <div>
              <h4 className="text-sm font-medium brand-text mb-2">Status</h4>
              <div className="flex flex-wrap gap-2">
                {mainStatuses.map((status) => (
                  <Button
                    key={status}
                    variant={selectedStatuses.includes(status) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleFilter(status, selectedStatuses, setSelectedStatuses)}
                    className={
                      selectedStatuses.includes(status)
                        ? "bg-[rgb(35,24,21)] text-white hover:bg-[rgb(35,24,21)]"
                        : "bg-transparent"
                    }
                  >
                    {status}
                  </Button>
                ))}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`bg-transparent ${additionalStatusesSelectedCount > 0 ? "border-[rgb(35,24,21)] text-[rgb(35,24,21)]" : ""}`}
                    >
                      +{additionalStatuses.length} More
                      {additionalStatusesSelectedCount > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs">
                          {additionalStatusesSelectedCount}
                        </Badge>
                      )}
                      <span className="ml-1 text-xs">▼</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {additionalStatuses.map((status) => (
                      <DropdownMenuCheckboxItem
                        key={status}
                        checked={selectedStatuses.includes(status)}
                        onCheckedChange={() => toggleFilter(status, selectedStatuses, setSelectedStatuses)}
                      >
                        {status}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Active Filters & Clear */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--border))]">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-[rgb(var(--text-secondary))]">🔧</span>
                <span className="text-sm text-[rgb(var(--text-secondary))]">Active filters:</span>
                <div className="flex flex-wrap gap-1">
                  {[...selectedTypes, ...selectedSources, ...selectedStatuses].map((filter) => (
                    <Badge key={filter} variant="secondary" className="text-xs">
                      {filter}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <span className="mr-1">×</span>
                Clear All
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
