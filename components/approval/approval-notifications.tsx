"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, X, CheckCircle, AlertCircle, Clock } from "lucide-react"

interface ApprovalNotification {
  id: string
  type: "approval_required" | "approval_completed" | "high_priority" | "deadline_approaching"
  title: string
  message: string
  timestamp: Date
  documentId?: string
  isRead: boolean
}

export function ApprovalNotifications() {
  const [notifications, setNotifications] = useState<ApprovalNotification[]>([
    {
      id: "1",
      type: "high_priority",
      title: "High Priority Document",
      message: "Q3_Financial_Report.pdf requires urgent review",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      documentId: "1",
      isRead: false,
    },
    {
      id: "2",
      type: "approval_required",
      title: "New Document for Review",
      message: "TechCorp_Valuation.xlsx has been processed and needs approval",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      documentId: "2",
      isRead: false,
    },
    {
      id: "3",
      type: "deadline_approaching",
      title: "Review Deadline",
      message: "3 documents need review by end of day",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      isRead: true,
    },
  ])

  const [isOpen, setIsOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)))
  }

  const dismissNotification = (notificationId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "high_priority":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "approval_completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "deadline_approaching":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <Bell className="h-4 w-4 text-blue-500" />
    }
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (minutes < 60) {
      return `${minutes}m ago`
    } else if (hours < 24) {
      return `${hours}h ago`
    } else {
      return timestamp.toLocaleDateString()
    }
  }

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(!isOpen)}>
        <Bell className="h-5 w-5 text-gray-600" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-[20px] h-5 flex items-center justify-center">
            {unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <Card className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto z-50 shadow-lg">
          <CardContent className="p-0">
            <div className="p-4 border-b border-[rgb(var(--border))]">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Approval Notifications</h3>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4 text-gray-600" />
                </Button>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-[rgb(var(--text-secondary))]">
                  <Bell className="h-8 w-8 mx-auto mb-2 text-gray-500" />
                  <p>No notifications</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--surface))] cursor-pointer ${
                      !notification.isRead ? "bg-blue-50" : ""
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={(e) => {
                              e.stopPropagation()
                              dismissNotification(notification.id)
                            }}
                          >
                            <X className="h-3 w-3 text-gray-600" />
                          </Button>
                        </div>
                        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{notification.message}</p>
                        <p className="text-xs text-[rgb(var(--text-secondary))] mt-2">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
