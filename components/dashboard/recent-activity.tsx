import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, FileText, DollarSign } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "distribution",
    title: "Distribution Received",
    description: "TechGrowth Fund III - Quarterly distribution",
    amount: "$12.5M",
    date: "2 hours ago",
    icon: DollarSign,
    status: "completed",
  },
  {
    id: 2,
    type: "valuation",
    title: "Portfolio Valuation Update",
    description: "Q4 2024 NAV calculations completed",
    amount: "+8.2%",
    date: "1 day ago",
    icon: TrendingUp,
    status: "updated",
  },
  {
    id: 3,
    type: "document",
    title: "New Fund Report",
    description: "Healthcare Ventures - Annual Report 2024",
    amount: "",
    date: "2 days ago",
    icon: FileText,
    status: "new",
  },
  {
    id: 4,
    type: "commitment",
    title: "Capital Call",
    description: "SaaS Growth Fund - Series C follow-on",
    amount: "$8.3M",
    date: "3 days ago",
    icon: Calendar,
    status: "pending",
  },
]

const statusColors = {
  completed: "bg-green-100 text-green-800",
  updated: "bg-blue-100 text-blue-800",
  new: "bg-purple-100 text-purple-800",
  pending: "bg-yellow-100 text-yellow-800",
}

const iconColors = {
  distribution: "text-green-600",
  valuation: "text-blue-600",
  document: "text-purple-600",
  commitment: "text-amber-600",
}

export function RecentActivity() {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Recent Activity</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Latest updates across your portfolio</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg surface-bg">
              <div className="bg-gray-100 p-2 rounded-lg">
                <activity.icon className={`h-4 w-4 ${iconColors[activity.type as keyof typeof iconColors]}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium brand-text">{activity.title}</h4>
                  <Badge className={statusColors[activity.status as keyof typeof statusColors]}>
                    {activity.status}
                  </Badge>
                </div>
                <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{activity.description}</p>
                <div className="flex items-center justify-between mt-2">
                  {activity.amount && <span className="text-sm font-medium brand-text">{activity.amount}</span>}
                  <span className="text-xs text-[rgb(var(--text-secondary))]">{activity.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
