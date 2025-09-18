"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Clock, Cpu, Eye, CheckCircle, ArrowRight, Activity, TrendingUp } from "lucide-react"

interface PipelineStage {
  id: string
  name: string
  count: number
  icon: React.ElementType
  color: string
  bgColor: string
  description: string
}

interface ActivityItem {
  id: string
  document: string
  fund: string
  action: string
  status: "completed" | "processing" | "queued" | "review"
  timestamp: string
  details: string
}

function PipelineStageCard({ stage, isLast }: { stage: PipelineStage; isLast: boolean }) {
  return (
    <div className="flex items-center">
      <div className="flex flex-col items-center space-y-2">
        <div
          className={`p-3 rounded-lg ${stage.bgColor} border-2 border-transparent hover:border-[rgb(35,24,21)] transition-colors`}
        >
          <stage.icon className={`h-5 w-5 ${stage.color}`} />
        </div>
        <div className="text-center">
          <div className="text-lg font-bold brand-text">{stage.count}</div>
          <div className="text-xs font-medium brand-text">{stage.name}</div>
          <div className="text-xs text-[rgb(var(--text-secondary))] mt-1">{stage.description}</div>
        </div>
      </div>
      {!isLast && (
        <div className="flex items-center mx-4">
          <ArrowRight className="h-4 w-4 text-[rgb(var(--text-secondary))]" />
        </div>
      )}
    </div>
  )
}

function ActivityItem({ activity }: { activity: ActivityItem }) {
  const statusConfig = {
    completed: {
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    processing: {
      icon: Cpu,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    queued: {
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    review: {
      icon: Eye,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  }

  const config = statusConfig[activity.status]
  const StatusIcon = config.icon

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-[rgb(var(--surface-secondary))] rounded-lg transition-colors">
      <div className={`p-1 rounded-full ${config.bgColor}`}>
        <StatusIcon className={`h-3 w-3 ${config.color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-medium brand-text truncate">{activity.document}</p>
          <span className="text-xs text-[rgb(var(--text-secondary))]">{activity.timestamp}</span>
        </div>
        <p className="text-xs text-[rgb(var(--text-secondary))]">{activity.fund}</p>
        <p className="text-xs brand-text mt-1">{activity.action}</p>
        <p className="text-xs text-[rgb(var(--text-secondary))]">{activity.details}</p>
      </div>
    </div>
  )
}

export function ProcessingPipeline() {
  const pipelineStages: PipelineStage[] = [
    {
      id: "collected",
      name: "Collected",
      count: 24,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      description: "New documents",
    },
    {
      id: "queuing",
      name: "Queuing",
      count: 3,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      description: "Waiting to process",
    },
    {
      id: "processing",
      name: "Processing",
      count: 7,
      icon: Cpu,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      description: "AI extraction",
    },
    {
      id: "review",
      name: "Review",
      count: 12,
      icon: Eye,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      description: "Human review",
    },
    {
      id: "approved",
      name: "Approved",
      count: 156,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      description: "Ready for use",
    },
  ]

  const recentActivity: ActivityItem[] = [
    {
      id: "1",
      document: "TechCorp Q3 Report",
      fund: "TechCorp Ventures III",
      action: "Extraction complete",
      status: "completed",
      timestamp: "2 min ago",
      details: "24 fields extracted with 94% confidence",
    },
    {
      id: "2",
      document: "Fund IV Capital Call",
      fund: "Growth Fund IV",
      action: "Queued for processing",
      status: "queued",
      timestamp: "5 min ago",
      details: "Position 2 in queue, estimated 15 min",
    },
    {
      id: "3",
      document: "Nexus VI Statement",
      fund: "Nexus Ventures VI",
      action: "Ready for review",
      status: "review",
      timestamp: "12 min ago",
      details: "3 fields flagged for manual verification",
    },
    {
      id: "4",
      document: "Alpha Fund Q3 Update",
      fund: "Alpha Fund II",
      action: "Processing started",
      status: "processing",
      timestamp: "18 min ago",
      details: "AI extraction in progress (45% complete)",
    },
  ]

  const totalInPipeline = pipelineStages.slice(0, 4).reduce((acc, stage) => acc + stage.count, 0)
  const processingEfficiency = Math.round((pipelineStages[4].count / (totalInPipeline + pipelineStages[4].count)) * 100)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold brand-text">Processing Pipeline</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              Real-time document processing status and workflow
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              {processingEfficiency}% Efficiency
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pipeline Visualization */}
        <div className="p-6 bg-[rgb(var(--surface-secondary))] rounded-lg">
          <div className="flex items-center justify-center">
            {pipelineStages.map((stage, index) => (
              <PipelineStageCard key={stage.id} stage={stage} isLast={index === pipelineStages.length - 1} />
            ))}
          </div>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-bold text-blue-600">{totalInPipeline}</div>
            <div className="text-xs text-blue-600">In Pipeline</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-lg">
            <div className="text-lg font-bold text-amber-600">~25 min</div>
            <div className="text-xs text-amber-600">Avg Processing</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-bold text-green-600">94%</div>
            <div className="text-xs text-green-600">Success Rate</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium brand-text flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              Recent Activity
            </h3>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-1 max-h-64 overflow-y-auto">
            {recentActivity.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--border))]">
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="cursor-pointer hover:border-[rgb(35,24,21)]">
              Process Queue
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:border-[rgb(35,24,21)]">
              Review Pending
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Pipeline Settings
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
