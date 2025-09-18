"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, MessageSquare, Flag, Phone, Upload } from "lucide-react"

interface FundOverviewTabProps {
  fundId: string
}

export function FundOverviewTab({ fundId }: FundOverviewTabProps) {
  const activities = [
    {
      icon: FileText,
      title: "DDQ Response uploaded",
      time: "2 days ago",
      type: "document",
    },
    {
      icon: Phone,
      title: "Reference call with LP",
      time: "1 week ago",
      type: "call",
    },
    {
      icon: FileText,
      title: "Financial model reviewed",
      time: "2 weeks ago",
      type: "review",
    },
    {
      icon: FileText,
      title: "Initial pitch presentation",
      time: "3 weeks ago",
      type: "presentation",
    },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Fund Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Fund Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Fund Type</label>
            <p className="text-sm text-gray-900">Early Stage VC</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Geography</label>
            <p className="text-sm text-gray-900">North America</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Sector Focus</label>
            <p className="text-sm text-gray-900">Enterprise SaaS, Fintech</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">GP Track Record</label>
            <p className="text-sm text-gray-900">3 prior funds, 18% net IRR</p>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Key Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Target Size</label>
            <p className="text-sm text-gray-900">$150M</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">First Close</label>
            <p className="text-sm text-gray-900">Q2 2024</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Final Close</label>
            <p className="text-sm text-gray-900">Q4 2024</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Management Fee</label>
            <p className="text-sm text-gray-900">2.0%</p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start bg-transparent" variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Call
          </Button>
          <Button className="w-full justify-start bg-transparent" variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Upload Doc
          </Button>
          <Button className="w-full justify-start bg-transparent" variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Add Note
          </Button>
          <Button className="w-full justify-start bg-transparent" variant="outline">
            <Flag className="h-4 w-4 mr-2" />
            Flag Issue
          </Button>
        </CardContent>
      </Card>

      {/* Recent Activity Timeline */}
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Recent Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50">
                <div className="flex-shrink-0">
                  <activity.icon className="h-5 w-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
