"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Globe, Mail, Upload, Link2, CheckCircle, AlertCircle, Clock, Settings } from "lucide-react"

interface SourceData {
  id: string
  name: string
  type: "portal" | "email" | "manual" | "api"
  icon: React.ElementType
  connected: {
    current: number
    total: number
  }
  onTimeRate: number
  avgDelay: number
  lastSync: string
  status: "healthy" | "warning" | "error"
  details: string
}

function SourceStatusBadge({ status }: { status: SourceData["status"] }) {
  const statusConfig = {
    healthy: {
      label: "Healthy",
      className: "bg-green-100 text-green-800 border-green-200",
      icon: CheckCircle,
    },
    warning: {
      label: "Warning",
      className: "bg-amber-100 text-amber-800 border-amber-200",
      icon: AlertCircle,
    },
    error: {
      label: "Error",
      className: "bg-red-100 text-red-800 border-red-200",
      icon: AlertCircle,
    },
  }

  const config = statusConfig[status]
  const StatusIcon = config.icon

  return (
    <Badge variant="outline" className={`text-xs ${config.className}`}>
      <StatusIcon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  )
}

function SourceRow({ source }: { source: SourceData }) {
  const connectionRate = (source.connected.current / source.connected.total) * 100
  const isFullyConnected = source.connected.current === source.connected.total

  return (
    <div className="grid grid-cols-12 gap-4 items-center p-4 hover:bg-[rgb(var(--surface-secondary))] rounded-lg transition-colors">
      {/* Source Type */}
      <div className="col-span-3 flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-[rgb(var(--surface-secondary))]">
          <source.icon className="h-4 w-4 brand-text" />
        </div>
        <div>
          <p className="font-medium brand-text">{source.name}</p>
          <p className="text-xs text-[rgb(var(--text-secondary))]">{source.details}</p>
        </div>
      </div>

      {/* Connection Status */}
      <div className="col-span-2">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">
            {source.connected.current}/{source.connected.total}
          </span>
          {isFullyConnected ? (
            <CheckCircle className="h-4 w-4 text-green-600" />
          ) : (
            <AlertCircle className="h-4 w-4 text-amber-600" />
          )}
        </div>
        <Progress value={connectionRate} className="h-1 mt-1" />
      </div>

      {/* On-Time Rate */}
      <div className="col-span-2">
        <div className="text-sm font-medium">{source.onTimeRate}%</div>
        <Progress value={source.onTimeRate} className="h-1 mt-1" />
      </div>

      {/* Average Delay */}
      <div className="col-span-2">
        <div className="text-sm font-medium">{source.avgDelay === 0 ? "Same day" : `${source.avgDelay} days`}</div>
        <div className="text-xs text-[rgb(var(--text-secondary))]">avg delay</div>
      </div>

      {/* Last Sync */}
      <div className="col-span-2">
        <div className="flex items-center space-x-1">
          <Clock className="h-3 w-3 text-[rgb(var(--text-secondary))]" />
          <span className="text-sm">{source.lastSync}</span>
        </div>
      </div>

      {/* Status */}
      <div className="col-span-1 flex justify-end">
        <SourceStatusBadge status={source.status} />
      </div>
    </div>
  )
}

export function SourcePerformance() {
  const sources: SourceData[] = [
    {
      id: "portals",
      name: "GP Portals",
      type: "portal",
      icon: Globe,
      connected: { current: 18, total: 20 },
      onTimeRate: 89,
      avgDelay: 1.2,
      lastSync: "2 hrs ago",
      status: "healthy",
      details: "Automated portal connections",
    },
    {
      id: "email",
      name: "Email Attachments",
      type: "email",
      icon: Mail,
      connected: { current: 5, total: 5 },
      onTimeRate: 76,
      avgDelay: 2.8,
      lastSync: "30 min ago",
      status: "warning",
      details: "Inbox monitoring active",
    },
    {
      id: "manual",
      name: "Manual Upload",
      type: "manual",
      icon: Upload,
      connected: { current: 1, total: 1 },
      onTimeRate: 95,
      avgDelay: 0.5,
      lastSync: "ongoing",
      status: "healthy",
      details: "Direct file uploads",
    },
    {
      id: "apis",
      name: "API Integrations",
      type: "api",
      icon: Link2,
      connected: { current: 3, total: 4 },
      onTimeRate: 91,
      avgDelay: 0.8,
      lastSync: "1 hr ago",
      status: "warning",
      details: "Third-party API connections",
    },
  ]

  const totalSources = sources.reduce((acc, source) => acc + source.connected.total, 0)
  const connectedSources = sources.reduce((acc, source) => acc + source.connected.current, 0)
  const avgOnTimeRate = Math.round(sources.reduce((acc, source) => acc + source.onTimeRate, 0) / sources.length)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold brand-text">Source Performance</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              Document collection sources and their performance metrics
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-[rgb(var(--surface-secondary))] rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold brand-text">
              {connectedSources}/{totalSources}
            </div>
            <div className="text-xs text-[rgb(var(--text-secondary))]">Sources Connected</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold brand-text">{avgOnTimeRate}%</div>
            <div className="text-xs text-[rgb(var(--text-secondary))]">Avg On-Time Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold brand-text">{sources.filter((s) => s.status === "healthy").length}</div>
            <div className="text-xs text-[rgb(var(--text-secondary))]">Healthy Sources</div>
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-[rgb(var(--text-secondary))] border-b border-[rgb(var(--border))]">
          <div className="col-span-3">SOURCE TYPE</div>
          <div className="col-span-2">CONNECTED</div>
          <div className="col-span-2">ON-TIME RATE</div>
          <div className="col-span-2">AVG DELAY</div>
          <div className="col-span-2">LAST SYNC</div>
          <div className="col-span-1">STATUS</div>
        </div>

        {/* Source Rows */}
        <div className="space-y-1">
          {sources.map((source) => (
            <SourceRow key={source.id} source={source} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--border))]">
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="cursor-pointer hover:border-[rgb(35,24,21)]">
              Reconnect Failed Sources
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:border-[rgb(35,24,21)]">
              Test All Connections
            </Badge>
          </div>
          <Button variant="outline" size="sm">
            View Detailed Logs
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
