"use client"

import { Search, MessageCircle, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ApprovalNotifications } from "@/components/approval/approval-notifications"

export function Header() {
  const pendingApprovals = 12
  const hasNotifications = true

  return (
    <header className="h-16 bg-white border-b border-[rgb(var(--border))] flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search funds, companies, documents..."
            className="pl-10 bg-[rgb(var(--surface))] border-[rgb(var(--border))]"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" className="hidden md:flex bg-transparent">
          <Upload className="h-4 w-4 mr-2 text-gray-600" />
          Upload
        </Button>

        <ApprovalNotifications />

        <Button variant="ghost" size="icon">
          <MessageCircle className="h-5 w-5 text-gray-600" />
        </Button>
      </div>
    </header>
  )
}
