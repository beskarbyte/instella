import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download } from "lucide-react"

export function FundManagementHeader() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fund Management Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Monitor and analyze performance across your fund portfolio with comprehensive oversight tools
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select defaultValue="all-funds">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All Funds" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-funds">All Funds</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="monitor">Monitor</SelectItem>
              <SelectItem value="alert">Alert</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-years">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All Years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-years">All Years</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
              <SelectItem value="2020">2020</SelectItem>
              <SelectItem value="2018">2018</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-risk">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Risk Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-risk">All Risk</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
    </div>
  )
}
