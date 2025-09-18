"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const reportingPeriods = [
  { label: "December 31, 2024", value: "dec-2024", current: true },
  { label: "November 30, 2024", value: "nov-2024", current: false },
  { label: "October 31, 2024", value: "oct-2024", current: false },
  { label: "September 30, 2024", value: "sep-2024", current: false },
  { label: "August 31, 2024", value: "aug-2024", current: false },
  { label: "July 31, 2024", value: "jul-2024", current: false },
  { label: "June 30, 2024", value: "jun-2024", current: false },
  { label: "May 31, 2024", value: "may-2024", current: false },
  { label: "April 30, 2024", value: "apr-2024", current: false },
  { label: "March 31, 2024", value: "mar-2024", current: false },
  { label: "February 29, 2024", value: "feb-2024", current: false },
  { label: "January 31, 2024", value: "jan-2024", current: false },
]

export function DateSelector() {
  const [selectedPeriod, setSelectedPeriod] = useState(reportingPeriods.find((p) => p.current) || reportingPeriods[0])

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <div className="flex items-center gap-4 text-sm">
      {/* Today's Date - Compact format */}
      <div className="flex items-center gap-2 text-[rgb(var(--text-secondary))]">
        <span>Today: {today}</span>
      </div>

      {/* Separator */}
      <div className="text-[rgb(var(--border))]">|</div>

      {/* Reporting Period - Inline with dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-[rgb(var(--text-primary))] font-medium">Period:</span>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1 bg-white border-[rgb(var(--border))] hover:bg-[rgb(var(--surface-light))] h-8 px-3"
            >
              <span className="brand-text font-semibold">{selectedPeriod.label}</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {reportingPeriods.map((period) => (
              <DropdownMenuItem
                key={period.value}
                onClick={() => setSelectedPeriod(period)}
                className={`cursor-pointer ${
                  selectedPeriod.value === period.value ? "bg-[rgb(var(--surface-light))] brand-text font-medium" : ""
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{period.label}</span>
                  {period.current && (
                    <span className="text-xs bg-[rgb(var(--primary))] text-white px-2 py-1 rounded">Current</span>
                  )}
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
