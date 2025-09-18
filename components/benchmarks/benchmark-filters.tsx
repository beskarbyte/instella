"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Filter, Download } from "lucide-react"

export function BenchmarkFilters() {
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-lg border border-gray-200">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-600" />
          <span className="text-sm font-medium">Filters:</span>
        </div>

        <Select defaultValue="all-time">
          <SelectTrigger className="w-32">
            <Calendar className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-time">All Time</SelectItem>
            <SelectItem value="ytd">YTD</SelectItem>
            <SelectItem value="last-12m">Last 12M</SelectItem>
            <SelectItem value="last-24m">Last 24M</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="all-stages">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-stages">All Stages</SelectItem>
            <SelectItem value="seed">Seed</SelectItem>
            <SelectItem value="series-a">Series A</SelectItem>
            <SelectItem value="series-b">Series B+</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex space-x-2">
          {["Top Quartile", "Outperforming", "At Risk"].map((filter) => (
            <Button
              key={filter}
              variant={activeFilters.includes(filter) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter(filter)}
              className={activeFilters.includes(filter) ? "bg-blue-600 text-white hover:bg-blue-700" : ""}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {activeFilters.length > 0 && (
          <div className="flex items-center space-x-1">
            {activeFilters.map((filter) => (
              <Badge key={filter} variant="secondary" className="text-xs">
                {filter}
              </Badge>
            ))}
            <Button variant="ghost" size="sm" onClick={() => setActiveFilters([])}>
              Clear
            </Button>
          </div>
        )}
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>
    </div>
  )
}
