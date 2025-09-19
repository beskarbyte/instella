"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  TrendingUp,
  Building2,
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Target,
  Search,
  PieChart,
  Brain,
  Clock,
  Library,
  Monitor,
} from "lucide-react"
import Image from "next/image"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, type: "single" },
  {
    name: "Pre-Investment",
    icon: Target,
    type: "group",
    items: [
      { name: "Deal Pipeline", href: "/pre-investment/deals", icon: Search },
      { name: "Fund Selection", href: "/pre-investment/funds", icon: TrendingUp },
    ],
  },
  {
    name: "Portfolio Analytics",
    icon: Building2,
    type: "group",
    items: [
      { name: "Overview", href: "/portfolio", icon: Building2 },
      { name: "Industry Benchmarks", href: "/portfolio/benchmarks", icon: PieChart },
      { name: "Company Intelligence", href: "/portfolio/intelligence", icon: Brain },
    ],
  },
  { name: "Funds", href: "/funds", icon: TrendingUp, type: "single" },
  {
    name: "Documents & Data",
    icon: FileText,
    type: "group",
    items: [
      { name: "Document Library", href: "/documents", icon: Library },
      { name: "Document Monitoring", href: "/documents/monitoring", icon: Monitor },
      { name: "Data Approval Queue", href: "/documents/approval", icon: Clock },
    ],
  },
  { name: "Analytics", href: "/analytics", icon: BarChart3, type: "single" },
  { name: "Settings", href: "/settings", icon: Settings, type: "single" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["Portfolio Analytics", "Documents & Data"])
  const pathname = usePathname()

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupName) ? prev.filter((name) => name !== groupName) : [...prev, groupName],
    )
  }

  const isGroupActive = (items: any[]) => {
    return items.some((item) => pathname === item.href || pathname.startsWith(item.href + "/"))
  }

  return (
    <div
      className={cn(
        "flex flex-col bg-white border-r border-[rgb(var(--border))] transition-all duration-300",
        collapsed ? "w-16" : "w-76",
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between p-4 border-b border-[rgb(var(--border))]">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <Image src="/images/instella-logo.png" alt="InStella" width={360} height={120} className="h-24 w-auto" />
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8">
          {collapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-600" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          if (item.type === "single") {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href!}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    collapsed ? "px-2" : "px-3",
                    isActive && "bg-[rgb(35,24,21)] text-white hover:bg-[rgb(70,48,42)] hover:text-white",
                  )}
                >
                  <item.icon
                    className={cn("h-4 w-4", collapsed ? "" : "mr-3", isActive ? "text-white" : "text-gray-600")}
                  />
                  {!collapsed && item.name}
                </Button>
              </Link>
            )
          }

          if (item.type === "group") {
            const isExpanded = expandedGroups.includes(item.name)
            const hasActiveItem = isGroupActive(item.items!)

            return (
              <div key={item.name} className="space-y-1">
                <Button
                  variant="ghost"
                  onClick={() => !collapsed && toggleGroup(item.name)}
                  className={cn(
                    "w-full justify-start",
                    collapsed ? "px-2" : "px-3",
                    hasActiveItem && "bg-[rgb(var(--surface-secondary))]",
                  )}
                >
                  <item.icon className={cn("h-4 w-4 text-gray-600", collapsed ? "" : "mr-3")} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.name}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3 w-3 text-gray-600" />
                      ) : (
                        <ChevronDown className="h-3 w-3 text-gray-600" />
                      )}
                    </>
                  )}
                </Button>

                {!collapsed && isExpanded && (
                  <div className="ml-4 space-y-1">
                    {item?.items?.map((subItem:any) => {
                      const isActive = pathname === subItem.href
                      return (
                        <Link key={subItem.name} href={subItem.href}>
                          <Button
                            variant={isActive ? "secondary" : "ghost"}
                            size="sm"
                            className={cn(
                              "w-full justify-start",
                              isActive && "bg-[rgb(35,24,21)] text-white hover:bg-[rgb(70,48,42)] hover:text-white",
                            )}
                          >
                            <subItem.icon className={cn("h-3 w-3 mr-2", isActive ? "text-white" : "text-gray-600")} />
                            <span className="text-left">{subItem.name}</span>
                            {subItem?.badge && subItem?.badge > 0 && (
                              <Badge className="bg-red-500 text-white text-xs px-1 min-w-[20px] h-5 ml-1">
                                {subItem?.badge}
                              </Badge>
                            )}
                          </Button>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          }

          return null
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-[rgb(var(--border))]">
        <div className={cn("flex items-center space-x-3", collapsed && "justify-center")}>
          <div className="h-8 w-8 rounded-full bg-[rgb(35,24,21)] flex items-center justify-center">
            <span className="text-white text-sm font-medium">JD</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium brand-text truncate">John Doe</p>
              <p className="text-xs text-[rgb(var(--text-secondary))] truncate">LP Manager</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
