"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Calendar, Filter, X } from "lucide-react"

export function ApprovalFilters() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Document Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quarterly">Quarterly Report</SelectItem>
              <SelectItem value="annual">Annual Report</SelectItem>
              <SelectItem value="capital-call">Capital Call</SelectItem>
              <SelectItem value="valuation">Valuation Report</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Confidence" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">High (90%+)</SelectItem>
              <SelectItem value="medium">Medium (70-89%)</SelectItem>
              <SelectItem value="low">Low (&lt;70%)</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
            <Input type="date" className="w-[140px]" placeholder="From date" />
            <span className="text-sm text-[rgb(var(--text-secondary))]">to</span>
            <Input type="date" className="w-[140px]" placeholder="To date" />
          </div>

          <Button variant="outline" size="sm">
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
