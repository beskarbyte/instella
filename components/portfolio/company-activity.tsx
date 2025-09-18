import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, Users, Award } from "lucide-react"

interface CompanyActivityProps {
  companyId: string
}

const activities = [
  {
    id: 1,
    type: "funding",
    title: "Series C Funding Round",
    description: "Raised $50M led by Growth Capital Partners",
    amount: "$50M",
    date: "Oct 12, 2024",
    icon: DollarSign,
    status: "completed",
  },
  {
    id: 2,
    type: "milestone",
    title: "Revenue Milestone",
    description: "Reached $100M ARR milestone",
    amount: "$100M ARR",
    date: "Sep 28, 2024",
    icon: TrendingUp,
    status: "achieved",
  },
  {
    id: 3,
    type: "team",
    title: "Key Hire",
    description: "Appointed new CTO from Google",
    amount: "",
    date: "Sep 15, 2024",
    icon: Users,
    status: "completed",
  },
  {
    id: 4,
    type: "award",
    title: "Industry Recognition",
    description: "Named Best Enterprise Software by TechCrunch",
    amount: "",
    date: "Aug 30, 2024",
    icon: Award,
    status: "received",
  },
]

const statusColors = {
  completed: "bg-green-100 text-green-800",
  achieved: "bg-blue-100 text-blue-800",
  received: "bg-purple-100 text-purple-800",
  pending: "bg-yellow-100 text-yellow-800",
}

export function CompanyActivity({ companyId }: CompanyActivityProps) {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <CardTitle className="brand-text font-serif">Recent Activity</CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Latest company updates and milestones</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 surface-bg rounded-lg">
              <div className="bg-gray-100 p-2 rounded-lg">
                <activity.icon className="h-4 w-4 text-gray-600" />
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
